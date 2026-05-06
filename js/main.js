/* ============================================================
   LunovaDigital — Main Shared Logic
   - Loads header/footer partials
   - Renders the megamenu from window.ALL_SERVICES
   - Wires up mega menu open/close (hover + tap + outside-click)
   - Custom cursor, navbar scroll state, smooth page transitions
   ============================================================ */

(function () {
    'use strict';

    /* ---------- 1. PARTIALS LOADER ---------- */
    async function loadPartial(targetId, url) {
        const slot = document.getElementById(targetId);
        if (!slot) return;
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error('Failed to load ' + url);
            slot.outerHTML = await res.text();
        } catch (e) {
            console.warn('[partial]', e.message, '— using inline fallback if present');
        }
    }

    async function bootPartials() {
        await Promise.all([
            loadPartial('site-header', 'partials/header.html'),
            loadPartial('site-footer', 'partials/footer.html')
        ]);
    }

    /* ---------- 2. MEGA MENU ---------- */
    function renderMegaMenu(activeSlug) {
        const grid = document.getElementById('mega-grid');
        if (!grid || !window.ALL_SERVICES) return;

        grid.innerHTML = window.ALL_SERVICES.map(s => `
            <a href="service.html?s=${s.slug}" class="mega-item ${s.slug === activeSlug ? 'active' : ''}" data-page-link data-svc="${s.slug}">
                <div class="mi-icon" style="background:${s.bg}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${s.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s.icon}</svg>
                </div>
                <div class="mi-text">
                    <div class="mi-name">${s.name}<span class="mi-arrow">→</span></div>
                    <div class="mi-desc">${s.desc}</div>
                </div>
            </a>`).join('');

        // Mobile services list
        const mob = document.getElementById('mobile-services');
        if (mob) {
            mob.innerHTML = window.ALL_SERVICES.map(s =>
                `<a href="service.html?s=${s.slug}" data-page-link>${s.name}</a>`
            ).join('');
        }
    }

    function wireMegaMenu() {
        const wrapper = document.getElementById('megaWrapper');
        const trigger = document.getElementById('megaTrigger');
        const drop = document.getElementById('megaDrop');
        if (!wrapper || !trigger || !drop) return;

        let openTimer = null;
        let closeTimer = null;
        const isTouch = window.matchMedia('(hover: none)').matches;

        function open() {
            clearTimeout(closeTimer);
            wrapper.classList.add('open');
            trigger.classList.add('open');
        }
        function close() {
            wrapper.classList.remove('open');
            trigger.classList.remove('open');
        }
        function delayedClose() {
            clearTimeout(closeTimer);
            closeTimer = setTimeout(close, 180);
        }

        if (!isTouch) {
            // Desktop: hover with grace period
            wrapper.addEventListener('mouseenter', () => {
                clearTimeout(closeTimer);
                openTimer = setTimeout(open, 60);
            });
            wrapper.addEventListener('mouseleave', () => {
                clearTimeout(openTimer);
                delayedClose();
            });
            // Keep open while inside drop
            drop.addEventListener('mouseenter', () => clearTimeout(closeTimer));
            drop.addEventListener('mouseleave', delayedClose);
        }

        // Click/tap toggle (mobile + accessibility)
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            wrapper.classList.contains('open') ? close() : open();
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!wrapper.contains(e.target)) close();
        });

        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') close();
        });

        // Close after clicking a service link (so transition feels fluid)
        drop.addEventListener('click', (e) => {
            const link = e.target.closest('a[data-svc]');
            if (link) close();
        });
    }

    /* ---------- 3. NAVBAR SCROLL STATE ---------- */
    function wireNavbarScroll() {
        const nav = document.getElementById('navbar');
        if (!nav) return;
        const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* ---------- 4. MOBILE BURGER ---------- */
    function wireBurger() {
        const burger = document.getElementById('navBurger');
        const nav = document.getElementById('navbar');
        if (!burger || !nav) return;
        burger.addEventListener('click', () => {
            burger.classList.toggle('open');
            nav.classList.toggle('menu-open');
        });
        // close when a mobile link is clicked
        nav.querySelectorAll('.mobile-panel a').forEach(a => {
            a.addEventListener('click', () => {
                burger.classList.remove('open');
                nav.classList.remove('menu-open');
            });
        });
    }

    /* ---------- 5. CUSTOM CURSOR ---------- */
    function wireCursor() {
        if (window.matchMedia('(hover: none)').matches) return;
        const cursor = document.querySelector('.cursor');
        const ring = document.querySelector('.cursor-ring');
        if (!cursor || !ring) return;
        document.body.classList.add('has-cursor');

        let mx = 0, my = 0, rx = 0, ry = 0;
        document.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            cursor.style.left = mx + 'px';
            cursor.style.top = my + 'px';
        });

        function loop() {
            rx += (mx - rx) * 0.12;
            ry += (my - ry) * 0.12;
            ring.style.left = rx + 'px';
            ring.style.top = ry + 'px';
            requestAnimationFrame(loop);
        }
        loop();

        const grow = () => {
            cursor.style.width = '20px'; cursor.style.height = '20px';
            ring.style.width = '56px'; ring.style.height = '56px';
            ring.style.borderColor = 'rgba(124,58,237,0.4)';
        };
        const shrink = () => {
            cursor.style.width = '10px'; cursor.style.height = '10px';
            ring.style.width = '38px'; ring.style.height = '38px';
            ring.style.borderColor = 'rgba(124,58,237,0.5)';
        };
        document.addEventListener('mouseover', e => {
            if (e.target.closest('a, button, .faq-q, .what-card, .case-card, .tech-item, .feat-card, .mega-item, .price-card')) grow();
        });
        document.addEventListener('mouseout', e => {
            if (e.target.closest('a, button, .faq-q, .what-card, .case-card, .tech-item, .feat-card, .mega-item, .price-card')) shrink();
        });
    }

    /* ---------- 6. PAGE TRANSITION ---------- */
    function wirePageTransition() {
        // Fade-in on load
        document.body.style.opacity = '0';
        requestAnimationFrame(() => {
            document.body.style.transition = 'opacity .45s ease';
            document.body.style.opacity = '1';
        });

        // Fade-out on internal nav
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[data-page-link]');
            if (!link) return;
            const href = link.getAttribute('href');
            if (!href || href.startsWith('#') || link.target === '_blank') return;
            e.preventDefault();
            document.body.style.opacity = '0';
            setTimeout(() => { window.location.href = href; }, 320);
        });
    }

    /* ---------- 7. ACTIVE NAV STATE ---------- */
    function setActiveNav() {
        const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
        document.querySelectorAll('.nav-links a, .nav-links .mega-trigger').forEach(el => {
            const ds = el.dataset.nav;
            if (path.includes('service') && ds === 'services') el.classList.add('active');
        });
    }

    /* ---------- BOOT ---------- */
    document.addEventListener('DOMContentLoaded', async () => {
        await bootPartials();

        // Determine active service slug for highlighting in mega menu
        const params = new URLSearchParams(window.location.search);
        const activeSlug = params.get('s') || null;

        renderMegaMenu(activeSlug);
        wireMegaMenu();
        wireNavbarScroll();
        wireBurger();
        wireCursor();
        wirePageTransition();
        setActiveNav();

        // Notify pages that header/footer are ready
        document.dispatchEvent(new CustomEvent('lunova:ready', { detail: { activeSlug } }));
    });
})();
