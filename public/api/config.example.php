<?php

// Copy this file to config.php on the server and add your Brevo API key.
// config.php is protected by .htaccess and excluded from Git.
return [
    'brevo_api_key' => 'xkeysib-your-key-here',
    'sender_email' => 'office@innovators-serendipity.com',
    'sender_name' => 'Innovators Serendipity Academy',
    'notification_email' => 'office@innovators-serendipity.com',
    'brevo_high_list_id' => 11,
    'brevo_low_list_id' => 12,
    'brevo_started_list_id' => 13,
    // Create two separate Brevo lists for the Human Resilience Assessment.
    // Leave as 0 only if list membership is not required; the CRM contact will still be upserted.
    'brevo_resilience_started_list_id' => 0,
    'brevo_resilience_completed_list_id' => 0,
    // ThriveCart: Settings > API & Webhooks. Secret word verifies incoming webhooks.
    'thrivecart_api_key' => 'your-thrivecart-api-key',
    'thrivecart_secret' => 'your-thrivecart-secret-word',
    // Map ThriveCart product ID => settings. Create the Resilience product in ThriveCart, then fill this in.
    // Example: 90 => ['name' => 'Resilience for the Future: Founding Cohort', 'purchased_list_id' => 16, 'access_url' => ''],
    'thrivecart_products' => [],
];
