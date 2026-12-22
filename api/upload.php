<?php

declare(strict_types=1);

require_once __DIR__ . '/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['error' => 'Method not allowed'], 405);
    exit;
}

require_admin();

try {
    if (empty($_FILES['image']) || !is_array($_FILES['image'])) {
        throw new RuntimeException('No image uploaded.');
    }

    $file = $_FILES['image'];

    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        throw new RuntimeException('Upload failed.');
    }

    if (($file['size'] ?? 0) > 8 * 1024 * 1024) { // Increase to 8MB just in case
        throw new RuntimeException('Image is too large. Maximum size is 8MB.');
    }

    $allowedTypes = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
    ];

    $mimeType = mime_content_type($file['tmp_name']);
    if (!isset($allowedTypes[$mimeType])) {
        throw new RuntimeException('Only JPG, PNG, and WEBP images are allowed.');
    }

    if (getimagesize($file['tmp_name']) === false) {
        throw new RuntimeException('Uploaded file is not a valid image.');
    }

    // Ensure uploads directory exists
    $targetDirectory = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'assets' . DIRECTORY_SEPARATOR . 'uploads';
    if (!is_dir($targetDirectory)) {
        mkdir($targetDirectory, 0755, true);
    }

    $originalName = pathinfo((string)$file['name'], PATHINFO_FILENAME);
    $slug = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '-', $originalName));
    $slug = trim($slug ?: 'jarpul-image', '-');
    $filename = sprintf('%s-%s.%s', $slug, date('YmdHis'), $allowedTypes[$mimeType]);

    $targetPath = $targetDirectory . DIRECTORY_SEPARATOR . $filename;

    if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
        throw new RuntimeException('Cannot save uploaded image.');
    }

    json_response([
        'ok' => true,
        'path' => 'assets/uploads/' . $filename,
    ]);
} catch (Throwable $error) {
    json_response(['error' => $error->getMessage()], 400);
}
