# Brevo setup for resource delivery and assessments

The resource forms, Innovator Readiness Assessment, and Human Resilience Assessment send through the PHP endpoints in `public/api`. They require PHP 7.4+ with the cURL extension and a Brevo API key stored on the server. The production site must be uploaded to the Apache/PHP host; GitHub Pages can only serve the static frontend and cannot run these endpoints.

## One-time setup

1. Run `npm run build`.
2. In `dist/api`, rename `config.example.php` to `config.php`.
3. Replace `xkeysib-your-key-here` with a newly generated Brevo API key. Confirm the Innovator Assessment list IDs and the two Resilience Assessment list IDs match the corresponding Brevo lists.
4. Upload the contents of `dist` with FileZilla, including the `.htaccess` file inside `api`.
5. Confirm that `https://www.innovators-serendipity.com/api/config.php` returns HTTP 403. Some hosting configurations display the site's 404 design for this protected response; check the HTTP status in the browser Network panel. This is expected and means the key is protected.
6. Keep Brevo API-key IP blocking deactivated for this integration. If it is reactivated later, authorize the web server's exact outbound IP first.
7. Submit either guide form with an email address you can check.
8. Complete a test Innovator Assessment and confirm that the contact moves from the started list to the appropriate high/low score list, with all assessment attributes populated.
9. Complete a test Human Resilience Assessment and confirm that the participant receives the profile email and moves from the resilience-started list to the resilience-completed list.

On later deployments, keep the existing server copy of `api/config.php`; it contains a secret and must not be committed to Git. Never put the API key in a `VITE_` variable: Vite embeds those values in browser JavaScript.

The sender address must be verified in Brevo. The resource endpoint sends two independent messages:

- A branded thank-you email to the requester with the requested PDF attached.
- A signup notification to `office@innovators-serendipity.com`; the requester is not CC'd.

The Innovator Assessment endpoint:

- Adds a contact to the started list after the details gate succeeds.
- Stores the overall score, level, five dimension scores, and weakest dimension on completion.
- Moves the contact to the high- or low-score list so the matching Brevo automation can trigger.

## Brevo contact attributes

Create these attributes in Brevo before testing the completed assessment:

- `ASSESSMENT_SCORE` — number
- `ASSESSMENT_LEVEL` — text
- `ADAPTIVE_LEADERSHIP` — number
- `NETWORK_INTELLIGENCE` — number
- `INNOVATION_EXECUTION` — number
- `STRATEGIC_THINKING` — number
- `LEARNING_ARCHITECTURE` — number
- `WEAKEST_DIMENSION` — text

If a request returns HTTP 502, check the hosting PHP error log. The API writes Brevo's full response there without exposing it to visitors.

## Human Resilience Assessment

Create two dedicated Brevo lists and add their numeric IDs to the server's `api/config.php`:

- `brevo_resilience_started_list_id`
- `brevo_resilience_completed_list_id`

The resilience endpoint:

- Creates or updates the Brevo contact when the participant enters their details.
- Adds the contact to the resilience-started list.
- Stores the overall score, four pillar scores, ten dimension scores, strongest resource and greatest leverage area on completion.
- Moves the contact to the resilience-completed list.
- Sends a branded Human Resilience Profile directly through Brevo transactional email.

Create these Brevo contact attributes before testing:

- `RESILIENCE_SCORE` — number
- `RESILIENCE_LEVEL` — text
- `RES_MIND` — number
- `RES_PURPOSE` — number
- `RES_ACTION` — number
- `RES_CONNECTION` — number
- `RES_POS_ATTITUDE` — number
- `RES_REFRAMING` — number
- `RES_BRAIN_AGILITY` — number
- `RES_MORAL_COMPASS` — number
- `RES_ROLE_MODELS` — number
- `RES_STRENGTHS` — number
- `RES_COURAGE` — number
- `RES_ACTIVE_COPING` — number
- `RES_RELATIONSHIPS` — number
- `RES_PHYSICAL` — number
- `RES_TOP_RESOURCE` — text
- `RES_LEVERAGE` — text

The participant email is sent by `public/api/resilience-assessment.php`; no Brevo automation is required for the initial result email. A follow-up nurture automation can still use the resilience-completed list.
