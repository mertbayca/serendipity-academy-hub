<?php

declare(strict_types=1);

// ThriveCart webhook receiver.
// In ThriveCart: Settings > API & Webhooks > Webhooks & API > add
//   https://www.innovators-serendipity.com/api/thrivecart-webhook.php
// and copy the "ThriveCart Secret Word" into config.php as 'thrivecart_secret'.

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'HEAD') {
    // ThriveCart pings the URL with HEAD when you save it.
    respond(200, ['ok' => true]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST, HEAD');
    respond(405, ['ok' => false, 'message' => 'Method not allowed.']);
}

$config = [];
$configFile = __DIR__ . '/config.php';
if (is_file($configFile)) {
    $loadedConfig = require $configFile;
    if (is_array($loadedConfig)) {
        $config = $loadedConfig;
    }
}

$secret = (string) ($config['thrivecart_secret'] ?? '');
$brevoKey = (string) (getenv('BREVO_API_KEY') ?: ($config['brevo_api_key'] ?? ''));
$senderEmail = (string) ($config['sender_email'] ?? 'office@innovators-serendipity.com');
$senderName = (string) ($config['sender_name'] ?? 'Innovators Serendipity Academy');
$notificationEmail = (string) ($config['notification_email'] ?? $senderEmail);
$products = is_array($config['thrivecart_products'] ?? null) ? $config['thrivecart_products'] : [];

if ($secret === '' || $brevoKey === '') {
    error_log('ThriveCart webhook: thrivecart_secret or brevo_api_key is not configured.');
    respond(503, ['ok' => false, 'message' => 'Not configured.']);
}

// ThriveCart posts application/x-www-form-urlencoded, with the secret word in the body.
$payload = $_POST;
if ($payload === []) {
    $decoded = json_decode(file_get_contents('php://input') ?: '', true);
    $payload = is_array($decoded) ? $decoded : [];
}

if (!hash_equals($secret, (string) ($payload['thrivecart_secret'] ?? ''))) {
    respond(403, ['ok' => false, 'message' => 'Invalid secret.']);
}

$event = (string) ($payload['event'] ?? '');
$productId = (string) ($payload['base_product'] ?? '');
$orderId = (string) ($payload['order_id'] ?? '');
$customer = is_array($payload['customer'] ?? null) ? $payload['customer'] : [];
$email = strtolower(trim((string) ($customer['email'] ?? '')));
$firstName = trim((string) ($customer['first_name'] ?? ''));
$lastName = trim((string) ($customer['last_name'] ?? ''));

// Only act on products we have configured; acknowledge everything else so ThriveCart doesn't retry.
if (!isset($products[$productId])) {
    respond(200, ['ok' => true, 'ignored' => 'unmapped product']);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(200, ['ok' => true, 'ignored' => 'no valid customer email']);
}

$product = $products[$productId];
$productName = (string) ($product['name'] ?? ($payload['base_product_name'] ?? 'Course'));
$purchasedListId = (int) ($product['purchased_list_id'] ?? 0);
$accessUrl = (string) ($product['access_url'] ?? '');

// Idempotency: ThriveCart retries on non-200 responses.
$dedupeKey = $event . '-' . $orderId . '-' . $productId;
$dedupeFile = sys_get_temp_dir() . '/isa-tc-' . hash('sha256', $dedupeKey);
if ($orderId !== '' && is_file($dedupeFile)) {
    respond(200, ['ok' => true, 'duplicate' => true]);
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

try {
    if ($event === 'order.success') {
        $contact = [
            'email' => $email,
            'updateEnabled' => true,
            'attributes' => array_filter([
                'FIRSTNAME' => $firstName,
                'LASTNAME' => $lastName,
            ], static fn ($value): bool => $value !== ''),
        ];
        if ($purchasedListId > 0) {
            $contact['listIds'] = [$purchasedListId];
        }
        brevoRequest($brevoKey, 'POST', '/contacts', $contact);

        $safeName = htmlspecialchars($firstName !== '' ? $firstName : 'there', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        $safeProduct = htmlspecialchars($productName, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        $safeAccess = htmlspecialchars($accessUrl, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        $accessBlock = $accessUrl !== ''
            ? '<p style="margin:24px 0"><a href="' . $safeAccess . '" style="display:inline-block;background:#245b45;color:#fff;text-decoration:none;font-weight:700;padding:14px 22px;border-radius:999px">Your next step</a></p>'
            : '';

        $welcomeHtml = <<<HTML
<!doctype html>
<html lang="en"><body style="margin:0;background:#eaf0eb;font-family:Arial,sans-serif;color:#102f3e">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px"><tr><td align="center">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#fff;border-radius:16px;overflow:hidden">
      <tr><td style="height:6px;background:#245b45"></td></tr>
      <tr><td style="padding:40px">
        <p style="margin:0 0 20px;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#39755b">Innovators Serendipity Academy</p>
        <h1 style="margin:0 0 16px;font-size:26px;line-height:1.25">Welcome, {$safeName}. Your place is confirmed.</h1>
        <p style="margin:0 0 12px;font-size:16px;line-height:1.65;color:#425d66">Thank you for joining <strong>{$safeProduct}</strong>. We will send your session dates and everything you need to prepare shortly.</p>
        {$accessBlock}
        <p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#65797f">Questions? Just reply to this email.<br><strong>Innovators Serendipity Academy</strong></p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>
HTML;

        brevoRequest($brevoKey, 'POST', '/smtp/email', [
            'sender' => ['name' => $senderName, 'email' => $senderEmail],
            'replyTo' => ['name' => $senderName, 'email' => $senderEmail],
            'to' => [['name' => trim($firstName . ' ' . $lastName) ?: $email, 'email' => $email]],
            'subject' => 'Your place is confirmed: ' . $productName,
            'htmlContent' => $welcomeHtml,
            'tags' => ['thrivecart-welcome', 'product-' . $productId],
        ]);

        $amount = (string) ($payload['order']['total_str'] ?? $payload['order']['total'] ?? '');
        brevoRequest($brevoKey, 'POST', '/smtp/email', [
            'sender' => ['name' => $senderName, 'email' => $senderEmail],
            'to' => [['email' => $notificationEmail]],
            'subject' => 'New ThriveCart order: ' . $productName,
            'textContent' => "New order for {$productName}\nName: {$firstName} {$lastName}\nEmail: {$email}\nAmount: {$amount}\nOrder ID: {$orderId}",
            'tags' => ['thrivecart-notification'],
        ]);
    } elseif ($event === 'order.refund' && $purchasedListId > 0) {
        brevoRequest($brevoKey, 'POST', '/contacts/lists/' . $purchasedListId . '/contacts/remove', [
            'emails' => [$email],
        ]);
    }
} catch (Throwable $error) {
    error_log('ThriveCart webhook failed: ' . $error->getMessage());
    // Non-200 makes ThriveCart retry the webhook.
    respond(502, ['ok' => false, 'message' => 'Processing failed.']);
}

if ($orderId !== '') {
    @file_put_contents($dedupeFile, (string) time());
}

respond(200, ['ok' => true]);
