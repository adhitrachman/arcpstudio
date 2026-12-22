<?php

declare(strict_types=1);

require_once __DIR__ . '/auth.php';

function set_nested_value(array &$target, string $section, string $key, string $value): void
{
    if (!isset($target[$section]) || !is_array($target[$section])) {
        $target[$section] = [];
    }
    $target[$section][$key] = $value;
}

function get_content(): array
{
    $content = [
        'profile' => [],
        'hero' => [],
        'about' => [],
        'showreel' => [],
        'contact' => [],
        'portfolio_items' => []
    ];

    $pdo = db();
    
    // Fetch Settings
    $fields = $pdo->query('SELECT section_name, key_name, key_value FROM settings ORDER BY section_name, key_name')->fetchAll();
    foreach ($fields as $field) {
        set_nested_value($content, $field['section_name'], $field['key_name'], $field['key_value']);
    }

    // Fetch Portfolio Items
    $items = $pdo->query('SELECT id, category, title, description, video_url, thumbnail, duration, before_image, after_image FROM portfolio_items ORDER BY sort_order, id')->fetchAll();
    
    foreach ($items as $item) {
        $item['id'] = (int)$item['id'];
        $content['portfolio_items'][] = $item;
    }

    return $content;
}

function require_string(array $source, string $key): string
{
    if (!isset($source[$key]) || !is_scalar($source[$key])) {
        return '';
    }
    return trim((string)$source[$key]);
}

function upsert_setting(PDO $pdo, string $section, string $key, string $value): void
{
    $statement = $pdo->prepare(
        'INSERT INTO settings (section_name, key_name, key_value)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE key_value = VALUES(key_value)'
    );
    $statement->execute([$section, $key, $value]);
}

function save_content(array $content): void
{
    $requiredSettings = [
        'profile' => ['name', 'footer', 'favicon'],
        'hero' => ['eyebrow', 'title', 'copy', 'whatsapp_number', 'whatsapp_message', 'video_url'],
        'about' => ['kicker', 'title', 'copy_1', 'copy_2', 'copy_3', 'tools', 'certification_text', 'portrait_image'],
        'showreel' => ['kicker', 'title', 'video_url'],
        'contact' => ['kicker', 'title', 'copy', 'email', 'instagram', 'tiktok', 'linkedin']
    ];

    $pdo = db();
    $pdo->beginTransaction();

    try {
        // 1. Update Settings
        foreach ($requiredSettings as $section => $keys) {
            if (!isset($content[$section]) || !is_array($content[$section])) {
                throw new RuntimeException("Missing section: {$section}");
            }
            foreach ($keys as $key) {
                upsert_setting($pdo, $section, $key, require_string($content[$section], $key));
            }
        }

        // 2. Refresh Portfolio Items
        $pdo->exec('DELETE FROM portfolio_items');
        
        $itemStatement = $pdo->prepare(
            'INSERT INTO portfolio_items (category, title, description, video_url, thumbnail, duration, before_image, after_image, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );

        $sortOrder = 1;
        foreach (($content['portfolio_items'] ?? []) as $item) {
            if (!is_array($item)) {
                continue;
            }
            
            $itemStatement->execute([
                require_string($item, 'category'),
                require_string($item, 'title'),
                require_string($item, 'description'),
                require_string($item, 'video_url'),
                require_string($item, 'thumbnail'),
                require_string($item, 'duration'),
                require_string($item, 'before_image'),
                require_string($item, 'after_image'),
                $sortOrder++
            ]);
        }

        $pdo->commit();
    } catch (Throwable $error) {
        $pdo->rollBack();
        throw $error;
    }
}

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        json_response(get_content());
        exit;
    }

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        require_admin();
        save_content(read_json_body());
        json_response(['ok' => true, 'message' => 'Saved']);
        exit;
    }

    json_response(['error' => 'Method not allowed'], 405);
} catch (Throwable $error) {
    json_response(['error' => $error->getMessage()], 500);
}
