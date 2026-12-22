<?php

declare(strict_types=1);

require_once __DIR__ . '/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['error' => 'Method not allowed'], 405);
    exit;
}

require_admin();

try {
    $body = read_json_body();
    $currentPassword = (string)($body['currentPassword'] ?? '');
    $newPassword = (string)($body['newPassword'] ?? '');
    $confirmPassword = (string)($body['confirmPassword'] ?? '');

    if ($currentPassword === '' || $newPassword === '' || $confirmPassword === '') {
        throw new RuntimeException('All fields are required.');
    }

    if ($newPassword !== $confirmPassword) {
        throw new RuntimeException('New passwords do not match.');
    }

    if (strlen($newPassword) < 6) {
        throw new RuntimeException('New password must be at least 6 characters.');
    }

    $adminId = (int)$_SESSION['admin_user_id'];
    
    // Fetch user hash
    $stmt = db()->prepare('SELECT password_hash FROM admin_users WHERE id = ? LIMIT 1');
    $stmt->execute([$adminId]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($currentPassword, $user['password_hash'])) {
        throw new RuntimeException('Incorrect current password.');
    }

    // Hash new password using BCRYPT
    $newHash = password_hash($newPassword, PASSWORD_BCRYPT);

    // Update password
    $updateStmt = db()->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?');
    $updateStmt->execute([$newHash, $adminId]);

    json_response(['ok' => true]);
} catch (Throwable $error) {
    json_response(['error' => $error->getMessage()], 400);
}
