<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'message' => 'Method not allowed.']);
}

$allowedHosts = [
    'innovators-serendipity.com',
    'www.innovators-serendipity.com',
];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    if (!in_array($originHost, $allowedHosts, true)) {
        respond(403, ['ok' => false, 'message' => 'Request origin is not allowed.']);
    }
}

$rawBody = file_get_contents('php://input');
$input = json_decode($rawBody ?: '', true);

if (!is_array($input)) {
    respond(400, ['ok' => false, 'message' => 'Invalid request.']);
}

// Honeypot: real visitors never see or fill this field.
if (trim((string) ($input['website'] ?? '')) !== '') {
    respond(200, ['ok' => true]);
}

$event = (string) ($input['event'] ?? '');
$name = trim((string) ($input['name'] ?? ''));
$email = trim((string) ($input['email'] ?? ''));

if (!in_array($event, ['started', 'completed'], true)) {
    respond(422, ['ok' => false, 'message' => 'Unknown assessment event.']);
}

if ($name === '' || strlen($name) > 120) {
    respond(422, ['ok' => false, 'message' => 'Please enter your name.']);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    respond(422, ['ok' => false, 'message' => 'Please enter a valid email address.']);
}

// At most 30 start/completion updates per IP every 15 minutes.
$clientIp = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateFile = sys_get_temp_dir() . '/isa-resilience-assessment-' . hash('sha256', $clientIp) . '.json';
$now = time();
$windowSeconds = 15 * 60;
$maxRequests = 30;
$rateHandle = @fopen($rateFile, 'c+');

if ($rateHandle !== false) {
    if (flock($rateHandle, LOCK_EX)) {
        $stored = stream_get_contents($rateHandle);
        $attempts = json_decode($stored ?: '[]', true);
        $attempts = is_array($attempts) ? $attempts : [];
        $attempts = array_values(array_filter(
            $attempts,
            static fn ($timestamp): bool => is_int($timestamp) && $timestamp > $now - $windowSeconds
        ));

        if (count($attempts) >= $maxRequests) {
            flock($rateHandle, LOCK_UN);
            fclose($rateHandle);
            respond(429, ['ok' => false, 'message' => 'Too many requests. Please try again later.']);
        }

        $attempts[] = $now;
        ftruncate($rateHandle, 0);
        rewind($rateHandle);
        fwrite($rateHandle, json_encode($attempts));
        fflush($rateHandle);
        flock($rateHandle, LOCK_UN);
    }
    fclose($rateHandle);
}

$config = [];
$configFile = __DIR__ . '/config.php';
if (is_file($configFile)) {
    $loadedConfig = require $configFile;
    if (is_array($loadedConfig)) {
        $config = $loadedConfig;
    }
}

$apiKey = (string) (getenv('BREVO_API_KEY') ?: ($config['brevo_api_key'] ?? ''));
$senderEmail = (string) ($config['sender_email'] ?? 'office@innovators-serendipity.com');
$senderName = (string) ($config['sender_name'] ?? 'Innovators Serendipity Academy');
$startedListId = (int) ($config['brevo_resilience_started_list_id'] ?? 0);
$completedListId = (int) ($config['brevo_resilience_completed_list_id'] ?? 0);

if ($apiKey === '') {
    error_log('Resilience assessment failed: BREVO_API_KEY is not configured.');
    respond(503, ['ok' => false, 'message' => 'Assessment delivery is not configured yet.']);
}

function brevoRequest(string $apiKey, string $method, string $path, array $payload): array
{
    $lastError = 'Unknown Brevo error.';

    for ($attempt = 1; $attempt <= 3; $attempt++) {
        $curl = curl_init('https://api.brevo.com/v3' . $path);
        if ($curl === false) {
            throw new RuntimeException('Could not initialise Brevo request.');
        }

        curl_setopt_array($curl, [
            CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 10,
            CURLOPT_TIMEOUT => 30,
            CURLOPT_HTTPHEADER => [
                'accept: application/json',
                'api-key: ' . $apiKey,
                'content-type: application/json',
            ],
            CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_SLASHES),
        ]);

        $body = curl_exec($curl);
        $status = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
        $curlError = curl_error($curl);
        curl_close($curl);

        if ($body !== false && $status >= 200 && $status < 300) {
            $decoded = json_decode((string) $body, true);
            return is_array($decoded) ? $decoded : [];
        }

        $lastError = 'Brevo request failed (' . $status . '): ' . ($curlError ?: (string) $body);
        $isTransient = $status === 0 || $status === 429 || $status >= 500;
        if (!$isTransient || $attempt === 3) {
            break;
        }

        usleep(250000 * $attempt);
    }

    throw new RuntimeException($lastError);
}

function validatedScore($value): int
{
    $score = filter_var($value, FILTER_VALIDATE_INT);
    if ($score === false || $score < 0 || $score > 100) {
        throw new InvalidArgumentException('Invalid score.');
    }
    return (int) $score;
}

[$firstName, $lastName] = array_pad(explode(' ', $name, 2), 2, '');
$contactPayload = [
    'email' => $email,
    'attributes' => [
        'FIRSTNAME' => $firstName,
        'LASTNAME' => $lastName,
    ],
    'updateEnabled' => true,
];

if ($event === 'started') {
    if ($startedListId > 0) {
        $contactPayload['listIds'] = [$startedListId];
    }

    try {
        brevoRequest($apiKey, 'POST', '/contacts', $contactPayload);
    } catch (Throwable $error) {
        error_log('Resilience assessment start capture failed: ' . $error->getMessage());
        respond(502, ['ok' => false, 'message' => 'We could not save your details. Please try again.']);
    }

    respond(200, ['ok' => true]);
}

$dimensionDefinitions = [
    'positiveAttitude' => ['label' => 'Positive Attitude', 'attribute' => 'RES_POS_ATTITUDE'],
    'reframing' => ['label' => 'Reframing', 'attribute' => 'RES_REFRAMING'],
    'brainAgility' => ['label' => 'Brain Agility', 'attribute' => 'RES_BRAIN_AGILITY'],
    'moralCompass' => ['label' => 'Moral Compass', 'attribute' => 'RES_MORAL_COMPASS'],
    'roleModels' => ['label' => 'Role Models', 'attribute' => 'RES_ROLE_MODELS'],
    'strengths' => ['label' => 'Strengths', 'attribute' => 'RES_STRENGTHS'],
    'courage' => ['label' => 'Courage', 'attribute' => 'RES_COURAGE'],
    'activeCoping' => ['label' => 'Active Coping', 'attribute' => 'RES_ACTIVE_COPING'],
    'supportiveRelationships' => ['label' => 'Supportive Relationships', 'attribute' => 'RES_RELATIONSHIPS'],
    'physicalWellbeing' => ['label' => 'Physical Wellbeing', 'attribute' => 'RES_PHYSICAL'],
];
$pillarDefinitions = [
    'mind' => ['label' => 'Mind', 'attribute' => 'RES_MIND'],
    'purpose' => ['label' => 'Purpose', 'attribute' => 'RES_PURPOSE'],
    'action' => ['label' => 'Action', 'attribute' => 'RES_ACTION'],
    'connection' => ['label' => 'Connection', 'attribute' => 'RES_CONNECTION'],
];

try {
    $score = validatedScore($input['score'] ?? null);
    $level = trim((string) ($input['level'] ?? ''));
    $leverageDimension = trim((string) ($input['leverageDimension'] ?? ''));
    $topResources = $input['topResources'] ?? null;
    $dimensions = $input['dimensions'] ?? null;
    $pillars = $input['pillars'] ?? null;

    if ($level === '' || strlen($level) > 80 || !is_array($topResources) || count($topResources) !== 3 ||
        !is_array($dimensions) || !is_array($pillars)) {
        throw new InvalidArgumentException('Invalid assessment result.');
    }

    $allowedDimensionLabels = array_column($dimensionDefinitions, 'label');
    $topResources = array_map(static fn ($value): string => trim((string) $value), $topResources);
    foreach ($topResources as $resource) {
        if (!in_array($resource, $allowedDimensionLabels, true)) {
            throw new InvalidArgumentException('Invalid top resource.');
        }
    }
    if (!in_array($leverageDimension, $allowedDimensionLabels, true)) {
        throw new InvalidArgumentException('Invalid leverage dimension.');
    }

    $dimensionValues = [];
    foreach ($dimensionDefinitions as $key => $definition) {
        $dimensionValues[$key] = validatedScore($dimensions[$key] ?? null);
        $contactPayload['attributes'][$definition['attribute']] = $dimensionValues[$key];
    }

    $pillarValues = [];
    foreach ($pillarDefinitions as $key => $definition) {
        $pillarValues[$key] = validatedScore($pillars[$key] ?? null);
        $contactPayload['attributes'][$definition['attribute']] = $pillarValues[$key];
    }
} catch (Throwable $error) {
    respond(422, ['ok' => false, 'message' => 'Invalid assessment result.']);
}

$contactPayload['attributes'] += [
    'RESILIENCE_SCORE' => $score,
    'RESILIENCE_LEVEL' => $level,
    'RES_TOP_RESOURCE' => $topResources[0],
    'RES_LEVERAGE' => $leverageDimension,
];

if ($completedListId > 0) {
    $contactPayload['listIds'] = [$completedListId];
}
if ($startedListId > 0) {
    $contactPayload['unlinkListIds'] = [$startedListId];
}

try {
    brevoRequest($apiKey, 'POST', '/contacts', $contactPayload);
} catch (Throwable $error) {
    error_log('Resilience assessment CRM update failed: ' . $error->getMessage());
    respond(502, ['ok' => false, 'message' => 'We could not save your resilience profile. Please try again.']);
}

$safeName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeLevel = htmlspecialchars($level, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeLeverage = htmlspecialchars($leverageDimension, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeResources = array_map(
    static fn (string $resource): string => htmlspecialchars($resource, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'),
    $topResources
);

$pillarCards = '';
foreach ($pillarDefinitions as $key => $definition) {
    $safeLabel = htmlspecialchars($definition['label'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $pillarScore = $pillarValues[$key];
    $pillarCards .= '<td width="25%" style="padding:7px"><div style="background:#f5f7f3;border:1px solid #e0e7e2;border-radius:12px;padding:16px 8px;text-align:center"><div style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#607482">' . $safeLabel . '</div><div style="margin-top:7px;font-size:28px;font-weight:700;color:#173b52">' . $pillarScore . '</div></div></td>';
}

$resourceItems = '';
foreach ($safeResources as $index => $resource) {
    $resourceItems .= '<li style="margin:0 0 8px"><strong style="color:#173b52">0' . ($index + 1) . '</strong>&nbsp;&nbsp;' . $resource . '</li>';
}

$dimensionRows = '';
foreach ($dimensionDefinitions as $key => $definition) {
    $safeLabel = htmlspecialchars($definition['label'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $dimensionRows .= '<tr><td style="padding:8px 0;border-bottom:1px solid #edf0ed;color:#516978">' . $safeLabel . '</td><td align="right" style="padding:8px 0;border-bottom:1px solid #edf0ed;font-weight:700;color:#173b52">' . $dimensionValues[$key] . '</td></tr>';
}

$emailHtml = <<<HTML
<!doctype html>
<html lang="en">
<body style="margin:0;background:#f3f4ef;font-family:Arial,sans-serif;color:#173b52">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f4ef;padding:32px 14px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;background:#ffffff;border-radius:18px;overflow:hidden">
        <tr><td style="height:7px;background:linear-gradient(90deg,#2f765b,#39758a,#b88938)"></td></tr>
        <tr><td style="padding:38px 38px 18px">
          <p style="margin:0 0 22px;font-size:11px;font-weight:700;letter-spacing:1.7px;text-transform:uppercase;color:#2f765b">Innovators Serendipity Academy</p>
          <h1 style="margin:0 0 12px;font-size:30px;line-height:1.2;color:#123650">Your Human Resilience Profile</h1>
          <p style="margin:0 0 28px;font-size:16px;line-height:1.6;color:#607482">Hello {$safeName}, here is the snapshot created from your assessment responses.</p>

          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#eaf2ed;border-radius:14px">
            <tr>
              <td style="padding:24px">
                <div style="font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#2f765b">Current resilience capacity</div>
                <div style="margin-top:5px;font-size:54px;font-weight:700;line-height:1;color:#123650">{$score}<span style="font-size:18px;color:#71838e"> / 100</span></div>
                <div style="margin-top:8px;font-size:18px;font-weight:700;color:#397153">{$safeLevel}</div>
              </td>
            </tr>
          </table>

          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:18px -7px 0">{$pillarCards}</table>

          <h2 style="margin:30px 0 12px;font-size:19px;color:#123650">Your signature resources</h2>
          <ol style="margin:0;padding-left:22px;font-size:15px;line-height:1.6;color:#516978">{$resourceItems}</ol>

          <div style="margin-top:26px;background:#fbf6e9;border:1px solid #eadab8;border-radius:14px;padding:20px">
            <div style="font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#9a6b25">Your greatest leverage</div>
            <div style="margin-top:8px;font-size:21px;font-weight:700;color:#123650">{$safeLeverage}</div>
            <p style="margin:9px 0 0;font-size:14px;line-height:1.6;color:#667a87">Choose one small behaviour connected to this dimension and practise it consistently for the next 30 days.</p>
          </div>

          <h2 style="margin:30px 0 10px;font-size:19px;color:#123650">Your ten dimensions</h2>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px">{$dimensionRows}</table>

          <p style="margin:28px 0 0;font-size:13px;line-height:1.6;color:#7a8992">This is a development and reflection tool, not a clinical diagnosis. Your resilience changes with context, pressure, relationships, energy and practice.</p>
        </td></tr>
        <tr><td style="padding:18px 38px 36px">
          <p style="margin:0;font-size:14px;line-height:1.6;color:#607482">With best wishes,<br><strong style="color:#173b52">Innovators Serendipity Academy</strong></p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
HTML;

$idempotencyKey = hash('sha256', 'resilience|' . strtolower($email) . '|' . json_encode($dimensionValues));

try {
    $emailResult = brevoRequest($apiKey, 'POST', '/smtp/email', [
        'sender' => ['name' => $senderName, 'email' => $senderEmail],
        'replyTo' => ['name' => $senderName, 'email' => $senderEmail],
        'to' => [['name' => $name, 'email' => $email]],
        'subject' => 'Your Human Resilience Profile',
        'htmlContent' => $emailHtml,
        'tags' => ['resilience-assessment', 'completed'],
        'headers' => ['idempotencyKey' => $idempotencyKey],
    ]);
} catch (Throwable $error) {
    error_log('Resilience assessment email failed: ' . $error->getMessage());
    respond(502, ['ok' => false, 'message' => 'Your profile was saved, but the email could not be sent. Please try again.']);
}

respond(200, [
    'ok' => true,
    'messageId' => $emailResult['messageId'] ?? null,
]);

