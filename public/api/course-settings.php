<?php
declare(strict_types=1);

// Public reads contain only published information. Editing requires a separate
// high-entropy key. Only its SHA-256 digest belongs on the server.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $result): void {
    http_response_code($status);
    echo json_encode($result, JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $message, int $status = 422): void {
    reply($status, ['message' => $message]);
}

function price($value, bool $required = false) {
    if ($value === null && !$required) return null;
    if ((!is_float($value) && !is_int($value)) || $value < 0.01 || $value > 1000000 || round($value, 2) != $value) {
        fail('Enter a positive euro amount with at most two decimal places.');
    }
    return $value;
}

function checkout($value, bool $required = false): string {
    if ($value === '' && !$required) return '';
    if (!is_string($value) || strlen($value) > 500 ||
        !preg_match('~^https://innovators-serendipity-academy\.thrivecart\.com/[a-z0-9_-]+/?$~iD', $value)) {
        fail('Use a product link from ISA’s ThriveCart account.');
    }
    return $value;
}

function validateCourse(string $id, array $input): array {
    $counts = ['ai'=>3, 'ethics'=>3, 'resilience'=>4, 'innovation'=>4];
    $status = $input['status'] ?? null;
    $rows = $input['sessions'] ?? null;
    if (!isset($counts[$id]) || !is_array($rows) || count($rows) !== $counts[$id] ||
        !in_array($status, ['open','waitlist','sold_out'], true)) fail('Invalid programme or status.');
    $open = $status === 'open';
    $course = [
        'status'=>$status,
        'price'=>price($input['price'] ?? null, $open),
        'compareAt'=>price($input['compareAt'] ?? null),
        'checkoutUrl'=>checkout($input['checkoutUrl'] ?? '', $open),
        'sessionPrice'=>price($input['sessionPrice'] ?? null),
        'sessions'=>[],
    ];
    if ($course['compareAt'] && (!$course['price'] || $course['compareAt'] <= $course['price'])) {
        fail('The regular price must exceed the booking price.');
    }
    if ($id === 'resilience') {
        $course['teamPrice'] = price($input['teamPrice'] ?? null, true);
        $course['customPrice'] = price($input['customPrice'] ?? null, true);
    }
    $previous = '';
    foreach ($rows as $row) {
        if (!is_array($row)) fail('Invalid session.');
        $date = $row['date'] ?? '';
        $time = $row['time'] ?? '';
        if (!is_string($date) || !is_string($time)) fail('Invalid date or time.');
        if ($open || $date !== '') {
            if (!preg_match('/^(\d{4})-(\d\d)-(\d\d)$/D', $date, $parts) ||
                !checkdate((int)$parts[2], (int)$parts[3], (int)$parts[1]) || $date <= $previous) {
                fail('Enter valid dates in chronological order.');
            }
            $previous = $date;
        }
        if (($open || $time !== '') && !preg_match('/^(?:[01]\d|2[0-2]):[0-5]\d$/D', $time)) {
            fail('Enter a start time before 23:00.');
        }
        $link = checkout($row['checkoutUrl'] ?? '');
        if ($link && !$course['sessionPrice']) fail('Enter the individual session price.');
        $course['sessions'][] = ['date'=>$date, 'time'=>$time, 'checkoutUrl'=>$link];
    }
    if ($open && $course['sessions'][0]['date'] <= todayZurich()) fail('Please enter a future start date.');
    return $course;
}

function todayZurich(): string {
    return (new DateTimeImmutable('now', new DateTimeZone('Europe/Zurich')))->format('Y-m-d');
}

// Some shared hosts restrict PHP to the document root. In that case never
// create a publicly readable JSON file, even briefly during an atomic save.
const HOSTED_FILE = __DIR__ . '/course-data/courses.php';
const DATA_GUARD = "<?php http_response_code(404); exit; __halt_compiler();\n";

function storageError(string $path): void {
    if ($path === HOSTED_FILE) {
        fail('PHP cannot save course changes. Ask the host to give PHP write access to the api/course-data folder only.', 503);
    }
    fail('PHP cannot save to the private course folder. Check its write permissions and the ISA_COURSE_DATA_DIR setting.', 503);
}

function prepareDirectory(string $dir): bool {
    return (@is_dir($dir) || @mkdir($dir, 0700, true) || @is_dir($dir))
        && @is_writable($dir) && @is_readable($dir);
}

function settingsPath(bool $editing): string {
    $configured = getenv('ISA_COURSE_DATA_DIR');
    $dir = $configured ?: dirname(__DIR__, 2) . '/isa-course-data';
    $private = $dir . '/courses.json';

    // Never switch an explicit location or start over after a failed save.
    // Suppress filesystem warnings for paths outside the host's open_basedir.
    if ($configured) return $private;
    if (@is_file(HOSTED_FILE)) {
        if (@is_file($private)) fail('Two course catalogues exist. Ask the host to select the active one with ISA_COURSE_DATA_DIR.', 503);
        return HOSTED_FILE;
    }
    if (@is_file($private) || !$editing || prepareDirectory($dir)) return $private;
    return HOSTED_FILE;
}

function loadSettings(string $path): array {
    if (!@is_file($path)) return ['revision'=>0, 'courses'=>[]];
    $data = (string)@file_get_contents($path);
    if ($path === HOSTED_FILE) {
        if (strpos($data, DATA_GUARD) !== 0) fail('Saved course information is unavailable.', 503);
        $data = substr($data, strlen(DATA_GUARD));
    }
    $snapshot = json_decode($data, true);
    if (!is_int($snapshot['revision'] ?? null) || !is_array($snapshot['courses'] ?? null)) {
        fail('Saved course information is unavailable.', 503);
    }
    return $snapshot;
}

function writeSettings(string $path, array $snapshot, bool $probe = false): void {
    $json = json_encode($snapshot, JSON_UNESCAPED_SLASHES);
    if ($json === false) fail('Unable to encode course settings.', 503);
    $data = ($path === HOSTED_FILE ? DATA_GUARD : '') . $json;
    $tmp = dirname($path) . '/.save-' . bin2hex(random_bytes(12)) . '.php';
    $target = $probe ? $tmp . '.check.php' : $path;
    if (@file_put_contents($tmp, $data) !== strlen($data) || !@rename($tmp, $target)) {
        @unlink($tmp);
        storageError($path);
    }
    if ($probe) {
        $ok = @file_get_contents($target) === $data;
        if (!@unlink($target) || !$ok) storageError($path);
    }
}

function sendSnapshot(array $snapshot, bool $admin): void {
    if (!$admin) {
        foreach ($snapshot['courses'] as &$course) {
            if ($course['status'] === 'open' && $course['sessions'][0]['date'] > todayZurich()) continue;
            if ($course['status'] === 'open') $course['status'] = 'waitlist';
            $course['checkoutUrl'] = '';
            $course['price'] = $course['compareAt'] = $course['sessionPrice'] = null;
            $course['sessions'] = array_fill(0, count($course['sessions']), ['date'=>'','time'=>'','checkoutUrl'=>'']);
        }
        unset($course);
    }
    $snapshot['courses'] = (object)$snapshot['courses'];
    reply(200, $snapshot);
}

$method = $_SERVER['REQUEST_METHOD'] ?? '';
if ($method === 'GET') sendSnapshot(loadSettings(settingsPath(false)), false);
if ($method !== 'POST') {
    header('Allow: GET, POST');
    fail('Method not allowed.', 405);
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!in_array($origin, ['https://innovators-serendipity.com','https://www.innovators-serendipity.com'],true)
    || $origin !== 'https://' . strtolower($_SERVER['HTTP_HOST'] ?? '')) fail('Invalid origin.', 403);
$hash = getenv('ISA_COURSE_KEY_SHA256');
if (!$hash && is_file(__DIR__.'/course-admin-hash.php')) $hash = require __DIR__.'/course-admin-hash.php';
if (!is_string($hash) || !preg_match('/^[a-f0-9]{64}$/D', $hash)) fail('Course editing has not been enabled on this host.', 503);
$key = $_SERVER['HTTP_X_ISA_COURSE_KEY'] ?? '';
$digest = hash('sha256', $key);
$authorized = hash_equals($hash, $digest);
// Additional editors can be revoked individually without rotating the owner key.
$editorFile = __DIR__ . '/course-editor-hashes.php';
if (is_file($editorFile)) {
    $editors = require $editorFile;
    if (is_array($editors)) {
        foreach ($editors as $editorHash) {
            if (is_string($editorHash) && hash_equals($editorHash, $digest)) $authorized = true;
        }
    }
}
if ($key === '' || !$authorized) fail('Invalid course editor key.', 401);
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') fail('Expected JSON.', 415);
$raw = file_get_contents('php://input', false, null, 0, 16385);
if ($raw === false || strlen($raw) > 16384) fail('Request too large.', 413);
$body = json_decode($raw, true, 8);
if (!is_array($body)) fail('Invalid request.', 400);
$reading = ($body['action'] ?? '') === 'read';
if (!$reading) {
    if (!is_string($body['id'] ?? null) || !is_array($body['course'] ?? null)) fail('Invalid course.');
    $course = validateCourse($body['id'], $body['course']);
}
$file = settingsPath(true);
if (!prepareDirectory(dirname($file))) storageError($file);
$lock = @fopen($file.'.lock','c');
if (!$lock || !@flock($lock,LOCK_EX)) storageError($file);
clearstatcache();
$snapshot = loadSettings($file);
if ($reading) {
    // Check the actual save operations at sign-in without touching the catalogue.
    writeSettings($file, [], true);
    fclose($lock);
    sendSnapshot($snapshot, true);
}
if (($body['revision'] ?? null) !== $snapshot['revision']) fail('Someone updated the catalogue. Reload before saving.',409);
$snapshot['courses'][$body['id']] = $course;
$snapshot['revision']++;
writeSettings($file, $snapshot);
fclose($lock);
sendSnapshot($snapshot,true);
