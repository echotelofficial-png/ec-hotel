<?php
// include/header.php
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
$csrf_token_value = htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8');

$GLOBALS['site_settings'] = [];

// Panatilihin ang existing $conn kung na-load na ng page bago ang header.php
if (!isset($conn) || !($conn instanceof mysqli)) {
    $conn = null;
    if (file_exists(__DIR__ . '/db_connect.php')) {
        require_once __DIR__ . '/db_connect.php';
    } else {
        error_log("CRITICAL ERROR: db_connect.php not found in " . __DIR__);
    }
}

if ($conn instanceof mysqli) {
    try {
        $stmt_settings_load = $conn->prepare("SELECT * FROM settings WHERE id = 1 LIMIT 1");
        if ($stmt_settings_load) {
            if ($stmt_settings_load->execute()) {
                $result_settings_load = $stmt_settings_load->get_result();
                if ($result_settings_load && $result_settings_load->num_rows === 1) {
                    $GLOBALS['site_settings'] = $result_settings_load->fetch_assoc();
                } else {
                    error_log("Site settings (id=1) not found in database. Using defaults.");
                }
            } else {
                error_log("Failed to execute settings query: " . $stmt_settings_load->error);
            }
            $stmt_settings_load->close();
        } else {
            error_log("Failed to prepare settings statement: " . $conn->error);
        }
    } catch (Throwable $e) {
        error_log("Settings load exception: " . $e->getMessage());
    }
}

$active_site_theme = strtolower(trim((string)($GLOBALS['site_settings']['site_theme'] ?? 'dark')));
if ($active_site_theme !== 'light' && $active_site_theme !== 'dark') {
    $active_site_theme = 'dark';
}
$GLOBALS['site_settings']['site_theme'] = $active_site_theme;

$hotel_name_hdr = htmlspecialchars((string)($GLOBALS['site_settings']['hotel_name'] ?? 'E & C Hotel'), ENT_QUOTES, 'UTF-8');

$current_script_path = $_SERVER['PHP_SELF'] ?? '';
$current_page        = basename($current_script_path);
$is_admin_page       = (strpos($current_script_path, '/admin/') !== false) ||
                       (strpos($current_page, 'admin_') === 0) ||
                       ($current_page === 'admin_login.php');

$is_admin_logged_in  = (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true);
$is_user_logged_in   = (isset($_SESSION['user_logged_in']) && $_SESSION['user_logged_in'] === true);
$is_guest_mode       = (!empty($_SESSION['is_guest']) && $_SESSION['is_guest'] === true && !$is_user_logged_in);

// Shutdown Check (allow admin to preview public pages during maintenance)
$shutdown_active      = (int)($GLOBALS['site_settings']['shutdown_website'] ?? 0);
$shutdown_reason_text = $GLOBALS['site_settings']['shutdown_reason'] ?? "Sorry for the inconvenience, but we're performing some maintenance at the moment. We'll be back online shortly!";

if ($shutdown_active === 1 && !$is_admin_page && !$is_admin_logged_in) {
    if (!headers_sent()) {
        header('HTTP/1.1 503 Service Unavailable');
        header('Retry-After: 3600');
    }
    echo "<div style='text-align:center;padding:50px;font-family:Arial,sans-serif;color:#333;background:#fff;'>";
    echo "<h1>We&rsquo;ll be back soon!</h1>";
    echo "<p>" . nl2br(htmlspecialchars((string)$shutdown_reason_text, ENT_QUOTES, 'UTF-8')) . "</p>";
    echo "<p>&mdash; The " . $hotel_name_hdr . " Team</p></div>";
    if ($conn instanceof mysqli) { $conn->close(); }
    exit();
}

$is_rooms_nav = in_array($current_page, ['rooms.php', 'room_details_page.php', 'book_room_confirm.php'], true);
?>
<script>document.documentElement.setAttribute('data-theme', <?php echo json_encode($active_site_theme); ?>);</script>
<?php if ($active_site_theme === 'dark'): ?>
<style>html[data-theme="dark"], html[data-theme="dark"] body { background-color: #0b0b0b !important; color: #f5f0e1; }</style>
<?php endif; ?>
<link rel="stylesheet" href="css/theme.css?v=<?php echo is_file(__DIR__ . '/../css/theme.css') ? filemtime(__DIR__ . '/../css/theme.css') : 1; ?>">
<div class="dynamic-island-wrapper">
    <nav class="navbar navbar-expand-lg dynamic-island-nav">
        <div class="container-fluid px-1">
            <a class="navbar-brand fw-bold h-font d-flex align-items-center" href="index.php">
                <img src="./images/ec_logo.png" width="42" height="42" class="rounded-circle me-2 object-fit-cover shadow-sm" alt="<?php echo $hotel_name_hdr; ?> Logo" onerror="this.onerror=null;this.src='./images/E&amp;C Hotel_logo.png';">
                <span><?php echo $hotel_name_hdr; ?></span>
            </a>
            <button class="navbar-toggler shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
                    <li class="nav-item">
                        <a class="nav-link <?php echo ($current_page === 'index.php') ? 'active' : ''; ?>" href="index.php">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?php echo $is_rooms_nav ? 'active' : ''; ?>" href="rooms.php">Rooms</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?php echo ($current_page === 'facilities.php') ? 'active' : ''; ?>" href="facilities.php">Facilities</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?php echo ($current_page === 'contact.php') ? 'active' : ''; ?>" href="contact.php">Contact Us</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?php echo ($current_page === 'about.php') ? 'active' : ''; ?>" href="about.php">About</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?php echo ($current_page === 'testimonials_page.php') ? 'active' : ''; ?>" href="testimonials_page.php">Testimonials</a>
                    </li>
                </ul>
                <div class="d-flex align-items-center gap-2 mt-2 mt-lg-0">
                    <?php if ($is_admin_logged_in): ?>
                        <div class="nav-item dropdown">
                            <a class="btn btn-island-outline dropdown-toggle shadow-none" href="#" id="adminDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                <i class="bi bi-person-gear me-1"></i> Admin: <?php echo htmlspecialchars((string)($_SESSION['admin_name'] ?? 'Admin'), ENT_QUOTES, 'UTF-8'); ?>
                            </a>
                            <ul class="dropdown-menu dropdown-menu-end shadow border-0 rounded-4 mt-2" aria-labelledby="adminDropdown">
                                <li><a class="dropdown-item" href="admin_dashboard.php"><i class="bi bi-speedometer2 me-1"></i> Dashboard</a></li>
                                <li><a class="dropdown-item" href="admin_view_bookings.php"><i class="bi bi-calendar-check me-1"></i> Bookings</a></li>
                                <li><a class="dropdown-item" href="admin_add_walkin.php"><i class="bi bi-person-plus me-1"></i> Add Walk-In</a></li>
                                <li><a class="dropdown-item" href="admin_view_rooms.php"><i class="bi bi-door-open me-1"></i> Rooms</a></li>
                                <li><a class="dropdown-item" href="admin_view_facilities.php"><i class="bi bi-stars me-1"></i> Facilities</a></li>
                                <li><a class="dropdown-item" href="admin_view_testimonial.php"><i class="bi bi-chat-square-quote me-1"></i> Testimonials</a></li>
                                <li><a class="dropdown-item" href="admin_view_users.php"><i class="bi bi-people me-1"></i> Users</a></li>
                                <li><a class="dropdown-item" href="admin_view_contacts.php"><i class="bi bi-envelope-paper me-1"></i> Messages</a></li>
                                <li><a class="dropdown-item" href="admin_reports.php"><i class="bi bi-file-earmark-bar-graph me-1"></i> Revenue Reports</a></li>
                                <li><a class="dropdown-item" href="admin_payment_settings.php"><i class="bi bi-qr-code me-1"></i> Payment &amp; QR</a></li>
                                <li><a class="dropdown-item" href="admin_theme_settings.php"><i class="bi bi-palette me-1"></i> Theme (Light / Dark)</a></li>
                                <li><a class="dropdown-item" href="admin_settings.php"><i class="bi bi-sliders me-1"></i> Settings</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item text-danger" href="admin_logout.php"><i class="bi bi-box-arrow-right me-1"></i> Logout</a></li>
                            </ul>
                        </div>
                    <?php elseif ($is_user_logged_in): ?>
                        <?php
                        $avatar_fallback = './images/ec_logo.png';
                        $raw_pic = trim((string)($_SESSION['user_pic'] ?? ''));

                        if ($raw_pic !== '' && preg_match('#^https?://#i', $raw_pic)) {
                            $user_profile_pic_path = $raw_pic;
                        } elseif ($raw_pic !== '' && is_file(__DIR__ . '/../' . ltrim($raw_pic, '/\\'))) {
                            $user_profile_pic_path = ltrim($raw_pic, '/\\');
                        } else {
                            $default_pic = ltrim(trim((string)($GLOBALS['site_settings']['default_user_pic'] ?? 'images/users/default.png')), '/\\');
                            $user_profile_pic_path = ($default_pic !== '' && is_file(__DIR__ . '/../' . $default_pic))
                                ? $default_pic
                                : $avatar_fallback;
                        }
                        $safe_user_name = htmlspecialchars((string)($_SESSION['user_name'] ?? 'User'), ENT_QUOTES, 'UTF-8');
                        ?>
                        <div class="nav-item dropdown">
                            <a class="btn btn-island-outline dropdown-toggle d-flex align-items-center shadow-none" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                <img src="<?php echo htmlspecialchars($user_profile_pic_path, ENT_QUOTES, 'UTF-8'); ?>" alt="<?php echo $safe_user_name; ?>" width="26" height="26" class="rounded-circle me-2 object-fit-cover" onerror="this.onerror=null;this.src='./images/ec_logo.png';">
                                Hi, <?php echo $safe_user_name; ?>!
                            </a>
                            <ul class="dropdown-menu dropdown-menu-end shadow border-0 rounded-4 mt-2" aria-labelledby="userDropdown">
                                <li><a class="dropdown-item" href="profile.php"><i class="bi bi-person-lines-fill me-1"></i> Profile</a></li>
                                <li><a class="dropdown-item" href="my_bookings.php"><i class="bi bi-calendar-heart me-1"></i> My Bookings</a></li>
                                <li><a class="dropdown-item" href="change_password.php"><i class="bi bi-shield-lock me-1"></i> Change Password</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item text-danger" href="logout.php"><i class="bi bi-box-arrow-right me-1"></i> Logout</a></li>
                            </ul>
                        </div>
                    <?php elseif ($is_guest_mode): ?>
                        <div class="nav-item dropdown">
                            <a class="btn btn-island-outline dropdown-toggle d-flex align-items-center shadow-none" href="#" id="guestDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                <i class="bi bi-person-badge text-warning me-2"></i> Hi, Guest!
                            </a>
                            <ul class="dropdown-menu dropdown-menu-end shadow border-0 rounded-4 mt-2" aria-labelledby="guestDropdown">
                                <li><span class="dropdown-item-text small text-muted">Browsing in Guest Mode</span></li>
                                <li><a class="dropdown-item" href="rooms.php"><i class="bi bi-door-open me-1"></i> Browse Rooms</a></li>
                                <li><a class="dropdown-item" href="#" data-bs-toggle="modal" data-bs-target="#loginModal"><i class="bi bi-box-arrow-in-right me-1"></i> Sign In</a></li>
                                <li><a class="dropdown-item" href="#" data-bs-toggle="modal" data-bs-target="#registerModal"><i class="bi bi-person-plus me-1"></i> Create Account</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item text-danger" href="logout.php"><i class="bi bi-box-arrow-right me-1"></i> Exit Guest Mode</a></li>
                            </ul>
                        </div>
                    <?php else: ?>
                        <button type="button" class="btn btn-island-outline shadow-none" data-bs-toggle="modal" data-bs-target="#loginModal">
                            Login
                        </button>
                        <button type="button" class="btn btn-island-gold shadow-none" data-bs-toggle="modal" data-bs-target="#registerModal">
                            Register
                        </button>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    </nav>
</div>

<?php if (!$is_admin_logged_in && !$is_user_logged_in): ?>
<!-- User Login Modal (3 Options: Manual Login, Google Login, Login as Guest) -->
<div class="modal fade" id="loginModal" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="loginModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow rounded-4 overflow-hidden">
            <div class="modal-header" style="background-color: #141414; color: #e8cc6b; border-bottom: 2px solid #d4af37;">
                <h5 class="modal-title d-flex align-items-center fw-semibold" id="loginModalLabel">
                    <i class="bi bi-person-circle fs-4 me-2"></i> User Login
                </h5>
                <button type="button" class="btn-close btn-close-white shadow-none" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-4">
                <!-- Option 1: Manual Login -->
                <form id="login-form-public" method="POST" action="process_login.php" autocomplete="off">
                    <input type="hidden" name="csrf_token" value="<?php echo $csrf_token_value; ?>">
                    <div id="login-alert-public-modal"></div>
                    <div class="mb-3">
                        <label for="login_email" class="form-label fw-medium small">Email address</label>
                        <input type="email" id="login_email" name="email" class="form-control shadow-none" autocomplete="off" placeholder="Enter your email" maxlength="150" required>
                    </div>
                    <div class="mb-3">
                        <label for="login_password" class="form-label fw-medium small">Password</label>
                        <input type="password" id="login_password" name="password" class="form-control shadow-none" autocomplete="new-password" placeholder="Enter your password" required>
                    </div>
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <button type="submit" name="login_user_submit" class="btn custom-bg text-white px-4 shadow-none">LOGIN</button>
                        <button type="button" id="forgot-password-btn" class="btn btn-link p-0 text-secondary small text-decoration-none shadow-none">Forgot Password?</button>
                    </div>
                </form>

                <hr class="my-3">
                <div class="text-center mb-3 small text-muted fw-medium">OR CONTINUE WITH</div>

                <!-- Option 2 & 3: Google Login & Login as Guest -->
                <div class="row g-2">
                    <div class="col-sm-6">
                        <a href="initiate_google_auth.php" class="btn btn-outline-danger w-100 shadow-none d-flex align-items-center justify-content-center gap-2 py-2">
                            <i class="bi bi-google"></i> Google
                        </a>
                    </div>
                    <div class="col-sm-6">
                        <form method="POST" action="process_guest_login.php" class="m-0">
                            <input type="hidden" name="csrf_token" value="<?php echo $csrf_token_value; ?>">
                            <button type="submit" name="guest_login_submit" class="btn btn-outline-dark w-100 shadow-none d-flex align-items-center justify-content-center gap-2 py-2" <?php echo $is_guest_mode ? 'disabled' : ''; ?>>
                                <i class="bi bi-person-badge text-warning"></i> <?php echo $is_guest_mode ? 'In Guest Mode' : 'Login as Guest'; ?>
                            </button>
                        </form>
                    </div>
                </div>
                <p class="text-center text-muted small mt-2 mb-0">
                    Guest mode lets you browse rooms and rates without creating an account.
                </p>
            </div>
        </div>
    </div>
</div>

<!-- User Registration Modal (3 Options: Manual Register, Google, Login as Guest) -->
<div class="modal fade" id="registerModal" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="registerModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content border-0 shadow rounded-4 overflow-hidden">
            <div class="modal-header" style="background-color: #141414; color: #e8cc6b; border-bottom: 2px solid #d4af37;">
                <h5 class="modal-title d-flex align-items-center fw-semibold" id="registerModalLabel">
                    <i class="bi bi-person-lines-fill fs-4 me-2"></i> User Registration
                </h5>
                <button type="button" class="btn-close btn-close-white shadow-none" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-4">
                <!-- Option 1: Manual Registration -->
                <form id="register-form-public" method="POST" action="process_registration.php" autocomplete="off">
                    <input type="hidden" name="csrf_token" value="<?php echo $csrf_token_value; ?>">
                    <div id="register-alert-public-modal"></div>
                    <span class="badge rounded-pill text-bg-light border mb-3 text-wrap lh-base">
                        Note: Your details must match with your ID that will be required during check-in.
                    </span>
                    <div class="container-fluid px-0">
                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label for="reg_name" class="form-label fw-medium small">Full Name</label>
                                <input id="reg_name" name="name" type="text" class="form-control shadow-none" maxlength="150" autocomplete="off" required>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="reg_email" class="form-label fw-medium small">Email</label>
                                <input id="reg_email" name="email" type="email" class="form-control shadow-none" maxlength="150" autocomplete="off" required>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="reg_phone" class="form-label fw-medium small">Phone Number</label>
                                <input id="reg_phone" name="phone_number" type="tel" class="form-control shadow-none" maxlength="50" autocomplete="off" required>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="reg_address" class="form-label fw-medium small">Address (Optional)</label>
                                <input id="reg_address" name="address" type="text" class="form-control shadow-none" maxlength="255" autocomplete="off">
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="reg_dob" class="form-label fw-medium small">Date of birth (Optional)</label>
                                <input id="reg_dob" name="date_of_birth" type="date" class="form-control shadow-none">
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="reg_password" class="form-label fw-medium small">Password</label>
                                <input id="reg_password" name="password" type="password" class="form-control shadow-none" autocomplete="new-password" required minlength="6">
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="reg_confirm_password" class="form-label fw-medium small">Confirm Password</label>
                                <input id="reg_confirm_password" name="confirm_password" type="password" class="form-control shadow-none" autocomplete="new-password" required minlength="6">
                            </div>
                        </div>
                    </div>
                    <div class="text-center my-2">
                        <button type="submit" name="register_user_submit" class="btn custom-bg text-white px-5 shadow-none">REGISTER</button>
                    </div>
                </form>

                <hr class="my-3">
                <div class="text-center mb-3 small text-muted fw-medium">OR CONTINUE WITH</div>

                <!-- Option 2 & 3: Google Register/Login & Login as Guest -->
                <div class="row g-2">
                    <div class="col-sm-6">
                        <a href="initiate_google_auth.php" class="btn btn-outline-danger w-100 shadow-none d-flex align-items-center justify-content-center gap-2 py-2">
                            <i class="bi bi-google"></i> Google
                        </a>
                    </div>
                    <div class="col-sm-6">
                        <form method="POST" action="process_guest_login.php" class="m-0">
                            <input type="hidden" name="csrf_token" value="<?php echo $csrf_token_value; ?>">
                            <button type="submit" name="guest_login_submit" class="btn btn-outline-dark w-100 shadow-none d-flex align-items-center justify-content-center gap-2 py-2" <?php echo $is_guest_mode ? 'disabled' : ''; ?>>
                                <i class="bi bi-person-badge text-warning"></i> <?php echo $is_guest_mode ? 'In Guest Mode' : 'Login as Guest'; ?>
                            </button>
                        </form>
                    </div>
                </div>
                <p class="text-center text-muted small mt-2 mb-0">
                    Guest mode lets you browse rooms and rates without creating an account.
                </p>
            </div>
        </div>
    </div>
</div>
<?php endif; ?>

<?php
if ($is_admin_page && $current_page !== 'admin_login.php' && $is_admin_logged_in) {
    require_once __DIR__ . '/admin_sidebar.php';
}
?>