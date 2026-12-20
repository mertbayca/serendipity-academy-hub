<?php

declare(strict_types=1);

// A personal introduction only. No marketing subscription or checkout.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $extra = []): void
{
    http_response_code($status);
    echo json_encode(['ok' => $status === 200] + $extra);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405);
}

$host = strtolower($_SERVER['HTTP_HOST'] ?? '');
if (!in_array($host, ['www.innovators-serendipity.com', 'innovators-serendipity.com'], true)
    || ($_SERVER['HTTP_ORIGIN'] ?? '') !== 'https://' . $host) {
    respond(403);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    respond(415);
}

$raw = file_get_contents('php://input', false, null, 0, 8193);
if ($raw === false || strlen($raw) > 8192) {
    respond(413);
}
$data = json_decode($raw, true, 4);
if (!is_array($data)) {
    respond(400);
}
foreach (['name', 'email', 'question', 'language', 'website', 'source', 'channel', 'campaign'] as $field) {
    if (isset($data[$field]) && !is_string($data[$field])) {
        respond(422);
    }
}
$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$question = trim($data['question'] ?? '');
$lang = $data['language'] ?? 'en';
if (($data['website'] ?? '') !== '' || !in_array($lang, ['en', 'de'], true)
    || !preg_match('/^\P{C}{1,100}$/uD', $name) || !preg_match('/\S/u', $name)
    || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254
    || !preg_match('/^.{0,600}$/usD', $question)) {
    respond(422);
}

// Keep only timestamps for the last fifteen minutes, keyed by a hash of the IP.
$rateFile = sys_get_temp_dir() . '/isa-mastermind-' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
$handle = @fopen($rateFile, 'c+');
if (!$handle || !flock($handle, LOCK_EX)) {
    respond(503);
}
$now = time();
$attempts = json_decode(stream_get_contents($handle), true);
$attempts = array_values(array_filter(is_array($attempts) ? $attempts : [],
    static fn ($t): bool => is_int($t) && $t > $now - 900));
if (count($attempts) >= 5) {
    fclose($handle);
    header('Retry-After: 900');
    respond(429);
}
$attempts[] = $now;
rewind($handle);
ftruncate($handle, 0);
fwrite($handle, json_encode($attempts));
fclose($handle);

$config = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : [];
$key = getenv('BREVO_API_KEY') ?: ($config['brevo_api_key'] ?? '');
$team = $config['mastermind_notification_email'] ?? 'e.drzaic@innovators-serendipity.com';
$sender = [
    'email' => $config['sender_email'] ?? 'office@innovators-serendipity.com',
    'name' => $config['sender_name'] ?? 'Innovators Serendipity Academy',
];
if (!$key || !filter_var($team, FILTER_VALIDATE_EMAIL)) {
    respond(503);
}

function deliver(string $to, string $reply, string $subject, string $body): bool
{
    global $key, $sender;
    $curl = curl_init('https://api.brevo.com/v3/smtp/email');
    if ($curl === false) {
        return false;
    }
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 4,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_HTTPHEADER => ['accept: application/json', 'api-key: ' . $key, 'content-type: application/json'],
        CURLOPT_POSTFIELDS => json_encode([
            'sender' => $sender,
            'to' => [['email' => $to]],
            'replyTo' => ['email' => $reply],
            'subject' => $subject,
            'textContent' => $body,
        ]),
    ]);
    $result = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
    curl_close($curl);
    return $result !== false && $status >= 200 && $status < 300;
}

$source = $data['source'] ?? '';
if (!in_array($source, ['hero', 'investment', 'invitation', 'apply_page'], true)) {
    $source = 'apply_page';
}
$summary = "ISA Mastermind · 20-minute conversation requested\nName: $name\nEmail: $email\nLanguage: $lang\nCTA: $source";
foreach (['channel', 'campaign'] as $tag) {
    if (preg_match('/^[\p{L}\p{N} ._-]{1,100}$/uD', $data[$tag] ?? '')) {
        $summary .= "\n" . ucfirst($tag) . ': ' . $data[$tag];
    }
}
if ($question !== '') {
    $summary .= "\n\nDecision shared by the applicant:\n" . $question;
}
if (!deliver($team, $email, "ISA Mastermind · Conversation request ($lang)", $summary)) {
    respond(502);
}

// The enquiry is already with the team. A receipt failure must not prompt resubmission.
$subject = $lang === 'de' ? 'Deine Anfrage zum ISA Mastermind' : 'Your ISA Mastermind enquiry';
$body = $lang === 'de'
    ? "Vielen Dank für deine Anfrage. Elisabeth meldet sich persönlich per E-Mail, um ein 20-minütiges Gespräch mit dir zu vereinbaren. Du kannst uns bei Fragen direkt auf diese Nachricht antworten.\n\nInnovators Serendipity Academy"
    : "Thank you for getting in touch. Elisabeth will email you personally to arrange a 20-minute conversation about your Circle. If you have any questions, you can reply to this email.\n\nInnovators Serendipity Academy";
$receipt = deliver($email, $team, $subject, $body);
if (!$receipt) {
    error_log('ISA Mastermind receipt failed after team notification.');
}
respond(200, ['receipt' => $receipt]);
