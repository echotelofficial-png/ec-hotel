<?php
// include/footer.php
$site_settings = $GLOBALS['site_settings'] ?? [];
$hotel_name_footer = (string)($site_settings['hotel_name'] ?? 'E & C Hotel');
$hotel_tagline_footer = !empty($site_settings['hotel_tagline'])
    ? (string)$site_settings['hotel_tagline']
    : 'Experience refined comfort, warm Filipino hospitality, and convenient access in the heart of Laoag City. Whether for business or leisure, E & C Hotel is your home away from home.';
$hotel_address_footer = (string)($site_settings['hotel_address'] ?? 'Laoag City, Ilocos Norte, Philippines');
$hotel_phone_footer   = (string)($site_settings['hotel_phone'] ?? '09474702028');
$hotel_email_footer   = (string)($site_settings['hotel_email'] ?? 'contact@echotel.com');

$sanitize_social_url = static function ($url): string {
    $u = preg_replace('/[\x00-\x1F\x7F]+/', '', trim((string)$url)) ?? '';
    if ($u === '' || !filter_var($u, FILTER_VALIDATE_URL)) {
        return '';
    }
    $scheme = strtolower((string)parse_url($u, PHP_URL_SCHEME));
    return in_array($scheme, ['http', 'https'], true) ? $u : '';
};

$fb_url = $sanitize_social_url($site_settings['social_facebook_url'] ?? ($site_settings['fb_link'] ?? ($site_settings['facebook_url'] ?? '')));
$ig_url = $sanitize_social_url($site_settings['social_instagram_url'] ?? ($site_settings['ig_link'] ?? ''));
$tw_url = $sanitize_social_url($site_settings['social_twitter_url'] ?? ($site_settings['tw_link'] ?? ''));

$copyright_text_footer = (string)($site_settings['copyright_text'] ?? ('Copyright © ' . date('Y') . ' ' . $hotel_name_footer . '. All Rights Reserved.'));
?>

<footer class="container-fluid ec-footer mt-5 pt-4 pb-3">
    <div class="container">
        <div class="row g-4">
            <div class="col-lg-5 col-md-12">
                <h3 class="h-font fw-bold fs-3 mb-3 d-flex align-items-center">
                    <img src="./images/ec_logo.png" width="42" height="42" class="rounded-circle me-2 object-fit-cover border border-warning" alt="<?php echo htmlspecialchars($hotel_name_footer, ENT_QUOTES, 'UTF-8'); ?> Logo" onerror="this.onerror=null;this.src='./images/E&amp;C Hotel_logo.png';">
                    <span><?php echo htmlspecialchars($hotel_name_footer, ENT_QUOTES, 'UTF-8'); ?></span>
                </h3>
                <p class="small lh-lg mb-3">
                    <?php echo htmlspecialchars($hotel_tagline_footer, ENT_QUOTES, 'UTF-8'); ?>
                </p>
                <div class="small">
                    <div class="mb-1"><i class="bi bi-geo-alt-fill text-warning me-2"></i><?php echo htmlspecialchars($hotel_address_footer, ENT_QUOTES, 'UTF-8'); ?></div>
                    <div class="mb-1"><i class="bi bi-telephone-fill text-warning me-2"></i><?php echo htmlspecialchars($hotel_phone_footer, ENT_QUOTES, 'UTF-8'); ?></div>
                    <div><i class="bi bi-envelope-fill text-warning me-2"></i><?php echo htmlspecialchars($hotel_email_footer, ENT_QUOTES, 'UTF-8'); ?></div>
                </div>
            </div>
            <div class="col-lg-4 col-md-6">
                <h5 class="mb-3 fw-semibold">Quick Links</h5>
                <ul class="list-unstyled small">
                    <li class="mb-2"><a href="index.php" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> Home</a></li>
                    <li class="mb-2"><a href="rooms.php" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> Rooms &amp; Suites</a></li>
                    <li class="mb-2"><a href="facilities.php" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> Facilities</a></li>
                    <li class="mb-2"><a href="contact.php" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> Contact Us</a></li>
                    <li class="mb-2"><a href="about.php" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> About Us</a></li>
                    <li><a href="testimonials_page.php" class="text-decoration-none"><i class="bi bi-chevron-right text-warning me-1"></i> Guest Testimonials</a></li>
                </ul>
            </div>
            <div class="col-lg-3 col-md-6">
                <h5 class="mb-3 fw-semibold">Follow Us</h5>
                <?php if ($fb_url !== ''): ?>
                    <a href="<?php echo htmlspecialchars($fb_url, ENT_QUOTES, 'UTF-8'); ?>" target="_blank" rel="noopener noreferrer" class="d-inline-block text-decoration-none mb-2 small">
                        <i class="bi bi-facebook text-warning me-2"></i> Facebook
                    </a><br>
                <?php endif; ?>
                <?php if ($ig_url !== ''): ?>
                    <a href="<?php echo htmlspecialchars($ig_url, ENT_QUOTES, 'UTF-8'); ?>" target="_blank" rel="noopener noreferrer" class="d-inline-block text-decoration-none mb-2 small">
                        <i class="bi bi-instagram text-warning me-2"></i> Instagram
                    </a><br>
                <?php endif; ?>
                <?php if ($tw_url !== ''): ?>
                    <a href="<?php echo htmlspecialchars($tw_url, ENT_QUOTES, 'UTF-8'); ?>" target="_blank" rel="noopener noreferrer" class="d-inline-block text-decoration-none mb-2 small">
                        <i class="bi bi-twitter-x text-warning me-2"></i> Twitter / X
                    </a><br>
                <?php endif; ?>
                <?php if ($fb_url === '' && $ig_url === '' && $tw_url === ''): ?>
                    <p class="small text-secondary mb-0">Stay connected with our latest promos and updates on social media.</p>
                <?php endif; ?>
            </div>
        </div>
    </div>
</footer>

<h6 class="text-center ec-footer-bottom p-3 m-0 small">
    <?php echo htmlspecialchars($copyright_text_footer, ENT_QUOTES, 'UTF-8'); ?>
</h6>

<!-- Latest Bootstrap 5.3.3 Bundle JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>

<script>
document.addEventListener('DOMContentLoaded', function () {
    function bindModalFormReset(modalId, formId, alertBoxId) {
        const modalEl = document.getElementById(modalId);
        const formEl  = document.getElementById(formId);
        if (!modalEl || !formEl) return;

        const clearState = function () {
            formEl.reset();
            if (alertBoxId) {
                const alertEl = document.getElementById(alertBoxId);
                if (alertEl) alertEl.innerHTML = '';
            }
        };

        modalEl.addEventListener('show.bs.modal', clearState);
        modalEl.addEventListener('hidden.bs.modal', clearState);
    }

    bindModalFormReset('loginModal', 'login-form-public', 'login-alert-public-modal');
    bindModalFormReset('registerModal', 'register-form-public', 'register-alert-public-modal');

    // Forgot Password inline notice (replaces popup alert)
    const forgotBtn = document.getElementById('forgot-password-btn');
    const loginAlertBox = document.getElementById('login-alert-public-modal');
    if (forgotBtn && loginAlertBox) {
        forgotBtn.addEventListener('click', function () {
            loginAlertBox.innerHTML = '<div class="alert alert-info small py-2 px-3 mb-3" role="alert"><i class="bi bi-info-circle me-1"></i> Password recovery is not yet self-service. Please contact the hotel administrator for a password reset.</div>';
        });
    }

    // Clear stale typed values kapag bumalik via browser Back button (bfcache)
    window.addEventListener('pageshow', function (event) {
        if (event.persisted) {
            const lf = document.getElementById('login-form-public');
            const rf = document.getElementById('register-form-public');
            if (lf) lf.reset();
            if (rf) rf.reset();
        }
    });
});
</script>