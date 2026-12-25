/* =========================================================
   E & C HOTEL — SPLIT LUXURY HERO SLIDESHOW & PARALLAX
   ========================================================= */
window.initECHero = function initECHero(carouselSlides, fallbackImg, escapeHtmlFn) {
    const slidesWrap = document.getElementById('ecSplitSlides');
    const dotsWrap = document.getElementById('ecSplitDots');
    const controlsWrap = document.getElementById('ecSplitControls');
    const progressFill = document.getElementById('ecSplitProgress');
    const mediaFrame = document.getElementById('ecSplitMediaFrame');

    if (!slidesWrap) return;

    const esc = typeof escapeHtmlFn === 'function'
        ? escapeHtmlFn
        : (str) => String(str || '').replace(/[&<>"']/g, (m) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[m]));

    const fallback = fallbackImg || 'images/carousel/1.jpg';
    const slides = Array.isArray(carouselSlides) && carouselSlides.length
        ? carouselSlides
        : [{ src: 'images/carousel/1.jpg', alt: 'E & C Hotel', fallback }];

    slidesWrap.innerHTML = slides.map((slide, idx) => `
        <div class="ec-split-slide ${idx === 0 ? 'active' : ''}">
            <img src="${esc(slide.src)}"
                 class="ec-split-img"
                 alt="${esc(slide.alt || 'E & C Hotel')}"
                 ${idx === 0 ? 'fetchpriority="high"' : 'loading="eager"'}
                 onerror="this.onerror=null;this.src='${esc(slide.fallback || fallback)}';">
        </div>
    `).join('');

    const slideEls = Array.from(slidesWrap.querySelectorAll('.ec-split-slide'));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SLIDE_DURATION = 5500;

    let currentSlide = 0;
    let slideTimer = null;
    let dotButtons = [];

    function startProgressBar() {
        if (!progressFill) return;
        progressFill.style.transition = 'none';
        progressFill.style.width = '0%';
        void progressFill.offsetWidth;

        if (prefersReduced) {
            progressFill.style.width = '100%';
            return;
        }

        requestAnimationFrame(() => {
            progressFill.style.transition = `width ${SLIDE_DURATION}ms linear`;
            progressFill.style.width = '100%';
        });
    }

    function stopAutoPlay() {
        if (slideTimer) {
            clearInterval(slideTimer);
            slideTimer = null;
        }
    }

    function startAutoPlay() {
        if (slideEls.length <= 1 || prefersReduced) return;
        stopAutoPlay();
        slideTimer = setInterval(() => goToSlide(currentSlide + 1, false), SLIDE_DURATION);
    }

    function goToSlide(index, resetAuto = true) {
        if (!slideEls.length) return;
        currentSlide = (index + slideEls.length) % slideEls.length;

        slideEls.forEach((el, i) => {
            el.classList.toggle('active', i === currentSlide);
        });

        dotButtons.forEach((btn, i) => {
            const active = i === currentSlide;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        startProgressBar();
        if (resetAuto) startAutoPlay();
    }

    if (slideEls.length <= 1) {
        if (controlsWrap) controlsWrap.style.display = 'none';
    } else if (dotsWrap) {
        dotsWrap.innerHTML = slides.map((_, idx) => `
            <button type="button"
                    class="ec-split-dot ${idx === 0 ? 'is-active' : ''}"
                    role="tab"
                    aria-label="Slide ${idx + 1} of ${slides.length}"
                    aria-selected="${idx === 0 ? 'true' : 'false'}"></button>
        `).join('');

        dotButtons = Array.from(dotsWrap.querySelectorAll('.ec-split-dot'));
        dotButtons.forEach((btn, idx) => {
            btn.addEventListener('click', () => goToSlide(idx, true));
        });

        goToSlide(0, true);
    }

    // Subtle contained scroll parallax sa loob lang ng rounded frame
    if (mediaFrame && !prefersReduced) {
        let ticking = false;
        const updateParallax = () => {
            const rect = mediaFrame.getBoundingClientRect();
            const vh = window.innerHeight || 800;
            if (rect.bottom > 0 && rect.top < vh) {
                const progress = (vh - rect.top) / (vh + rect.height);
                const offset = (progress - 0.5) * 32; // -16px to +16px lang para malinis
                slidesWrap.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
            }
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }, { passive: true });
    }
};