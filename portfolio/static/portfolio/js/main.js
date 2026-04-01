/* ═══════════════════════════════════════════
   JASMIN PABLEO PORTFOLIO — MAIN JS
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    /* ─── NAVBAR SCROLL ─── */
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        updateActiveLink();
        toggleBackToTop();
    });

    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }

    /* ─── HAMBURGER MENU ─── */
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        navLinksContainer.classList.toggle('open');
        hamburger.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('open');
            hamburger.classList.remove('active');
        });
    });

    /* ─── BACK TO TOP ─── */
    const backToTop = document.getElementById('backToTop');

    function toggleBackToTop() {
        backToTop.classList.toggle('visible', window.scrollY > 400);
    }

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ─── AOS-LIKE SCROLL REVEAL ─── */
    const aosElements = document.querySelectorAll('[data-aos]');

    function checkAOS() {
        aosElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const delay = parseInt(el.dataset.aosDelay || 0);
            if (rect.top < window.innerHeight - 80) {
                setTimeout(() => el.classList.add('aos-animate'), delay);
            }
        });
    }

    window.addEventListener('scroll', checkAOS);
    checkAOS();

    /* ─── SKILL BAR ANIMATION ─── */
    const skillBars = document.querySelectorAll('.skill-bar');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const fill = bar.querySelector('.skill-fill');
                const width = bar.dataset.width;
                setTimeout(() => {
                    fill.style.width = width + '%';
                }, 200);
                skillObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => skillObserver.observe(bar));

    /* ─── COUNTER ANIMATION ─── */
    const counters = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                const duration = 1800;
                const step = target / (duration / 16);
                let current = 0;

                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target;
                        clearInterval(timer);
                    } else {
                        el.textContent = Math.floor(current);
                    }
                }, 16);

                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    /* ─── CONTACT FORM AJAX ─── */
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearErrors();

            const submitBtn = document.getElementById('submitBtn');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoading = submitBtn.querySelector('.btn-loading');
            const formAlert = document.getElementById('formAlert');

            // Loading state
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline-flex';
            submitBtn.disabled = true;
            formAlert.style.display = 'none';

            const formData = new FormData(contactForm);
            const csrfToken = contactForm.querySelector('[name=csrfmiddlewaretoken]').value;

            try {
                const response = await fetch('/contact/submit/', {
                    method: 'POST',
                    body: formData,
                    headers: { 'X-CSRFToken': csrfToken }
                });

                const data = await response.json();

                if (data.success) {
                    formAlert.className = 'form-alert success';
                    formAlert.textContent = data.message;
                    formAlert.style.display = 'block';
                    contactForm.reset();
                    // Confetti-like animation
                    showSuccessEffect();
                } else {
                    formAlert.className = 'form-alert error';
                    formAlert.textContent = data.message;
                    formAlert.style.display = 'block';
                    if (data.errors) {
                        Object.entries(data.errors).forEach(([field, msg]) => {
                            const errEl = document.getElementById(`err_${field}`);
                            if (errEl) errEl.textContent = msg;
                        });
                    }
                }
            } catch (err) {
                formAlert.className = 'form-alert error';
                formAlert.textContent = 'Something went wrong. Please try again!';
                formAlert.style.display = 'block';
            } finally {
                btnText.style.display = 'inline-flex';
                btnLoading.style.display = 'none';
                submitBtn.disabled = false;
            }
        });
    }

    function clearErrors() {
        document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
    }

    function showSuccessEffect() {
        // Pulse animation on success
        const formWrap = document.querySelector('.contact-form-wrap');
        formWrap.style.boxShadow = '0 0 0 3px rgba(74, 222, 128, 0.3)';
        setTimeout(() => {
            formWrap.style.boxShadow = '';
        }, 2000);
    }

    /* ─── SMOOTH SCROLL ─── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 70;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* ─── CERT IMAGE CLICK TO ENLARGE ─── */
    const certImg = document.querySelector('.cert-img');
    if (certImg) {
        certImg.style.cursor = 'zoom-in';
        certImg.addEventListener('click', () => {
            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position: fixed; inset: 0; z-index: 9999;
                background: rgba(0,0,0,0.9);
                display: flex; align-items: center; justify-content: center;
                cursor: zoom-out; padding: 20px;
                backdrop-filter: blur(10px);
            `;
            const bigImg = document.createElement('img');
            bigImg.src = certImg.src;
            bigImg.style.cssText = 'max-width: 90vw; max-height: 90vh; border-radius: 12px; box-shadow: 0 20px 60px rgba(0,0,0,0.8);';
            overlay.appendChild(bigImg);
            overlay.addEventListener('click', () => overlay.remove());
            document.body.appendChild(overlay);
        });
    }

    /* ─── NAVBAR ACTIVE ON LOAD ─── */
    updateActiveLink();

    /* ─── TYPING EFFECT (hero badge) ─── */
    const heroBadge = document.querySelector('.hero-badge');
    if (heroBadge) {
        heroBadge.style.animation = 'fadeInDown 0.8s ease forwards';
    }

    console.log('%c💖 Jasmin Pableo Portfolio', 'color: #ec4899; font-size: 16px; font-weight: bold;');
    console.log('%cBuilt with Django & ❤️', 'color: #a855f7; font-size: 12px;');
});
