<?php

declare(strict_types=1);

require_once __DIR__ . '/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['error' => 'Method not allowed'], 405);
    exit;
}

try {
    $body = read_json_body();
    $username = trim((string)($body['username'] ?? ''));
    $password = (string)($body['password'] ?? '');

    $statement = db()->prepare('SELECT id, username, password_hash FROM admin_users WHERE username = ? LIMIT 1');
    $statement->execute([$username]);
    $admin = $statement->fetch();

    if (!$admin || !password_verify($password, $admin['password_hash'])) {
        json_response(['error' => 'Invalid username or password'], 401);
        exit;
    }

    session_regenerate_id(true);
    $_SESSION['admin_user_id'] = (int)$admin['id'];
    $_SESSION['admin_username'] = $admin['username'];

    json_response(['ok' => true, 'username' => $admin['username']]);
} catch (Throwable $error) {
    json_response(['error' => $error->getMessage()], 400);
}
