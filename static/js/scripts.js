const MATH_PATTERN = /\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?:^|[^\\])\$[^$\s][^$\n]*?\$/;

function saveStorage(key, value) {
    try { localStorage.setItem(key, value); } catch {}
}

const currentLang = document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'zh';

const uiStrings = {
    zh: {
        earlierNews: '查看更早动态',
        cvTitle: 'CV 正在更新中',
        cvMsg: '我还在整理适合公开展示的版本，完成后会放到这里。',
        photoViewer: '照片查看器',
        closePhoto: '关闭照片',
        prevPhoto: '上一张照片',
        nextPhoto: '下一张照片',
        themeLight: '切换为浅色模式',
        themeDark: '切换为深色模式',
        watchDemo: '观看演示视频',
        viewPhotos: '查看比赛照片',
        copyBibtex: '复制 BibTeX',
        copiedBibtex: '已复制 ✓',
        copyFailed: '请手动复制',
        defaultGallery: '照片集'
    },
    en: {
        earlierNews: 'View earlier news',
        cvTitle: 'CV is being updated',
        cvMsg: 'A refreshed version will be available after the content is finalized.',
        photoViewer: 'Photo viewer',
        closePhoto: 'Close photo',
        prevPhoto: 'Previous photo',
        nextPhoto: 'Next photo',
        themeLight: 'Switch to light mode',
        themeDark: 'Switch to dark mode',
        watchDemo: 'Watch demo video',
        viewPhotos: 'View competition photos',
        copyBibtex: 'Copy BibTeX',
        copiedBibtex: 'Copied ✓',
        copyFailed: 'Copy manually',
        defaultGallery: 'Photo gallery'
    }
};

const t = uiStrings[currentLang];

function showCvToast() {
    const existing = document.querySelector('.cv-toast');
    if (existing) existing.remove();

    const tip = document.createElement('div');
    tip.className = 'cv-toast';
    tip.setAttribute('role', 'status');
    const heading = document.createElement('strong');
    heading.textContent = t.cvTitle;
    const detail = document.createElement('span');
    detail.textContent = t.cvMsg;
    tip.append(heading, detail);
    document.body.appendChild(tip);

    setTimeout(() => {
        tip.classList.add('is-hiding');
        setTimeout(() => tip.remove(), 220);
    }, 2600);
}

function closeHoverGalleries() {
    document.querySelectorAll('.hover-gallery').forEach(gallery => {
        gallery.dispatchEvent(new Event('galleryclose'));
    });
}

function groupEarlierNews() {
    const visibleCount = 4;
    const timeline = document.querySelector('#news-md > .timeline');
    if (!timeline || timeline.children.length <= visibleCount) return;

    const details = document.createElement('details');
    details.className = 'academic-details';
    const summary = document.createElement('summary');
    summary.textContent = t.earlierNews;
    const earlier = document.createElement('div');
    earlier.className = 'timeline';
    earlier.append(...Array.from(timeline.children).slice(visibleCount));
    details.append(summary, earlier);
    timeline.after(details);
}

// Multi-image accessible lightbox with keyboard, swipe, preload, and focus restoration.
const lightboxState = {
    overlay: null,
    items: [],
    index: 0,
    requestId: 0,
    touchStartX: null,
    touchStartY: null,
    returnFocus: null,
    fallbackFocus: null
};

function renderLightboxItem() {
    const { overlay, items, index } = lightboxState;
    if (!overlay || !items.length) return;
    const item = items[index];
    const img = overlay.querySelector('.lightbox-image');
    const counter = overlay.querySelector('.lightbox-counter');
    const prevBtn = overlay.querySelector('.lightbox-prev');
    const nextBtn = overlay.querySelector('.lightbox-next');
    const isMulti = items.length > 1;

    prevBtn.hidden = !isMulti;
    nextBtn.hidden = !isMulti;
    counter.hidden = !isMulti;
    if (isMulti) {
        counter.textContent = `${index + 1} / ${items.length}`;
    }

    const reqId = ++lightboxState.requestId;
    img.classList.add('is-loading');

    const loader = new Image();
    const finish = () => {
        if (reqId !== lightboxState.requestId || !overlay.open) return;
        img.src = item.src;
        img.alt = item.alt || '';
        img.classList.remove('is-loading');
    };
    loader.onload = finish;
    loader.onerror = finish;
    loader.src = item.src;
    if (loader.complete) finish();
}

function stepLightbox(delta) {
    const { items } = lightboxState;
    if (items.length <= 1) return;
    lightboxState.index = (lightboxState.index + delta + items.length) % items.length;
    renderLightboxItem();
}

function ensureLightbox() {
    if (lightboxState.overlay) return lightboxState.overlay;

    const overlay = document.createElement('dialog');
    overlay.className = 'lightbox-overlay';
    overlay.tabIndex = -1;
    overlay.setAttribute('aria-label', t.photoViewer);
    overlay.innerHTML =
        `<button type="button" class="lightbox-close" aria-label="${t.closePhoto}">&times;</button>` +
        `<button type="button" class="lightbox-nav lightbox-prev" aria-label="${t.prevPhoto}" hidden>&#8249;</button>` +
        `<img class="lightbox-image" alt="">` +
        `<button type="button" class="lightbox-nav lightbox-next" aria-label="${t.nextPhoto}" hidden>&#8250;</button>` +
        `<div class="lightbox-counter" aria-live="polite" hidden></div>`;

    overlay.querySelector('.lightbox-close').addEventListener('click', () => overlay.close());
    overlay.querySelector('.lightbox-prev').addEventListener('click', event => {
        event.stopPropagation();
        stepLightbox(-1);
    });
    overlay.querySelector('.lightbox-next').addEventListener('click', event => {
        event.stopPropagation();
        stepLightbox(1);
    });
    overlay.addEventListener('click', event => {
        if (event.target === overlay) overlay.close();
    });
    document.addEventListener('keydown', event => {
        if (!overlay.open || lightboxState.items.length <= 1) return;
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            stepLightbox(-1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            stepLightbox(1);
        } else if (event.key === 'Home') {
            event.preventDefault();
            lightboxState.index = 0;
            renderLightboxItem();
        } else if (event.key === 'End') {
            event.preventDefault();
            lightboxState.index = lightboxState.items.length - 1;
            renderLightboxItem();
        }
    });
    overlay.addEventListener('touchstart', event => {
        if (event.touches.length === 1) {
            lightboxState.touchStartX = event.touches[0].clientX;
            lightboxState.touchStartY = event.touches[0].clientY;
        } else {
            lightboxState.touchStartX = null;
            lightboxState.touchStartY = null;
        }
    }, { passive: true });
    overlay.addEventListener('touchcancel', () => {
        lightboxState.touchStartX = null;
        lightboxState.touchStartY = null;
    }, { passive: true });
    overlay.addEventListener('touchend', event => {
        if (lightboxState.touchStartX === null || event.changedTouches.length !== 1) return;
        const dx = event.changedTouches[0].clientX - lightboxState.touchStartX;
        const dy = event.changedTouches[0].clientY - lightboxState.touchStartY;
        lightboxState.touchStartX = null;
        lightboxState.touchStartY = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            stepLightbox(dx < 0 ? 1 : -1);
        }
    }, { passive: true });
    overlay.addEventListener('close', () => {
        lightboxState.requestId++;
        const img = overlay.querySelector('.lightbox-image');
        img.removeAttribute('src');
        img.alt = '';
        img.classList.remove('is-loading');
        document.body.style.overflow = overlay.dataset.previousOverflow || '';
        const target = lightboxState.returnFocus;
        const fallback = lightboxState.fallbackFocus;
        lightboxState.returnFocus = null;
        lightboxState.fallbackFocus = null;
        if (target && target.isConnected && target.getClientRects().length) {
            target.focus({ preventScroll: true });
        } else if (fallback && fallback.isConnected) {
            fallback.focus({ preventScroll: true });
        }
    });

    document.body.appendChild(overlay);
    lightboxState.overlay = overlay;
    return overlay;
}

function openLightbox(itemsOrSrc, altOrIndex = 0, opener = document.activeElement) {
    const overlay = ensureLightbox();
    let items;
    let startIndex = 0;

    if (Array.isArray(itemsOrSrc)) {
        items = itemsOrSrc;
        startIndex = Math.max(0, Math.min(Number(altOrIndex) || 0, items.length - 1));
    } else {
        items = [{ src: itemsOrSrc, alt: String(altOrIndex || '') }];
    }
    if (!items.length) return;

    lightboxState.items = items;
    lightboxState.index = startIndex;
    lightboxState.returnFocus = opener instanceof HTMLElement ? opener : null;
    lightboxState.fallbackFocus = opener instanceof HTMLElement
        ? opener.closest('.hover-gallery')?.querySelector('.hover-gallery-trigger') || null
        : null;

    if (!overlay.open) {
        overlay.dataset.previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        overlay.showModal();
    }
    renderLightboxItem();
}

function openResearchGallery(galleryBtn) {
    try {
        const srcs = JSON.parse(galleryBtn.dataset.researchGallery);
        const label = galleryBtn.dataset.galleryLabel || t.defaultGallery;
        const start = Number(galleryBtn.dataset.galleryStart) || 0;
        const items = srcs.map((src, idx) => ({
            src,
            alt: srcs.length > 1 ? `${label} ${idx + 1}` : label
        }));
        openLightbox(items, start, galleryBtn);
    } catch {}
}

function initHoverGalleries() {
    document.querySelectorAll('.hover-gallery').forEach(gallery => {
        if (gallery.dataset.bound) return;
        gallery.dataset.bound = '1';

        const trigger = gallery.querySelector('.hover-gallery-trigger');
        const images = JSON.parse(gallery.getAttribute('data-images'));
        const thumbs = gallery.hasAttribute('data-thumbs')
            ? JSON.parse(gallery.getAttribute('data-thumbs'))
            : images;
        const galleryLabel = gallery.dataset.galleryLabel || t.defaultGallery;
        const lightboxItems = images.map((src, idx) => ({
            src,
            alt: images.length > 1 ? `${galleryLabel} ${idx + 1}` : galleryLabel
        }));
        let popup = null;
        let hideTimeout = null;
        let pinned = false;

        function closePopup() {
            clearTimeout(hideTimeout);
            pinned = false;
            popup?.classList.remove('visible');
            trigger.setAttribute('aria-expanded', 'false');
        }

        function createPopup() {
            popup = document.createElement('span');
            popup.className = 'hover-gallery-popup';
            popup.id = 'photo-gallery-' + document.querySelectorAll('.hover-gallery-popup').length;
            popup.setAttribute('role', 'group');
            popup.setAttribute('aria-label', galleryLabel);
            trigger.setAttribute('aria-controls', popup.id);
            images.forEach((fullSrc, index) => {
                const thumbSrc = thumbs[index] || fullSrc;
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'gallery-photo';
                const label = lightboxItems[index].alt;
                button.setAttribute('aria-label', label);
                const img = document.createElement('img');
                img.src = thumbSrc;
                img.alt = label;
                img.width = 96;
                img.height = 96;
                img.loading = 'lazy';
                img.decoding = 'async';
                button.appendChild(img);
                button.addEventListener('click', () => openLightbox(lightboxItems, index, button));
                popup.appendChild(button);
            });
            popup.addEventListener('mouseenter', () => clearTimeout(hideTimeout));
            popup.addEventListener('mouseleave', hidePopup);
            gallery.appendChild(popup);
        }

        function showPopup() {
            clearTimeout(hideTimeout);
            if (!popup) createPopup();
            popup.classList.add('visible');
            trigger.setAttribute('aria-expanded', 'true');
            const rect = trigger.getBoundingClientRect();
            const width = popup.offsetWidth;
            const height = popup.offsetHeight;
            popup.style.left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)) + 'px';
            const top = rect.bottom + height + 12 <= window.innerHeight ? rect.bottom + 6 : rect.top - height - 6;
            popup.style.top = Math.max(12, top) + 'px';
        }

        function hidePopup() {
            if (pinned) return;
            clearTimeout(hideTimeout);
            hideTimeout = setTimeout(() => {
                const focused = document.activeElement;
                if (!focused || !gallery.contains(focused) || !focused.matches(':focus-visible')) closePopup();
            }, 300);
        }

        trigger.addEventListener('mouseenter', () => {
            if (window.matchMedia('(hover: hover)').matches) showPopup();
        });
        trigger.addEventListener('mouseleave', hidePopup);
        trigger.addEventListener('click', () => {
            if (pinned) {
                closePopup();
            } else {
                closeHoverGalleries();
                pinned = true;
                showPopup();
            }
        });
        gallery.addEventListener('focusin', showPopup);
        gallery.addEventListener('focusout', hidePopup);
        gallery.addEventListener('galleryclose', closePopup);
        gallery.addEventListener('galleryreposition', () => {
            if (!popup?.classList.contains('visible')) return;
            const rect = trigger.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) closePopup();
            else showPopup();
        });
    });
}

function getActiveTheme() {
    const savedTheme = document.documentElement.dataset.theme;
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function updateThemeButton() {
    const isDark = getActiveTheme() === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
        button.setAttribute('aria-label', isDark ? t.themeLight : t.themeDark);
        button.setAttribute('aria-pressed', String(isDark));
    });
}

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    saveStorage('theme', theme);
    updateThemeButton();
}

function initResearchVideos() {
    const dialog = document.getElementById('research-video-dialog');
    if (!dialog) return;
    const frame = document.getElementById('research-video-frame');
    let previousOverflow = '';
    dialog.querySelector('[data-video-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
        frame.replaceChildren();
        document.body.style.overflow = previousOverflow;
    });
    document.addEventListener('click', event => {
        const galleryBtn = event.target.closest('[data-research-gallery]');
        if (galleryBtn) {
            openResearchGallery(galleryBtn);
            return;
        }

        const trigger = event.target.closest('[data-research-video], [data-play-research-cover]');
        if (!trigger || dialog.open) return;
        let button = trigger;
        if (trigger.hasAttribute('data-play-research-cover')) {
            const entry = trigger.closest('.research-entry');
            const activeCover = entry?.querySelector('[data-research-cover]:not([hidden])');
            const activeGallery = activeCover?.querySelector('[data-research-gallery]');
            if (activeGallery) {
                openResearchGallery(activeGallery);
                return;
            }
            button = activeCover?.querySelector('[data-research-video]')
                || entry?.querySelector('[data-research-video]');
        }
        if (!button) return;
        const bvid = button.dataset.researchVideo;
        if (!/^BV[0-9A-Za-z]{10}$/.test(bvid)) return;
        const title = button.dataset.videoTitle;
        const iframe = document.createElement('iframe');
        iframe.src = `https://player.bilibili.com/player.html?isOutside=true&bvid=${bvid}&page=1&high_quality=1&danmaku=0&autoplay=0`;
        iframe.title = title;
        iframe.allow = 'encrypted-media; fullscreen';
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        document.getElementById('research-video-title').textContent = title;
        document.getElementById('research-video-source').href = `https://www.bilibili.com/video/${bvid}/`;
        frame.replaceChildren(iframe);
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialog.showModal();
    });
}

function initResearchCoverSwitches() {
    document.addEventListener('click', event => {
        const button = event.target.closest('[data-select-research-cover]');
        const gallery = button?.closest('[data-research-covers]');
        if (!gallery) return;

        const selected = button.dataset.selectResearchCover;
        let activeCover = null;
        gallery.querySelectorAll('[data-research-cover]').forEach(cover => {
            const isSelected = cover.dataset.researchCover === selected;
            cover.hidden = !isSelected;
            if (isSelected) activeCover = cover;
        });
        gallery.querySelectorAll('[data-select-research-cover]').forEach(option => {
            option.setAttribute('aria-pressed', String(option === button));
        });

        const cta = gallery.closest('.research-entry')?.querySelector('[data-play-research-cover]');
        if (cta && activeCover) {
            cta.textContent = activeCover.querySelector('[data-research-gallery]')
                ? t.viewPhotos
                : t.watchDemo;
        }
    });
}

function initBibtexCopy() {
    document.addEventListener('click', async event => {
        const btn = event.target.closest('[data-copy-bibtex]');
        if (!btn) return;
        const code = btn.closest('.paper-bibtex-box')?.querySelector('code');
        if (!code) return;
        const text = code.textContent.trim();
        let ok = false;
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
                ok = true;
            }
        } catch {}
        if (!ok) {
            try {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.readOnly = true;
                ta.style.position = 'fixed';
                ta.style.top = '0';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                ok = document.execCommand('copy');
                ta.remove();
                btn.focus({ preventScroll: true });
            } catch {}
        }
        btn.textContent = ok ? t.copiedBibtex : t.copyFailed;
        clearTimeout(btn._resetTimer);
        btn._resetTimer = setTimeout(() => {
            btn.textContent = t.copyBibtex;
        }, 1800);
    });
}

function initResponsiveNav() {
    const toggler = document.getElementById('navbar-toggler');
    const menu = document.getElementById('navbarResponsive');
    if (!toggler || !menu) return;

    const setOpen = (isOpen) => {
        menu.classList.toggle('is-open', isOpen);
        toggler.setAttribute('aria-expanded', String(isOpen));
    };

    toggler.addEventListener('click', event => {
        event.stopPropagation();
        setOpen(!menu.classList.contains('is-open'));
    });

    menu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', event => {
        if (menu.classList.contains('is-open') && !event.target.closest('#mainNav')) {
            setOpen(false);
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !document.querySelector('dialog[open]') && menu.classList.contains('is-open')) {
            setOpen(false);
            toggler.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 860 && menu.classList.contains('is-open')) setOpen(false);
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const mainNav = document.getElementById('mainNav');
    const sections = mainNav
        ? [...mainNav.querySelectorAll('.nav-link[href^="#"]')]
            .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
            .filter(item => item.section)
        : [];

    const refreshNavigation = () => {
        if (!mainNav || !sections.length) return;
        let active = sections[0];
        const cutoff = mainNav.offsetHeight + 96;
        sections.forEach(item => { if (item.section.getBoundingClientRect().top <= cutoff) active = item; });
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
            active = sections[sections.length - 1];
        }
        sections.forEach(item => {
            item.link.classList.toggle('active', item === active);
            if (item === active) item.link.setAttribute('aria-current', 'location');
            else item.link.removeAttribute('aria-current');
        });
        mainNav.classList.toggle('scrolled', window.scrollY > 32);
    };

    let scrollScheduled = false;
    window.addEventListener('scroll', () => {
        if (scrollScheduled) return;
        scrollScheduled = true;
        requestAnimationFrame(() => {
            refreshNavigation();
            document.querySelectorAll('.hover-gallery').forEach(gallery => {
                gallery.dispatchEvent(new Event('galleryreposition'));
            });
            scrollScheduled = false;
        });
    }, { passive: true });

    window.addEventListener('resize', () => {
        refreshNavigation();
        closeHoverGalleries();
    });

    // Explicit language switch: remember preference and preserve section hash.
    document.getElementById('lang-toggle')?.addEventListener('click', event => {
        const link = event.currentTarget;
        const targetLang = link.dataset.switchLang;
        if (targetLang === 'en' || targetLang === 'zh') saveStorage('lang', targetLang);
        if (window.location.hash && !link.hash && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
            event.preventDefault();
            window.location.href = link.getAttribute('href') + window.location.hash;
        }
    });

    document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
        setTheme(getActiveTheme() === 'dark' ? 'light' : 'dark');
    });

    document.addEventListener('click', event => {
        const photo = event.target.closest('[data-profile-photo]');
        if (photo && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
            event.preventDefault();
            openLightbox(photo.href, photo.querySelector('img')?.alt || '', photo);
            return;
        }
        const cvTrigger = event.target.closest('[data-cv-toast]');
        if (cvTrigger) {
            event.preventDefault();
            showCvToast();
            return;
        }
        if (!event.target.closest('.hover-gallery, .lightbox-overlay')) {
            closeHoverGalleries();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !document.querySelector('dialog[open]')) {
            const gallery = document.activeElement?.closest?.('.hover-gallery');
            gallery?.querySelector('.hover-gallery-trigger')?.focus();
            closeHoverGalleries();
        }
    });

    groupEarlierNews();
    initHoverGalleries();
    initResponsiveNav();
    initResearchVideos();
    initResearchCoverSwitches();
    initBibtexCopy();
    updateThemeButton();

    const yearEl = document.getElementById('copyright-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    document.querySelectorAll('.main-body').forEach(section => {
        if (MATH_PATTERN.test(section.textContent)) window.loadMathJax?.(section);
    });
    refreshNavigation();
});
