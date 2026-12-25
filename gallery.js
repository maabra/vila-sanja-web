/* One keyboard-accessible gallery for all accommodation pages. */
(() => {
    const gallery = document.querySelector('[data-gallery-folder]');
    if (!gallery) return;
    const count = Number(gallery.dataset.galleryCount);
    const base = gallery.dataset.galleryFolder;
    const main = document.getElementById('mainGalleryImage');
    const mainWrap = gallery.querySelector('.gallery-main');
    const box = document.getElementById('lightbox');
    const enlarged = document.getElementById('lbImg');
    const thumbnails = gallery.querySelector('.gallery-thumbnails');
    const buttons = [];
    const lbButtons = [];
    let current = 0;
    let returnFocus = null;

    // Subtle photo counter and fullscreen expand cue on main gallery
    const counter = document.createElement('span');
    counter.className = 'gallery-counter';
    counter.setAttribute('aria-live', 'polite');
    const expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = 'gallery-expand';
    expandBtn.innerHTML = '<i class="fa-solid fa-expand" aria-hidden="true"></i>';
    if (mainWrap) {
        mainWrap.appendChild(expandBtn);
        mainWrap.appendChild(counter);
    }

    // Lightbox counter (top-left) and quick-jump thumbnail strip (bottom)
    const lbCounter = document.createElement('span');
    lbCounter.className = 'gallery-counter lb-counter';
    lbCounter.setAttribute('aria-live', 'polite');
    const lbThumbs = document.createElement('div');
    lbThumbs.className = 'lb-thumbs';
    lbThumbs.setAttribute('role', 'group');
    // Prevent horizontal thumbnail scrolling from triggering lightbox swipe
    lbThumbs.addEventListener('touchstart', event => event.stopPropagation(), { passive: true });
    lbThumbs.addEventListener('touchend', event => event.stopPropagation(), { passive: true });
    if (box) {
        box.appendChild(lbCounter);
        box.appendChild(lbThumbs);
    }

    const source = index => `${base}/${index + 1}.webp`;
    const words = () => LANG_DATA[document.documentElement.lang] || LANG_DATA.en;
    const nearbyImages = new Map();

    function syncStripFade(strip) {
        if (!strip) return;
        const maxScroll = strip.scrollWidth - strip.clientWidth;
        strip.classList.toggle('has-fade-left', strip.scrollLeft > 6);
        strip.classList.toggle('has-fade-right', maxScroll > 6 && strip.scrollLeft < maxScroll - 6);
    }

    function swapImage(img, nextSrc) {
        if (!img || img.getAttribute('src') === nextSrc) return;
        img.classList.add('is-swapping');
        const reveal = () => {
            requestAnimationFrame(() => img.classList.remove('is-swapping'));
        };
        img.addEventListener('load', reveal, { once: true });
        img.addEventListener('error', reveal, { once: true });
        img.src = nextSrc;
        if (img.complete && img.naturalWidth) reveal();
    }

    function preloadNeighbours() {
        const neighbours = [(current + 1) % count, (current - 1 + count) % count];
        for (const index of neighbours) {
            if (nearbyImages.has(index)) continue;
            const image = new Image();
            image.decoding = 'async';
            image.fetchPriority = 'low';
            image.src = source(index);
            nearbyImages.set(index, image);
        }
        for (const index of nearbyImages.keys()) {
            if (index !== current && !neighbours.includes(index)) nearbyImages.delete(index);
        }
    }

    function update() {
        const text = words();
        const label = `${text[gallery.dataset.stayTitle]} · ${text['gallery.photo']} ${current + 1} / ${count}`;
        const countText = `${current + 1} / ${count}`;
        counter.textContent = countText;
        lbCounter.textContent = countText;
        main.alt = label;
        main.setAttribute('aria-label', text['gallery.open'] + ': ' + label);
        expandBtn.setAttribute('aria-label', text['gallery.open']);
        gallery.querySelector('.gallery-arrow.left').setAttribute('aria-label', text['gallery.previous']);
        gallery.querySelector('.gallery-arrow.right').setAttribute('aria-label', text['gallery.next']);
        document.getElementById('lbPrev').setAttribute('aria-label', text['gallery.previous']);
        document.getElementById('lbNext').setAttribute('aria-label', text['gallery.next']);
        document.getElementById('lbClose').setAttribute('aria-label', text['gallery.close']);
        box.setAttribute('aria-label', text['gallery.label']);
        lbThumbs.setAttribute('aria-label', text['gallery.label']);
        enlarged.alt = label;
        buttons.forEach((button, index) => {
            button.setAttribute('aria-label', `${text['gallery.photo']} ${index + 1} / ${count}`);
            button.setAttribute('aria-pressed', String(index === current));
            button.querySelector('img').classList.toggle('selected', index === current);
        });
        lbButtons.forEach((button, index) => {
            button.setAttribute('aria-label', `${text['gallery.photo']} ${index + 1} / ${count}`);
            button.setAttribute('aria-pressed', String(index === current));
            button.querySelector('img').classList.toggle('selected', index === current);
        });
    }

    function show(index, userTriggered) {
        const nextIndex = (index + count) % count;
        const changed = nextIndex !== current;
        current = nextIndex;
        const nextSrc = source(current);
        if (changed) {
            swapImage(main, nextSrc);
        } else {
            main.src = nextSrc;
        }
        if (box.classList.contains('open')) {
            if (changed) swapImage(enlarged, nextSrc);
            else enlarged.src = nextSrc;
        }
        update();
        if (userTriggered && thumbnails.scrollWidth > thumbnails.clientWidth + 4 && buttons[current] && typeof buttons[current].scrollIntoView === 'function') {
            buttons[current].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
        if (box.classList.contains('open') && lbButtons[current] && typeof lbButtons[current].scrollIntoView === 'function') {
            lbButtons[current].scrollIntoView({ behavior: userTriggered ? 'smooth' : 'auto', block: 'nearest', inline: 'center' });
        }
        preloadNeighbours();
    }

    function makeThumbButton(index, cls, thumbCls) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = cls;
        const image = document.createElement('img');
        image.className = thumbCls;
        image.src = `${base}/${index + 1}-160.webp`;
        image.alt = '';
        image.width = 160;
        image.height = 120;
        image.loading = 'lazy';
        image.decoding = 'async';
        button.appendChild(image);
        button.addEventListener('click', () => show(index, true));
        return button;
    }

    for (let index = 0; index < count; index++) {
        const btn = makeThumbButton(index, 'gallery-thumb-button', 'gallery-thumb');
        thumbnails.appendChild(btn);
        buttons.push(btn);

        const lbBtn = makeThumbButton(index, 'lb-thumb-button', 'lb-thumb');
        lbThumbs.appendChild(lbBtn);
        lbButtons.push(lbBtn);
    }

    thumbnails.addEventListener('scroll', () => syncStripFade(thumbnails), { passive: true });
    lbThumbs.addEventListener('scroll', () => syncStripFade(lbThumbs), { passive: true });
    window.addEventListener('resize', () => {
        syncStripFade(thumbnails);
        if (box.classList.contains('open')) syncStripFade(lbThumbs);
    });

    window.openLightbox = function (index) {
        returnFocus = document.activeElement;
        show(index, false);
        enlarged.src = source(current);
        box.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (lbButtons[current] && typeof lbButtons[current].scrollIntoView === 'function') {
            lbButtons[current].scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'center' });
        }
        requestAnimationFrame(() => syncStripFade(lbThumbs));
        document.getElementById('lbClose').focus();
    };

    function close() {
        box.classList.remove('open');
        document.body.style.overflow = '';
        if (returnFocus && typeof returnFocus.focus === 'function') returnFocus.focus();
    }

    main.tabIndex = 0;
    main.setAttribute('role', 'button');
    main.setAttribute('aria-haspopup', 'dialog');
    main.addEventListener('click', () => openLightbox(current));
    expandBtn.addEventListener('click', () => openLightbox(current));
    main.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault(); openLightbox(current);
        }
    });
    gallery.addEventListener('keydown', event => {
        if (box.classList.contains('open')) return;
        if (event.key === 'ArrowRight') {
            event.preventDefault(); show(current + 1, true);
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault(); show(current - 1, true);
        }
    });
    gallery.querySelector('.gallery-arrow.left').addEventListener('click', () => show(current - 1, true));
    gallery.querySelector('.gallery-arrow.right').addEventListener('click', () => show(current + 1, true));
    document.getElementById('lbPrev').addEventListener('click', () => show(current - 1, true));
    document.getElementById('lbNext').addEventListener('click', () => show(current + 1, true));
    document.getElementById('lbClose').addEventListener('click', close);
    box.addEventListener('click', event => { if (event.target === box || event.target.classList.contains('lb-wrap')) close(); });
    document.addEventListener('keydown', event => {
        if (!box.classList.contains('open')) return;
        if (event.key === 'Escape') close();
        if (event.key === 'ArrowRight') show(current + 1, true);
        if (event.key === 'ArrowLeft') show(current - 1, true);
        if (event.key === 'Tab') {
            const controls = Array.from(box.querySelectorAll('button'));
            const first = controls[0], last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
    });
    document.addEventListener('site:language', update);
    update();
    requestAnimationFrame(() => syncStripFade(thumbnails));
    preloadNeighbours();
})();
