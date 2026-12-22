const i18n = {
    zh: {
        'page-title': '李中政 · Zhongzheng Li | 人形机器人',
        'nav-aria': '主导航',
        'menu-aria': '切换导航菜单',
        'nav-home': '关于',
        'nav-projects': '研究',
        'nav-news': '动态',
        'nav-pubs': '论文',
        'nav-awards': '经历',
        'nav-journal': '随笔',
        'projects-subtitle': '研究项目',
        'open-source-subtitle': '开源项目',
        'open-source-description': '面向 Unitree G1 人形机器人的 MuJoCo Sim2Sim 验证工具，可运行已有的 ONNX 感知运动策略，并支持接入深度感知编码器。',
        'news-subtitle': '近期动态',
        'publications-subtitle': '论文',
        'awards-subtitle': '教育与荣誉',
        'skip-content': '跳到正文',
        'affiliation': '硕士研究生 · 山东大学',
        'portrait-alt': '李中政在计算机与人工智能学院楼前',
        'visitor-map': '访客足迹',
        'video-source': '在 B 站打开 ↗'
    },
    en: {
        'page-title': 'Zhongzheng Li | Humanoid Robotics',
        'nav-aria': 'Main navigation',
        'menu-aria': 'Toggle navigation',
        'nav-home': 'About',
        'nav-projects': 'Research',
        'nav-news': 'News',
        'nav-pubs': 'Publications',
        'nav-awards': 'Background',
        'nav-journal': 'Journal',
        'projects-subtitle': 'Research',
        'open-source-subtitle': 'Selected Open Source',
        'open-source-description': 'A MuJoCo Sim2Sim tool for validating perceptive locomotion policies for the Unitree G1 humanoid. It runs existing ONNX policies and supports a depth perception encoder.',
        'news-subtitle': 'Recent news',
        'publications-subtitle': 'Publications',
        'awards-subtitle': 'Education & honors',
        'skip-content': 'Skip to content',
        'affiliation': "Master's student · Shandong University",
        'portrait-alt': 'Zhongzheng Li outside the College of Computing and AI',
        'visitor-map': 'Visitor map',
        'video-source': 'Open on Bilibili ↗'
    }
};

const MATH_PATTERN = /\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?:^|[^\\])\$[^$\s][^$\n]*?\$/;

function readStorage(key) {
    try { return localStorage.getItem(key); } catch { return null; }
}

function saveStorage(key, value) {
    try { localStorage.setItem(key, value); } catch {}
}

function detectInitialLang() {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'en' || param === 'zh') {
        saveStorage('lang', param);
        return param;
    }
    return readStorage('lang') === 'en' ? 'en' : 'zh';
}

let currentLang = detectInitialLang();

function applyI18n() {
    const strings = i18n[currentLang];
    document.title = strings['page-title'];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (strings[key]) el.textContent = strings[key];
    });
    ['projects-subtitle', 'news-subtitle', 'publications-subtitle', 'awards-subtitle'].forEach(id => {
        const el = document.getElementById(id);
        if (el && strings[id]) el.textContent = strings[id];
    });
    const nav = document.getElementById('mainNav');
    if (nav) nav.setAttribute('aria-label', strings['nav-aria']);
    const toggler = document.getElementById('navbar-toggler');
    if (toggler) toggler.setAttribute('aria-label', strings['menu-aria']);
    const portraitImg = document.querySelector('#avatar img');
    if (portraitImg) portraitImg.alt = strings['portrait-alt'];

    const langButton = document.getElementById('lang-toggle');
    if (langButton) {
        langButton.textContent = currentLang === 'zh' ? 'EN' : '中';
        langButton.setAttribute('aria-label', currentLang === 'zh' ? 'Switch to English' : '切换为中文');
    }
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    updateThemeButton();
}

function showCvToast() {
    const lang = currentLang;
    const title = lang === 'en' ? 'CV is being updated' : 'CV 正在更新中';
    const msg = lang === 'en'
        ? 'A refreshed version will be available after the content is finalized.'
        : '我还在整理适合公开展示的版本，完成后会放到这里。';
    const existing = document.querySelector('.cv-toast');
    if (existing) existing.remove();

    const tip = document.createElement('div');
    tip.className = 'cv-toast';
    tip.setAttribute('role', 'status');
    const heading = document.createElement('strong');
    heading.textContent = title;
    const detail = document.createElement('span');
    detail.textContent = msg;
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

function initHoverGalleries() {
    document.querySelectorAll('.hover-gallery').forEach(gallery => {
        if (gallery.dataset.bound) return;
        gallery.dataset.bound = '1';

        const trigger = gallery.querySelector('.hover-gallery-trigger');
        const images = JSON.parse(gallery.getAttribute('data-images'));
        const thumbs = gallery.hasAttribute('data-thumbs')
            ? JSON.parse(gallery.getAttribute('data-thumbs'))
            : images;
        const galleryLabel = gallery.dataset.galleryLabel || (currentLang === 'en' ? 'Graduation photos' : '毕业照片');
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
                const label = `${galleryLabel} ${index + 1}`;
                button.setAttribute('aria-label', label);
                const img = document.createElement('img');
                img.src = thumbSrc;
                img.alt = label;
                img.width = 96;
                img.height = 96;
                img.loading = 'lazy';
                img.decoding = 'async';
                button.appendChild(img);
                button.addEventListener('click', () => openLightbox(fullSrc, label));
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

function openLightbox(src, alt) {
    let overlay = document.querySelector('.lightbox-overlay');
    if (!overlay) {
        overlay = document.createElement('dialog');
        overlay.className = 'lightbox-overlay';
        overlay.innerHTML = '<button type="button" class="lightbox-close">&times;</button><img>';
        overlay.querySelector('button').addEventListener('click', () => overlay.close());
        overlay.addEventListener('click', event => {
            if (event.target === overlay) overlay.close();
        });
        overlay.addEventListener('close', () => {
            document.body.style.overflow = overlay.dataset.previousOverflow || '';
        });
        document.body.appendChild(overlay);
    }
    overlay.setAttribute('aria-label', currentLang === 'en' ? 'Photo viewer' : '照片查看器');
    overlay.querySelector('button').setAttribute('aria-label', currentLang === 'en' ? 'Close photo' : '关闭照片');
    const img = overlay.querySelector('img');
    img.src = src;
    img.alt = alt;
    if (!overlay.open) {
        overlay.dataset.previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        overlay.showModal();
    }
}

function getActiveTheme() {
    const savedTheme = document.documentElement.dataset.theme;
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function updateThemeButton() {
    const isDark = getActiveTheme() === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
        button.setAttribute('aria-label', currentLang === 'zh'
            ? (isDark ? '切换为浅色模式' : '切换为深色模式')
            : (isDark ? 'Switch to light mode' : 'Switch to dark mode'));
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
        const trigger = event.target.closest('[data-research-video], [data-play-research-cover]');
        if (!trigger || dialog.open) return;
        const button = trigger.hasAttribute('data-play-research-cover')
            ? trigger.closest('.research-entry')?.querySelector('[data-research-cover]:not([hidden]) [data-research-video]')
            : trigger;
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
        gallery.querySelectorAll('[data-research-cover]').forEach(cover => {
            cover.hidden = cover.dataset.researchCover !== selected;
        });
        gallery.querySelectorAll('[data-select-research-cover]').forEach(option => {
            option.setAttribute('aria-pressed', String(option === button));
        });
    });
}

async function loadOpenSourceCounts() {
    const repo = document.querySelector('[data-github-repo]');
    if (!repo) return;

    try {
        const response = await fetch(`https://api.github.com/repos${new URL(repo.href).pathname}`, {
            signal: AbortSignal.timeout(5000)
        });
        if (!response.ok) return;

        const { stargazers_count: stars, forks_count: forks } = await response.json();
        if (!Number.isInteger(stars) || !Number.isInteger(forks) || stars < 0 || forks < 0) return;

        document.querySelector('[data-github-stars]').textContent = stars.toLocaleString();
        document.querySelector('[data-github-forks]').textContent = forks.toLocaleString();
        document.querySelector('[data-github-counts]').hidden = false;
    } catch {
        // The repository link remains available if GitHub is unreachable.
    }
}

function initVisitorMap() {
    const details = document.getElementById('visitor-map-details');
    const slot = document.getElementById('visitor-map-slot');
    if (!details || !slot) return;
    let loaded = false;
    details.addEventListener('toggle', () => {
        if (!details.open || loaded) return;
        loaded = true;
        const script = document.createElement('script');
        script.id = 'mapmyvisitors';
        script.src = slot.dataset.mapSrc;
        script.async = true;
        slot.appendChild(script);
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
        if (event.key === 'Escape' && menu.classList.contains('is-open')) {
            setOpen(false);
            toggler.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 860 && menu.classList.contains('is-open')) setOpen(false);
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const homeSections = [...document.querySelectorAll('template[data-home-section]')].map(template => {
        const target = document.getElementById(template.dataset.homeSection);
        return { target, html: { zh: target.innerHTML, en: template.innerHTML } };
    });
    let renderedLang = 'zh';
    let refreshNavigation = () => {};

    function renderHomeContent() {
        if (renderedLang !== currentLang) {
            closeHoverGalleries();
            homeSections.forEach(({ target, html }) => {
                window.MathJax?.typesetClear?.([target]);
                target.innerHTML = html[currentLang];
            });
            renderedLang = currentLang;
        }
        applyI18n();
        initHoverGalleries();
        homeSections.forEach(({ target }) => {
            if (MATH_PATTERN.test(target.textContent)) window.loadMathJax?.(target);
        });
        refreshNavigation();
    }

    // Track active section, header shadow, and hover-gallery positioning in a single throttled listener.
    const mainNav = document.getElementById('mainNav');
    const sections = mainNav
        ? [...mainNav.querySelectorAll('.nav-link[href^="#"]')]
            .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
            .filter(item => item.section)
        : [];

    refreshNavigation = () => {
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

    // Language toggle with shareable ?lang=en URL syncing
    document.getElementById('lang-toggle')?.addEventListener('click', () => {
        const videoDialog = document.getElementById('research-video-dialog');
        if (videoDialog?.open) videoDialog.close();
        currentLang = currentLang === 'zh' ? 'en' : 'zh';
        saveStorage('lang', currentLang);
        const url = new URL(window.location.href);
        if (currentLang === 'en') url.searchParams.set('lang', 'en');
        else url.searchParams.delete('lang');
        window.history.replaceState(null, '', url);
        renderHomeContent();
    });

    document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
        setTheme(getActiveTheme() === 'dark' ? 'light' : 'dark');
    });

    document.addEventListener('click', event => {
        const photo = event.target.closest('[data-profile-photo]');
        if (photo && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
            event.preventDefault();
            openLightbox(photo.href, photo.querySelector('img').alt);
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
        if (event.key === 'Escape' && !document.querySelector('.lightbox-overlay[open]')) {
            const gallery = document.activeElement?.closest?.('.hover-gallery');
            gallery?.querySelector('.hover-gallery-trigger')?.focus();
            closeHoverGalleries();
        }
    });

    initResponsiveNav();
    initResearchVideos();
    initResearchCoverSwitches();
    loadOpenSourceCounts();
    initVisitorMap();
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    renderHomeContent();
});
