<?php
// include/links.php

// Lazy-load settings sa <head> kung open na ang $conn at hindi pa napupuno ang $GLOBALS['site_settings']
if (empty($GLOBALS['site_settings']) && isset($conn) && $conn instanceof mysqli) {
    try {
        if ($res_links_set = $conn->query('SELECT * FROM settings WHERE id = 1 LIMIT 1')) {
            if ($row_ls = $res_links_set->fetch_assoc()) {
                $GLOBALS['site_settings'] = $row_ls;
            }
            $res_links_set->free();
        }
    } catch (Throwable $e) {
        // Safe fallback kung sarado na ang $conn (hal. sa admin_login.php) o may transient DB error
    }
}

$links_settings           = is_array($GLOBALS['site_settings'] ?? null) ? $GLOBALS['site_settings'] : [];
$site_name_for_title      = trim((string)($links_settings['hotel_name'] ?? '')) ?: 'E & C Hotel';
$default_meta_description = trim((string)($links_settings['hotel_tagline'] ?? '')) ?: 'Welcome to E & C Hotel, your comfortable and pet-friendly stay!';
$default_meta_keywords    = trim((string)($links_settings['meta_keywords'] ?? '')) ?: 'hotel, accommodation, booking, travel';
$default_meta_author      = trim((string)($links_settings['meta_author'] ?? '')) ?: $site_name_for_title;

// Safe favicon path validation
$raw_favicon         = preg_replace('/[\x00-\x1F\x7F]+/', '', trim((string)($links_settings['favicon_url'] ?? ''))) ?? '';
$favicon_url_setting = 'images/ec_logo.png';
if (
    $raw_favicon !== '' &&
    strpos($raw_favicon, '..') === false &&
    !preg_match('/^(javascript|data|vbscript):/i', $raw_favicon)
) {
    $favicon_url_setting = $raw_favicon;
}

$favicon_type = 'image/x-icon';
if (preg_match('/\.png$/i', $favicon_url_setting)) {
    $favicon_type = 'image/png';
} elseif (preg_match('/\.svg$/i', $favicon_url_setting)) {
    $favicon_type = 'image/svg+xml';
} elseif (preg_match('/\.webp$/i', $favicon_url_setting)) {
    $favicon_type = 'image/webp';
} elseif (preg_match('/\.gif$/i', $favicon_url_setting)) {
    $favicon_type = 'image/gif';
} elseif (preg_match('/\.jpe?g$/i', $favicon_url_setting)) {
    $favicon_type = 'image/jpeg';
}

$head_theme_val = strtolower(trim((string)($links_settings['site_theme'] ?? '')));
$common_css_ver = is_file(__DIR__ . '/../css/common.css') ? filemtime(__DIR__ . '/../css/common.css') : 6;
$style_css_path = __DIR__ . '/../css/style.css';
$theme_css_path = __DIR__ . '/../css/theme.css';
?>
<meta name="description" content="<?php echo htmlspecialchars((string)($page_meta_description ?? $default_meta_description), ENT_QUOTES, 'UTF-8'); ?>">
<meta name="keywords" content="<?php echo htmlspecialchars($default_meta_keywords, ENT_QUOTES, 'UTF-8'); ?>">
<meta name="author" content="<?php echo htmlspecialchars($default_meta_author, ENT_QUOTES, 'UTF-8'); ?>">

<?php if ($favicon_url_setting !== ''): ?>
<link rel="icon" type="<?php echo htmlspecialchars($favicon_type, ENT_QUOTES, 'UTF-8'); ?>" href="<?php echo htmlspecialchars($favicon_url_setting, ENT_QUOTES, 'UTF-8'); ?>">
<?php endif; ?>

<?php if ($head_theme_val === 'light' || $head_theme_val === 'dark'): ?>
<script>document.documentElement.setAttribute('data-theme', <?php echo json_encode($head_theme_val); ?>);</script>
<?php endif; ?>

<!-- Latest Bootstrap 5.3.3 CSS -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">

<!-- Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Merienda:wght@400;700&family=Playfair+Display:wght@600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">

<!-- Bootstrap Icons -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

<link rel="stylesheet" href="css/common.css?v=<?php echo (int)$common_css_ver; ?>">
<?php if (is_file($style_css_path)): ?>
<link rel="stylesheet" href="css/style.css?v=<?php echo (int)filemtime($style_css_path); ?>">
<?php endif; ?>
<?php if (is_file($theme_css_path)): ?>
<link rel="stylesheet" href="css/theme.css?v=<?php echo (int)filemtime($theme_css_path); ?>">
<?php endif; ?>