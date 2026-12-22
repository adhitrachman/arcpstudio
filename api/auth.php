<?php

declare(strict_types=1);

require_once __DIR__ . '/config.php';

session_name('jarpul_cms_session');
session_start([
    'cookie_httponly' => true,
    'cookie_samesite' => 'Lax',
]);

function require_admin(): void
{
    if (!empty($_SESSION['admin_user_id'])) {
        return;
    }

    json_response(['error' => 'Unauthorized'], 401);
    exit;
}
