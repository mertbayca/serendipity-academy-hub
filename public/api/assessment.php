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

// Basic abuse protection: at most 30 assessment updates per IP every 15 minutes.
$clientIp = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateFile = sys_get_temp_dir() . '/isa-assessment-' . hash('sha256', $clientIp) . '.json';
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
$startedListId = (int) ($config['brevo_started_list_id'] ?? 0);
$highListId = (int) ($config['brevo_high_list_id'] ?? 0);
$lowListId = (int) ($config['brevo_low_list_id'] ?? 0);

if ($apiKey === '' || $startedListId <= 0 || $highListId <= 0 || $lowListId <= 0) {
    error_log('Assessment delivery failed: Brevo configuration is incomplete.');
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

[$firstName, $lastName] = array_pad(explode(' ', $name, 2), 2, ' ');
$payload = [
    'email' => $email,
    'attributes' => [
        'FIRSTNAME' => $firstName,
        'LASTNAME' => $lastName,
    ],
    'updateEnabled' => true,
];

if ($event === 'started') {
    $payload['listIds'] = [$startedListId];
} else {
    $score = filter_var($input['score'] ?? null, FILTER_VALIDATE_INT);
    $level = trim((string) ($input['level'] ?? ''));
    $weakestDimension = trim((string) ($input['weakestDimension'] ?? ''));
    $dimensions = $input['dimensions'] ?? null;
    $dimensionKeys = [
        'adaptiveLeadership',
        'networkIntelligence',
        'innovationExecution',
        'strategicThinking',
        'learningArchitecture',
    ];

    if ($score === false || $score < 0 || $score > 100 || $level === '' || strlen($level) > 80 ||
        $weakestDimension === '' || strlen($weakestDimension) > 120 || !is_array($dimensions)) {
        respond(422, ['ok' => false, 'message' => 'Invalid assessment result.']);
    }

    $dimensionValues = [];
    foreach ($dimensionKeys as $key) {
        $value = filter_var($dimensions[$key] ?? null, FILTER_VALIDATE_INT);
        if ($value === false || $value < 0 || $value > 100) {
            respond(422, ['ok' => false, 'message' => 'Invalid assessment result.']);
        }
        $dimensionValues[$key] = $value;
    }

    $scoredListId = $score >= 65 ? $highListId : $lowListId;
    $oppositeListId = $score >= 65 ? $lowListId : $highListId;
    $payload['attributes'] += [
        'ASSESSMENT_SCORE' => $score,
        'ASSESSMENT_LEVEL' => $level,
        'ADAPTIVE_LEADERSHIP' => $dimensionValues['adaptiveLeadership'],
        'NETWORK_INTELLIGENCE' => $dimensionValues['networkIntelligence'],
        'INNOVATION_EXECUTION' => $dimensionValues['innovationExecution'],
        'STRATEGIC_THINKING' => $dimensionValues['strategicThinking'],
        'LEARNING_ARCHITECTURE' => $dimensionValues['learningArchitecture'],
        'WEAKEST_DIMENSION' => $weakestDimension,
    ];
    $payload['listIds'] = [$scoredListId];
    $payload['unlinkListIds'] = [$startedListId, $oppositeListId];
}

try {
    brevoRequest($apiKey, 'POST', '/contacts', $payload);
} catch (Throwable $error) {
    error_log('Assessment delivery failed: ' . $error->getMessage());
    respond(502, ['ok' => false, 'message' => 'We could not save your assessment. Please try again.']);
}

respond(200, ['ok' => true]);
