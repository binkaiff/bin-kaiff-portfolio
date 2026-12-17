(() => {
    'use strict';

    const root = document.documentElement;

    const motion = matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const navType =
        performance.getEntriesByType('navigation')[0]?.type;

    // Do not show intro on refresh or back navigation
    if (
        motion.matches ||
        navType === 'back_forward' ||
        navType === 'reload' ||
        location.hash
    ) return;

    // Show once per browser session
    try {
        if (
            sessionStorage.getItem('bk-brand-intro-seen') === 'yes'
        ) return;

        sessionStorage.setItem(
            'bk-brand-intro-seen',
            'yes'
        );
    } catch (_) {}

    const TOTAL_MS = 2200;
    const EXIT_MS = 400;
    root.style.setProperty('--bk-exit', EXIT_MS + 'ms');

    let done = false;
    let timers = [];
    let locked = [];

    root.classList.add('bk-intro-active');

    function later(fn, ms) {
        timers.push(setTimeout(fn, ms));
    }

    function finish() {
        if (done) return;

        done = true;

        timers.forEach(clearTimeout);

        root.classList.remove(
            'bk-intro-active',
            'bk-intro-running',
            'bk-intro-exit'
        );

        locked.forEach(([el, previous]) => {
            el.inert = previous;
        });

        document.dispatchEvent(
            new Event('bk:intro-finished')
        );
    }

    // Safety fallback
    later(finish, 7000);

    function start() {
        if (done) return;

        const intro = document.getElementById('bk-intro');

        if (!intro || motion.matches) {
            finish();
            return;
        }

        locked = [
            ...document.querySelectorAll(
                'body > header, body > main, body > footer, body > .skip'
            )
        ].map(el => [el, el.inert]);

        locked.forEach(([el]) => {
            el.inert = true;
        });

        root.classList.add('bk-intro-running');

        later(() => {
            root.classList.add(
                'bk-intro-exit',
                'bk-home-reveal'
            );

        }, TOTAL_MS - EXIT_MS);
        later(finish, TOTAL_MS);
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            start,
            { once: true }
        );
    } else {
        start();
    }

    addEventListener(
        'pagehide',
        finish,
        { once: true }
    );

    motion.addEventListener?.('change', event => {
        if (event.matches) finish();
    });

})();