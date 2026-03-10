/* ════════════════════════════════════════════════════
   ADHIVAKTA NETWORK — Script
   ════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Sticky Navbar ──────────────────────────────────
    const navbar = document.getElementById('navbar');

    const handleScroll = () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ── Mobile Menu Toggle ─────────────────────────────
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ── Smooth Scroll for anchor links ─────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ── Scroll Reveal (IntersectionObserver) ───────────
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ── Stat Counter Animation ─────────────────────────
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const animateCounters = () => {
        if (statsAnimated) return;
        statsAnimated = true;

        statNumbers.forEach(num => {
            const target = parseInt(num.getAttribute('data-target'));
            const duration = 2000;
            const start = performance.now();

            const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

            const update = (now) => {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = easeOutQuart(progress);
                const current = Math.floor(eased * target);

                num.textContent = current.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    num.textContent = target.toLocaleString();
                }
            };

            requestAnimationFrame(update);
        });
    };

    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }

    // ── Contact Form (mailto integration) ──────────────
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('formName').value.trim();
        const email = document.getElementById('formEmail').value.trim();
        const phone = document.getElementById('formPhone').value.trim();
        const subject = document.getElementById('formSubject').value;
        const message = document.getElementById('formMessage').value.trim();

        const subjectLine = `Legal Inquiry — ${subject.charAt(0).toUpperCase() + subject.slice(1)} | ${name}`;
        const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0ALegal Area: ${subject}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(message)}`;

        const mailtoLink = `mailto:adhivaktanetwork@gmail.com?subject=${encodeURIComponent(subjectLine)}&body=${body}`;
        window.location.href = mailtoLink;
    });

    // ── Active nav link on scroll ──────────────────────
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');

    const highlightNav = () => {
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navAnchors.forEach(a => a.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

    // ── Disclaimer Modal ───────────────────────────────
    const disclaimerOverlay = document.getElementById('disclaimerOverlay');
    const acceptDisclaimerBtn = document.getElementById('acceptDisclaimer');

    if (disclaimerOverlay && acceptDisclaimerBtn) {
        const hasAccepted = localStorage.getItem('disclaimerAccepted');
        
        if (!hasAccepted) {
            // Slight delay to allow CSS transitions to work on load
            setTimeout(() => {
                disclaimerOverlay.classList.add('show');
                document.body.style.overflow = 'hidden';
            }, 100);
        }

        acceptDisclaimerBtn.addEventListener('click', () => {
            localStorage.setItem('disclaimerAccepted', 'true');
            disclaimerOverlay.classList.remove('show');
            document.body.style.overflow = '';
        });
    }
});
