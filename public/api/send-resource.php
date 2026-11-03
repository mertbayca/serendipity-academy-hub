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

$name = trim((string) ($input['name'] ?? ''));
$email = trim((string) ($input['email'] ?? ''));
$resourceId = (string) ($input['resource'] ?? '');

if ($name === '' || strlen($name) > 120) {
    respond(422, ['ok' => false, 'message' => 'Please enter your name.']);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    respond(422, ['ok' => false, 'message' => 'Please enter a valid email address.']);
}

$resources = [
    'ai-people' => [
        'title' => 'AI and People: How to Decide Who Does What',
        'subject' => 'Your AI and People guide',
        'filename' => 'AI and People_Who Does What and How to Decide.pdf',
        'url' => 'https://www.innovators-serendipity.com/resources/ai-and-people-guide.pdf',
        'accent' => '#2563eb',
    ],
    'innovation-audit' => [
        'title' => 'The Innovation Audit: What Senior Leaders Need to Ask, and Rarely Do',
        'subject' => 'Your Innovation Audit guide',
        'filename' => 'ISA_Innovation_Audit_Guide.pdf',
        'url' => 'https://www.innovators-serendipity.com/resources/innovation-audit-guide.pdf',
        'accent' => '#334155',
    ],
];

if (!isset($resources[$resourceId])) {
    respond(422, ['ok' => false, 'message' => 'Unknown resource.']);
}

// Basic abuse protection: at most five delivery requests per IP every 15 minutes.
$clientIp = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateFile = sys_get_temp_dir() . '/isa-resource-' . hash('sha256', $clientIp) . '.json';
$now = time();
$windowSeconds = 15 * 60;
$maxRequests = 5;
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
$notificationEmail = (string) ($config['notification_email'] ?? 'office@innovators-serendipity.com');

if ($apiKey === '') {
    error_log('Resource delivery failed: BREVO_API_KEY is not configured.');
    respond(503, ['ok' => false, 'message' => 'Email delivery is not configured yet.']);
}

function sendBrevoEmail(string $apiKey, array $payload): array
{
    $lastError = 'Unknown Brevo error.';

    for ($attempt = 1; $attempt <= 3; $attempt++) {
        $curl = curl_init('https://api.brevo.com/v3/smtp/email');
        if ($curl === false) {
            throw new RuntimeException('Could not initialise email request.');
        }

        curl_setopt_array($curl, [
            CURLOPT_POST => true,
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

$resource = $resources[$resourceId];
$safeName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeEmail = htmlspecialchars($email, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeTitle = htmlspecialchars($resource['title'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeUrl = htmlspecialchars($resource['url'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$accent = $resource['accent'];

$deliveryHtml = <<<HTML
<!doctype html>
<html lang="en">
<body style="margin:0;background:#f4f6f8;font-family:Arial,sans-serif;color:#172033">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f6f8;padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border-radius:12px;overflow:hidden">
        <tr><td style="height:6px;background:{$accent}"></td></tr>
        <tr><td style="padding:42px 42px 18px">
          <p style="margin:0 0 24px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:{$accent}">Innovators Serendipity Academy</p>
          <h1 style="margin:0 0 20px;font-size:28px;line-height:1.25;color:#111827">Thank you for signing up, {$safeName}.</h1>
          <p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:#4b5563">Your copy of <strong>{$safeTitle}</strong> is attached to this email.</p>
          <p style="margin:0 0 28px;font-size:16px;line-height:1.65;color:#4b5563">You can also download it using the button below.</p>
          <a href="{$safeUrl}" style="display:inline-block;background:{$accent};color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 22px;border-radius:8px">Download your guide</a>
        </td></tr>
        <tr><td style="padding:22px 42px 38px">
          <p style="margin:0;font-size:14px;line-height:1.6;color:#6b7280">Best regards,<br><strong style="color:#374151">Innovators Serendipity Academy</strong></p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
HTML;

$deliveryPayload = [
    'sender' => ['name' => $senderName, 'email' => $senderEmail],
    'replyTo' => ['name' => $senderName, 'email' => $senderEmail],
    'to' => [['name' => $name, 'email' => $email]],
    'subject' => $resource['subject'],
    'htmlContent' => $deliveryHtml,
    'attachment' => [[
        'url' => $resource['url'],
        'name' => $resource['filename'],
    ]],
    'tags' => ['resource-delivery', $resourceId],
    'headers' => ['idempotencyKey' => bin2hex(random_bytes(16))],
];

try {
    $deliveryResult = sendBrevoEmail($apiKey, $deliveryPayload);
} catch (Throwable $error) {
    error_log('Resource delivery failed: ' . $error->getMessage());
    respond(502, ['ok' => false, 'message' => 'We could not send the guide. Please try again.']);
}

// This is intentionally a separate internal email; the requester is not copied.
$notificationHtml = <<<HTML
<p>A visitor requested a blog resource.</p>
<table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#dddddd">
  <tr><th align="left">Name</th><td>{$safeName}</td></tr>
  <tr><th align="left">Email</th><td>{$safeEmail}</td></tr>
  <tr><th align="left">Resource</th><td>{$safeTitle}</td></tr>
</table>
HTML;

try {
    sendBrevoEmail($apiKey, [
        'sender' => ['name' => $senderName, 'email' => $senderEmail],
        'replyTo' => ['name' => $name, 'email' => $email],
        'to' => [['name' => 'Innovators Serendipity Academy', 'email' => $notificationEmail]],
        'subject' => 'New resource signup: ' . $resource['title'],
        'htmlContent' => $notificationHtml,
        'tags' => ['resource-signup', $resourceId],
    ]);
} catch (Throwable $error) {
    // Delivery to the requester succeeded, so do not show them an error.
    error_log('Resource signup notification failed: ' . $error->getMessage());
}

respond(200, [
    'ok' => true,
    'messageId' => $deliveryResult['messageId'] ?? null,
]);
