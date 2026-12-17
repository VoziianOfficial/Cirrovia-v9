<?php
declare(strict_types=1);
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function finish(int $status, string $error = ''): void {
    http_response_code($status);
    echo json_encode($status === 200 ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}
function setting(string $name, string $fallback = ''): string {
    $value = getenv($name);
    if ($value === false) $value = $_SERVER[$name] ?? $_ENV[$name] ?? $fallback;
    return is_string($value) ? $value : $fallback;
}
function validEmail(string $value): bool {
    return strlen($value) <= 254 && !preg_match('/[\r\n\x00]/', $value) && filter_var($value, FILTER_VALIDATE_EMAIL) !== false;
}
function field(string $key, int $limit): string {
    $value = $_POST[$key] ?? null;
    if (!is_string($value) || strlen($value) > $limit * 4 || !preg_match('/[^\s\p{Z}]/u', $value) || preg_match_all('/./us', $value) > $limit || strpos($value, "\0") !== false) finish(422, 'validation');
    return trim($value);
}
function mimeText(string $value): string {
    $words = [];
    $word = '';
    foreach (preg_split('//u', $value, -1, PREG_SPLIT_NO_EMPTY) as $character) {
        if (strlen($word . $character) > 42) {
            $words[] = '=?UTF-8?B?' . base64_encode($word) . '?=';
            $word = '';
        }
        $word .= $character;
    }
    if ($word !== '') $words[] = '=?UTF-8?B?' . base64_encode($word) . '?=';
    return implode(' ', $words);
}
function smtpTimeout($socket, float $deadline): void {
    $remaining = $deadline - microtime(true);
    if ($remaining <= 0) throw new RuntimeException('SMTP operation timed out.');
    $seconds = (int) $remaining;
    stream_set_timeout($socket, $seconds, max(1, (int) (($remaining - $seconds) * 1000000)));
}
function smtpWrite($socket, string $data, float $deadline): void {
    while ($data !== '') {
        smtpTimeout($socket, $deadline);
        $written = @fwrite($socket, $data);
        if ($written === false || $written === 0) throw new RuntimeException('SMTP write failed.');
        $data = substr($data, $written);
    }
}
function smtpRead($socket, array $expected, float $deadline): void {
    $code = null;
    for ($i = 0; $i < 100; $i++) {
        smtpTimeout($socket, $deadline);
        $line = @fgets($socket, 2048);
        if ($line === false || !preg_match('/^(\d{3})([ -])[^\r\n]*\r?\n$/', $line, $match)) throw new RuntimeException('Invalid SMTP response.');
        if ($code !== null && $code !== (int) $match[1]) throw new RuntimeException('Inconsistent SMTP response.');
        $code = (int) $match[1];
        if ($match[2] === ' ') {
            if (!in_array($code, $expected, true)) throw new RuntimeException('SMTP command rejected with status ' . $code . '.');
            return;
        }
    }
    throw new RuntimeException('SMTP response is too long.');
}
function smtpCommand($socket, string $command, array $expected, float $deadline): void {
    smtpWrite($socket, $command . "\r\n", $deadline);
    smtpRead($socket, $expected, $deadline);
}
function sendSmtp(string $host, int $port, string $encryption, string $username, string $password, string $from, string $to, string $message): void {
    if (!function_exists('stream_socket_client')) throw new RuntimeException('SMTP sockets are not available.');
    $context = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'allow_self_signed' => false, 'peer_name' => trim($host, '[]')]]);
    $deadline = microtime(true) + 18;
    $socket = @stream_socket_client(($encryption === 'ssl' ? 'tls' : 'tcp') . '://' . $host . ':' . $port, $errno, $error, 8, STREAM_CLIENT_CONNECT, $context);
    if ($socket === false) throw new RuntimeException('Could not connect to the SMTP server.');
    try {
        $hello = 'EHLO ' . substr(strrchr($from, '@'), 1);
        smtpRead($socket, [220], $deadline);
        smtpCommand($socket, $hello, [250], $deadline);
        if ($encryption === 'tls') {
            smtpCommand($socket, 'STARTTLS', [220], $deadline);
            smtpTimeout($socket, $deadline);
            if (@stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT) !== true) throw new RuntimeException('SMTP TLS negotiation failed.');
            smtpCommand($socket, $hello, [250], $deadline);
        }
        if ($username !== '') {
            smtpCommand($socket, 'AUTH LOGIN', [334], $deadline);
            smtpCommand($socket, base64_encode($username), [334], $deadline);
            smtpCommand($socket, base64_encode($password), [235], $deadline);
        }
        smtpCommand($socket, 'MAIL FROM:<' . $from . '>', [250], $deadline);
        smtpCommand($socket, 'RCPT TO:<' . $to . '>', [250, 251], $deadline);
        smtpCommand($socket, 'DATA', [354], $deadline);
        smtpWrite($socket, preg_replace('/^\./m', '..', rtrim($message, "\r\n")) . "\r\n.\r\n", $deadline);
        smtpRead($socket, [250], $deadline);
        @fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finish(405, 'method');
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 65536) finish(413, 'validation');
if (strtolower($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') finish(403, 'origin');
if (isset($_SERVER['HTTP_ORIGIN'])) {
    $origin = parse_url($_SERVER['HTTP_ORIGIN']);
    $current = parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''));
    if (!is_array($origin) || !is_array($current) || !in_array($origin['scheme'] ?? '', ['http', 'https'], true) || empty($origin['host']) || strcasecmp($origin['host'], $current['host'] ?? '') !== 0 || ($origin['port'] ?? ($origin['scheme'] === 'https' ? 443 : 80)) !== ($current['port'] ?? ($origin['scheme'] === 'https' ? 443 : 80))) finish(403, 'origin');
}
$name = field('name', 100);
$email = field('email', 254);
$service = field('service', 400);
$message = field('message', 3000);
if (($_POST['consent'] ?? '') !== 'yes' || (isset($_POST['website']) && $_POST['website'] !== '') || !validEmail($email) || preg_match('/[\r\n]/', $name)) finish(422, 'validation');
$failure = 'configuration';
try {
    $raw = @file_get_contents(__DIR__ . '/config/config.js');
    if (!is_string($raw) || !preg_match('/\A\s*window\.CONFIG\s*=\s*(\{[\s\S]*\})\s*;?\s*\z/', preg_replace('/^\xEF\xBB\xBF/', '', $raw), $match)) throw new RuntimeException('The site configuration could not be read.');
    $config = json_decode($match[1], true);
    if (json_last_error() !== JSON_ERROR_NONE || !is_array($config) || !is_array($config['form'] ?? null) || !is_array($config['form']['options'] ?? null)) throw new RuntimeException('The site configuration is not valid JSON.');
    $options = array_map(function ($option): string {
        if (!is_string($option) || trim($option) === '' || strlen($option) > 1600 || !preg_match('//u', $option)) throw new RuntimeException('A service option is invalid.');
        return trim($option);
    }, $config['form']['options']);
    if (!$options) throw new RuntimeException('At least one service option is required.');
    if (!in_array($service, $options, true)) finish(422, 'validation');
    $to = is_string($config['email'] ?? null) ? trim($config['email']) : '';
    if (!validEmail($to) || preg_match('/\.(example|test|invalid|localhost)$/i', $to)) throw new RuntimeException('A real recipient email address is required.');
    $subject = $config['form']['subject'] ?? null;
    $siteName = $config['name'] ?? '';
    if (!is_string($subject) || trim($subject) === '' || strlen($subject) > 300 || !preg_match('//u', $subject) || preg_match('/[\r\n\x00]/', $subject) || !is_string($siteName) || strlen($siteName) > 160 || !preg_match('//u', $siteName) || preg_match('/[\r\n\x00]/', $siteName)) throw new RuntimeException('The email subject or site name is invalid.');
    $host = trim(setting('SMTP_HOST', setting('MAIL_HOST')));
    $username = setting('SMTP_USERNAME', setting('MAIL_USERNAME'));
    $password = setting('SMTP_PASSWORD', setting('MAIL_PASSWORD'));
    $encryption = strtolower(trim(setting('SMTP_ENCRYPTION', setting('MAIL_ENCRYPTION', 'tls'))));
    $port = filter_var(setting('SMTP_PORT', setting('MAIL_PORT', $encryption === 'ssl' ? '465' : '587')), FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 65535]]);
    if ($host !== '' && (!preg_match('/\A(?:[a-z\d.-]+|\[[a-f\d:]+\])\z/i', $host) || $port === false || !in_array($encryption, ['tls', 'ssl', 'none'], true) || ($encryption === 'none' && (!in_array(strtolower($host), ['localhost', '127.0.0.1', '[::1]'], true) || $username !== '' || $password !== '')) || (($username === '') !== ($password === '')))) throw new RuntimeException('The SMTP settings are incomplete or invalid.');
    $from = trim(setting('MAIL_FROM_ADDRESS'));
    if ($from === '' && validEmail($username)) $from = $username;
    if ($from === '' && validEmail((string) ini_get('sendmail_from'))) $from = (string) ini_get('sendmail_from');
    if ($from === '') {
        $domain = strtolower($_SERVER['SERVER_NAME'] ?? '');
        if (strpos($domain, '.') !== false && filter_var($domain, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME) && !filter_var($domain, FILTER_VALIDATE_IP)) $from = 'no-reply@' . $domain;
    }
    if (!validEmail($from)) throw new RuntimeException('A sender address is required through MAIL_FROM_ADDRESS or the site domain.');
    $headers = [
        'Date: ' . gmdate('D, d M Y H:i:s') . ' +0000',
        'From: ' . ($siteName !== '' ? mimeText($siteName) . ' ' : '') . '<' . $from . '>',
        'Reply-To: <' . $email . '>',
        'Message-ID: <' . bin2hex(random_bytes(16)) . '@' . substr(strrchr($from, '@'), 1) . '>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64'
    ];
    $body = chunk_split(base64_encode("Site: $siteName\nName: $name\nEmail: $email\nService: $service\n\n" . str_replace(["\r\n", "\r"], "\n", $message)), 76, "\r\n");
    $subject = mimeText($subject);
    $failure = 'delivery';
    if ($host !== '') {
        sendSmtp($host, (int) $port, $encryption, $username, $password, $from, $to, implode("\r\n", array_merge(['To: <' . $to . '>', 'Subject: ' . $subject], $headers)) . "\r\n\r\n" . $body);
    } elseif (!function_exists('mail') || !@mail($to, $subject, $body, implode("\r\n", $headers), '-f' . escapeshellarg($from))) {
        throw new RuntimeException('The hosting mail transport did not accept the message.');
    }
    finish(200);
} catch (Throwable $error) {
    error_log('Contact form ' . $failure . ' failed: ' . $error->getMessage());
    finish(503, $failure);
}
