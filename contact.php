<?php
declare(strict_types=1);
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function finish(int $status): void {
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') finish(405);
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') finish(403);
$raw = file_get_contents(__DIR__ . '/config/config.js');
$config = json_decode(trim(substr($raw, strpos($raw, '{')), " ;\r\n\t"), true);
function field(string $key, int $limit): string {
    $value = $_POST[$key] ?? null;
    if (!is_string($value) || trim($value) === '' || strlen($value) > $limit || !preg_match('//u', $value) || str_contains($value, "\0")) finish(422);
    return trim($value);
}
$name = field('name', 400);
$email = field('email', 254);
$service = field('service', 100);
$message = field('message', 12000);
if (($_POST['consent'] ?? '') !== 'yes' || !empty($_POST['website']) || !filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email . $name) || !in_array($service, $config['form']['options'] ?? [], true)) finish(422);
$to = $config['email'] ?? '';
if (!filter_var($to, FILTER_VALIDATE_EMAIL) || str_ends_with(strtolower($to), '.example') || !function_exists('mail')) finish(503);
$headers = ['Reply-To' => $email, 'Content-Type' => 'text/plain; charset=UTF-8', 'From' => $to];
$body = "From: $name\nEmail: $email\nInterest: $service\n\n$message";
$subject = str_replace(["\r","\n"], '', $config['form']['subject']);
finish(mail($to, $subject, $body, $headers) ? 200 : 503);
