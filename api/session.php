<?php

declare(strict_types=1);

require_once __DIR__ . '/auth.php';

json_response([
    'authenticated' => !empty($_SESSION['admin_user_id']),
    'username' => $_SESSION['admin_username'] ?? null,
]);
