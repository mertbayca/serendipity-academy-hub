<?php

declare(strict_types=1);

// Course waitlist: used when a course has no open ThriveCart cohort.
// Adds the visitor to the Brevo course waitlist, notifies the office and sends a short confirmation.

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

$allowedHosts = ['innovators-serendipity.com', 'www.innovators-serendipity.com'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    if (!in_array($originHost, $allowedHosts, true)) {
        respond(403, ['ok' => false, 'message' => 'Request origin is not allowed.']);
    }
}

$input = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($input)) {
    respond(400, ['ok' => false, 'message' => 'Invalid request.']);
}

// Honeypot: real visitors never see or fill this field.
if (trim((string) ($input['website'] ?? '')) !== '') {
    respond(200, ['ok' => true]);
}

$courses = [
    'resilience' => 'Resilience for the Future',
    'innovation' => 'Creating Innovation Momentum',
    'ai' => 'Be Inspired By AI',
    'ethics' => 'Ethics as Strategy',
];

$name = trim((string) ($input['name'] ?? ''));
$email = trim((string) ($input['email'] ?? ''));
$courseId = (string) ($input['course'] ?? '');
$lang = ($input['lang'] ?? 'en') === 'de' ? 'de' : 'en';

if ($name === '' || strlen($name) > 120) {
    respond(422, ['ok' => false, 'message' => $lang === 'de' ? 'Bitte geben Sie Ihren Namen ein.' : 'Please enter your name.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    respond(422, ['ok' => false, 'message' => $lang === 'de' ? 'Bitte geben Sie eine gültige E-Mail-Adresse ein.' : 'Please enter a valid email address.']);
}
if (!isset($courses[$courseId])) {
    respond(422, ['ok' => false, 'message' => 'Unknown course.']);
}
$courseName = $courses[$courseId];

// Basic abuse protection: at most five requests per IP every 15 minutes.
$rateFile = sys_get_temp_dir() . '/isa-waitlist-' . hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown')) . '.json';
$now = time();
$handle = @fopen($rateFile, 'c+');
if ($handle !== false) {
    if (flock($handle, LOCK_EX)) {
        $attempts = json_decode(stream_get_contents($handle) ?: '[]', true);
        $attempts = array_values(array_filter(is_array($attempts) ? $attempts : [], static fn ($t): bool => is_int($t) && $t > $now - 900));
        if (count($attempts) >= 5) {
            flock($handle, LOCK_UN);
            fclose($handle);
            respond(429, ['ok' => false, 'message' => 'Too many requests. Please try again later.']);
        }
        $attempts[] = $now;
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, json_encode($attempts));
        flock($handle, LOCK_UN);
    }
    fclose($handle);
}

$config = [];
if (is_file(__DIR__ . '/config.php')) {
    $loaded = require __DIR__ . '/config.php';
    $config = is_array($loaded) ? $loaded : [];
}
$apiKey = (string) (getenv('BREVO_API_KEY') ?: ($config['brevo_api_key'] ?? ''));
$senderEmail = (string) ($config['sender_email'] ?? 'office@innovators-serendipity.com');
$senderName = (string) ($config['sender_name'] ?? 'Innovators Serendipity Academy');
$notificationEmail = (string) ($config['notification_email'] ?? $senderEmail);
$listId = (int) ($config['brevo_course_waitlist_list_id'] ?? 0);

if ($apiKey === '') {
    error_log('Course waitlist failed: brevo_api_key is not configured.');
    respond(503, ['ok' => false, 'message' => 'The waitlist is not configured yet.']);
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
            CURLOPT_HTTPHEADER => ['accept: application/json', 'api-key: ' . $apiKey, 'content-type: application/json'],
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
        if (!($status === 0 || $status === 429 || $status >= 500) || $attempt === 3) {
            break;
        }
        usleep(250000 * $attempt);
    }
    throw new RuntimeException($lastError);
}

$safeName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeCourse = htmlspecialchars($courseName, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

$copy = $lang === 'de'
    ? [
        'subject' => 'Sie stehen auf der Warteliste: ' . $courseName,
        'heading' => "Danke, {$safeName}.",
        'body' => "Sie stehen auf der Warteliste für <strong>{$safeCourse}</strong>. Sobald die nächsten Termine feststehen, erfahren Sie es als Erste:r, noch vor der öffentlichen Ankündigung.",
        'sign' => 'Herzliche Grüsse',
    ]
    : [
        'subject' => "You're on the waitlist: " . $courseName,
        'heading' => "Thank you, {$safeName}.",
        'body' => "You're on the waitlist for <strong>{$safeCourse}</strong>. As soon as the next dates are confirmed, you'll be the first to know, before they are announced publicly.",
        'sign' => 'Best regards',
    ];

$confirmationHtml = <<<HTML
<!doctype html>
<html lang="{$lang}"><body style="margin:0;background:#f4f6f8;font-family:Arial,sans-serif;color:#172033">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px"><tr><td align="center">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#fff;border-radius:12px;overflow:hidden">
      <tr><td style="height:6px;background:#1e3a8a"></td></tr>
      <tr><td style="padding:40px">
        <p style="margin:0 0 20px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#1e3a8a">Innovators Serendipity Academy</p>
        <h1 style="margin:0 0 16px;font-size:26px;line-height:1.25;color:#111827">{$copy['heading']}</h1>
        <p style="margin:0 0 24px;font-size:16px;line-height:1.65;color:#4b5563">{$copy['body']}</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#6b7280">{$copy['sign']},<br><strong style="color:#374151">Innovators Serendipity Academy</strong></p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>
HTML;

try {
    $contact = ['email' => $email, 'updateEnabled' => true, 'attributes' => ['FIRSTNAME' => $name]];
    if ($listId > 0) {
        $contact['listIds'] = [$listId];
    }
    brevoRequest($apiKey, 'POST', '/contacts', $contact);

    brevoRequest($apiKey, 'POST', '/smtp/email', [
        'sender' => ['name' => $senderName, 'email' => $senderEmail],
        'to' => [['email' => $notificationEmail]],
        'replyTo' => ['email' => $email, 'name' => $name],
        'subject' => 'Waitlist sign-up: ' . $courseName,
        'textContent' => "New waitlist sign-up\nCourse: {$courseName}\nName: {$name}\nEmail: {$email}\nLanguage: {$lang}",
        'tags' => ['course-waitlist-notification', 'course-' . $courseId],
    ]);

    brevoRequest($apiKey, 'POST', '/smtp/email', [
        'sender' => ['name' => $senderName, 'email' => $senderEmail],
        'replyTo' => ['name' => $senderName, 'email' => $senderEmail],
        'to' => [['name' => $name, 'email' => $email]],
        'subject' => $copy['subject'],
        'htmlContent' => $confirmationHtml,
        'tags' => ['course-waitlist', 'course-' . $courseId],
    ]);
} catch (Throwable $error) {
    error_log('Course waitlist failed: ' . $error->getMessage());
    respond(502, ['ok' => false, 'message' => $lang === 'de'
        ? 'Das hat leider nicht geklappt. Bitte schreiben Sie uns an office@innovators-serendipity.com.'
        : 'Something went wrong. Please email us at office@innovators-serendipity.com.']);
}

respond(200, ['ok' => true]);
