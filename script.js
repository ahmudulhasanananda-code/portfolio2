/* ========================================
   V2 — Anime Cyberpunk Portfolio Script
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    initRain();
    initCustomCursor();
    initSakura();
    initNavbar();
    initMobileNav();
    initScrollReveal();
    initStatsCounter();
    initContactForm();
    initSmoothScroll();
    initTyping();
});

/* ========================================
   Rain Canvas Effect
   ======================================== */
function initRain() {
    const canvas = document.getElementById('rainCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const drops = [];
    const dropCount = 150;

    for (let i = 0; i < dropCount; i++) {
        drops.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            length: 10 + Math.random() * 20,
            speed: 4 + Math.random() * 8,
            opacity: 0.1 + Math.random() * 0.2,
            thickness: 0.5 + Math.random() * 1
        });
    }

    function drawRain() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        drops.forEach(drop => {
            ctx.beginPath();
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x + 0.5, drop.y + drop.length);
            ctx.strokeStyle = `rgba(0, 212, 255, ${drop.opacity})`;
            ctx.lineWidth = drop.thickness;
            ctx.stroke();

            drop.y += drop.speed;
            if (drop.y > canvas.height) {
                drop.y = -drop.length;
                drop.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(drawRain);
    }
    drawRain();
}

/* ========================================
   Custom Cursor
   ======================================== */
function initCustomCursor() {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring || window.innerWidth < 769) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    function animateRing() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover effect on interactive elements
    const hoverEls = document.querySelectorAll('a, button, .btn, .svc-card, .proj-card, .skill-pills span');
    hoverEls.forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
}

/* ========================================
   Sakura Petals
   ======================================== */
function initSakura() {
    const container = document.getElementById('sakuraContainer');
    if (!container) return;

    const petalCount = 20;
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('sakura');
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (8 + Math.random() * 12) + 's';
        petal.style.animationDelay = (Math.random() * 15) + 's';
        petal.style.width = (8 + Math.random() * 10) + 'px';
        petal.style.height = petal.style.width;

        // Random colors: pink, cyan, purple
        const colors = [
            'rgba(244, 114, 182, 0.5)',
            'rgba(0, 212, 255, 0.3)',
            'rgba(124, 58, 237, 0.3)'
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        petal.style.background = `radial-gradient(circle, ${color}, transparent 70%)`;

        container.appendChild(petal);
    }
}

/* ========================================
   Navbar
   ======================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    // Active link
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 200) current = s.id;
        });
        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === '#' + current) link.style.color = 'var(--neon-cyan)';
        });
    }, { passive: true });
}

/* ========================================
   Mobile Nav
   ======================================== */
function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('active');
        document.body.style.overflow = links.classList.contains('active') ? 'hidden' : '';
    });

    links.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ========================================
   Scroll Reveal
   ======================================== */
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));

    // Also reveal section labels and headings
    document.querySelectorAll('.section-label, .section-heading, .section-subtitle').forEach(el => {
        el.classList.add('reveal-up');
        observer.observe(el);
    });
}

/* ========================================
   Stats Counter
   ======================================== */
function initStatsCounter() {
    const stats = document.querySelectorAll('.hero-stat-num[data-target]');
    if (!stats.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNum(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(s => observer.observe(s));
}

function animateNum(el) {
    const target = parseInt(el.dataset.target);
    const dur = 2000;
    const start = performance.now();

    function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target;
    }
    requestAnimationFrame(tick);
}

/* ========================================
   Contact Form
   ======================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const parent = form.parentElement;
        form.style.display = 'none';

        const success = document.createElement('div');
        success.className = 'form-success';
        success.innerHTML = `
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <h3>MESSAGE SENT!</h3>
            <p>Thanks for reaching out. I'll get back to you within 24 hours.</p>
        `;
        parent.insertBefore(success, form);

        setTimeout(() => {
            success.remove();
            form.style.display = '';
            form.reset();
        }, 4000);
    });
}

/* ========================================
   Smooth Scroll
   ======================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

/* ========================================
   Typing Effect
   ======================================== */
function initTyping() {
    const el = document.getElementById('heroPreTitle');
    if (!el) return;

    const text = el.textContent;
    el.textContent = '';
    el.style.borderRight = '2px solid var(--neon-cyan)';

    let i = 0;
    function type() {
        if (i < text.length) {
            el.textContent += text.charAt(i);
            i++;
            setTimeout(type, 60);
        } else {
            setTimeout(() => { el.style.borderRight = 'none'; }, 1500);
        }
    }
    setTimeout(type, 800);
}
