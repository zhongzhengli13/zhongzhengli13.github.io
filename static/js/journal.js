(() => {
    const strings = {
        zh: {
            skip: '跳到正文',
            navigation: '随笔导航',
            asideNote: '研究之外，\n记下生活。',
            home: '学术主页',
            journal: '随笔',
            write: '写随笔 ↗',
            footer: '日常有迹，来日可寻。',
            backHome: '返回主页 ↗',
            intro: '日记、想法，以及值得留住的片刻。',
            searchLabel: '搜索随笔',
            searchPlaceholder: '搜索标题、标签或正文…',
            filterLabel: '按分类筛选',
            tagFilterLabel: '按标签筛选',
            tagsLabel: '标签',
            all: '全部',
            read: '读这篇随笔 →',
            empty: '这里还没有匹配的随笔。',
            reset: '清除筛选',
            backJournal: '← 全部随笔',
            toc: '本篇目录',
            postEnd: '记于此，待续。',
            postNav: '相邻随笔',
            prevPost: '← 上一篇',
            nextPost: '下一篇 →',
            photoViewer: '照片查看器',
            closePhoto: '关闭照片',
            openPhoto: '放大照片：',
            themeLight: '切换为浅色模式',
            themeDark: '切换为深色模式',
            count: (n, tag) => tag ? `${n} 篇记录 · # ${tag}` : `${n} 篇记录`
        },
        en: {
            skip: 'Skip to content',
            navigation: 'Journal navigation',
            asideNote: 'A little life\nbeyond research.',
            home: 'Academic home',
            journal: 'Journal',
            write: 'Write a note ↗',
            footer: 'Small moments, kept in words.',
            backHome: 'Back home ↗',
            intro: 'Diaries, thoughts, and moments worth keeping.',
            searchLabel: 'Search journal',
            searchPlaceholder: 'Search titles, tags, or text…',
            filterLabel: 'Filter by category',
            tagFilterLabel: 'Filter by tag',
            tagsLabel: 'Tags',
            all: 'All',
            read: 'Read this note →',
            empty: 'No notes match your search.',
            reset: 'Clear filters',
            backJournal: '← All notes',
            toc: 'On this page',
            postEnd: 'Until the next note.',
            postNav: 'Adjacent notes',
            prevPost: '← Older note',
            nextPost: 'Newer note →',
            photoViewer: 'Photo viewer',
            closePhoto: 'Close photo',
            openPhoto: 'Enlarge photo: ',
            themeLight: 'Switch to light mode',
            themeDark: 'Switch to dark mode',
            count: (n, tag) => {
                const base = `${n} ${n === 1 ? 'note' : 'notes'}`;
                return tag ? `${base} · # ${tag}` : base;
            }
        }
    };

    const MATH_PATTERN = /\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?:^|[^\\])\$[^$\s][^$\n]*?\$/;
    const readStorage = key => { try { return localStorage.getItem(key); } catch { return null; } };
    const saveStorage = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

    // Read ?lang= for this view without overwriting the user's saved preference.
    const paramLang = new URLSearchParams(location.search).get('lang');
    let lang = (paramLang === 'en' || paramLang === 'zh')
        ? paramLang
        : (readStorage('lang') === 'en' ? 'en' : 'zh');

    const search = document.getElementById('journal-search');
    const cards = [...document.querySelectorAll('[data-journal-entry]')];
    const filters = [...document.querySelectorAll('[data-category][type="button"]')];
    const tagButtons = [...document.querySelectorAll('[data-tag][type="button"]')];
    const params = new URL(location.href).searchParams;
    let category = params.get('category') || '';
    if (!filters.some(button => button.dataset.category === category)) category = '';
    let activeTag = (params.get('tag') || '').trim();

    function parseTags(card) {
        try {
            const parsed = JSON.parse(card.dataset.tags || '[]');
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function getActiveTheme() {
        const saved = document.documentElement.dataset.theme;
        if (saved) return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function updateThemeButton() {
        const button = document.getElementById('journal-theme');
        if (!button) return;
        const isDark = getActiveTheme() === 'dark';
        const dict = strings[lang];
        button.setAttribute('aria-pressed', String(isDark));
        button.setAttribute('aria-label', isDark ? dict.themeLight : dict.themeDark);
    }

    function filterEntries(writeUrl = false) {
        if (!search) return;
        const query = search.value.trim().normalize('NFKC').toLocaleLowerCase();
        const normalizedTag = activeTag.normalize('NFKC').toLocaleLowerCase();
        let count = 0;
        for (const card of cards) {
            const text = (card.dataset.search || '').normalize('NFKC').toLocaleLowerCase();
            const cardTags = parseTags(card).map(item => String(item).normalize('NFKC').toLocaleLowerCase());
            const categoryMismatch = Boolean(category && card.dataset.category !== category);
            const tagMismatch = Boolean(normalizedTag && !cardTags.includes(normalizedTag));
            const queryMismatch = Boolean(query && !text.includes(query));
            card.hidden = categoryMismatch || tagMismatch || queryMismatch;
            if (!card.hidden) count++;
        }
        filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
        tagButtons.forEach(button => {
            const isPressed = Boolean(normalizedTag && button.dataset.tag.normalize('NFKC').toLocaleLowerCase() === normalizedTag);
            button.setAttribute('aria-pressed', String(isPressed));
        });
        document.getElementById('journal-results').textContent = strings[lang].count(count, activeTag);
        document.getElementById('journal-empty').hidden = count > 0;
        document.getElementById('journal-reset').hidden = !query && !category && !activeTag;
        if (writeUrl) {
            const url = new URL(location.href);
            if (search.value) url.searchParams.set('q', search.value); else url.searchParams.delete('q');
            if (category) url.searchParams.set('category', category); else url.searchParams.delete('category');
            if (activeTag) url.searchParams.set('tag', activeTag); else url.searchParams.delete('tag');
            history.replaceState(null, '', url);
        }
    }

    function applyLanguage() {
        const dict = strings[lang];
        document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
        document.querySelectorAll('[data-j18n]').forEach(el => {
            if (dict[el.dataset.j18n]) el.textContent = dict[el.dataset.j18n];
        });
        document.querySelectorAll('[data-j18n-aria]').forEach(el => {
            if (dict[el.dataset.j18nAria]) el.setAttribute('aria-label', dict[el.dataset.j18nAria]);
        });
        document.querySelectorAll('[data-j18n-placeholder]').forEach(el => {
            if (dict[el.dataset.j18nPlaceholder]) el.placeholder = dict[el.dataset.j18nPlaceholder];
        });
        document.querySelectorAll('[data-home-link]').forEach(el => {
            el.setAttribute('href', lang === 'en' ? '/en/' : '/');
        });
        document.querySelectorAll('a[href^="/journal/"]').forEach(el => {
            try {
                const url = new URL(el.getAttribute('href'), location.origin);
                if (lang === 'en') url.searchParams.set('lang', 'en');
                else url.searchParams.delete('lang');
                el.setAttribute('href', url.pathname + url.search + url.hash);
            } catch {}
        });
        document.querySelectorAll('.journal-photo-button').forEach(el => {
            el.setAttribute('aria-label', dict.openPhoto + (el.querySelector('img')?.alt || ''));
        });
        const button = document.getElementById('journal-lang');
        if (button) {
            button.textContent = lang === 'zh' ? 'EN' : '中';
            button.setAttribute('aria-label', lang === 'zh' ? 'Switch interface to English' : '切换为中文界面');
        }
        updateThemeButton();
        filterEntries();
    }

    document.getElementById('journal-lang')?.addEventListener('click', () => {
        lang = lang === 'zh' ? 'en' : 'zh';
        saveStorage('lang', lang);
        const url = new URL(location.href);
        if (url.searchParams.has('lang')) {
            if (lang === 'en') url.searchParams.set('lang', 'en');
            else url.searchParams.delete('lang');
            history.replaceState(null, '', url);
        }
        applyLanguage();
    });

    document.getElementById('journal-theme')?.addEventListener('click', () => {
        const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        saveStorage('theme', next);
        updateThemeButton();
    });

    if (search) {
        document.getElementById('journal-tools').hidden = false;
        search.value = params.get('q') || '';
        search.addEventListener('input', () => filterEntries(true));
        filters.forEach(button => button.addEventListener('click', () => {
            category = button.dataset.category;
            filterEntries(true);
        }));
        tagButtons.forEach(button => button.addEventListener('click', () => {
            const clicked = button.dataset.tag;
            activeTag = (activeTag.normalize('NFKC').toLocaleLowerCase() === clicked.normalize('NFKC').toLocaleLowerCase())
                ? ''
                : clicked;
            filterEntries(true);
        }));
        document.getElementById('journal-reset').addEventListener('click', () => {
            search.value = '';
            category = '';
            activeTag = '';
            filterEntries(true);
            search.focus();
        });
        window.addEventListener('pageshow', () => filterEntries());
        document.addEventListener('keydown', event => {
            if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.closest('input, textarea, [contenteditable="true"]')) {
                event.preventDefault();
                search.focus();
            }
        });
    }

    const prose = document.getElementById('journal-prose');
    if (prose) {
        const headings = [...prose.querySelectorAll('h2, h3')];
        const toc = document.getElementById('journal-toc');
        const tocLinks = new Map();
        headings.forEach((heading, index) => {
            if (!heading.id) heading.id = `heading-${index + 1}`;
            const link = document.createElement('a');
            link.href = `#${encodeURIComponent(heading.id)}`;
            link.textContent = heading.textContent;
            link.dataset.depth = heading.tagName.slice(1);
            toc.querySelector('nav').appendChild(link);
            tocLinks.set(heading, link);
        });
        toc.hidden = !headings.length;
        if ('IntersectionObserver' in window && headings.length) {
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    tocLinks.forEach(link => link.classList.remove('is-active'));
                    tocLinks.get(entry.target)?.classList.add('is-active');
                });
            }, { rootMargin: '0px 0px -65% 0px' });
            headings.forEach(heading => observer.observe(heading));
        }

        let scheduled = false;
        const progress = document.getElementById('reading-progress');
        const updateProgress = () => {
            const start = prose.getBoundingClientRect().top + window.scrollY;
            const length = Math.max(1, prose.offsetHeight - window.innerHeight);
            progress.style.width = `${Math.max(0, Math.min(100, (window.scrollY - start) / length * 100))}%`;
            scheduled = false;
        };
        window.addEventListener('scroll', () => {
            if (!scheduled) {
                scheduled = true;
                requestAnimationFrame(updateProgress);
            }
        }, { passive: true });
        window.addEventListener('resize', updateProgress);
        updateProgress();

        const dialog = document.getElementById('journal-lightbox');
        let originalOverflow = '';
        dialog.querySelector('button').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
        dialog.addEventListener('close', () => {
            const img = dialog.querySelector('img');
            img.removeAttribute('src');
            img.alt = '';
            document.body.style.overflow = originalOverflow;
        });

        document.querySelectorAll('.journal-post-cover img, #journal-prose img').forEach(img => {
            if (!img.closest('.journal-post-cover')) img.loading = 'lazy';
            img.addEventListener('load', updateProgress);
            if (img.closest('a, button')) return;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'journal-photo-button';
            img.replaceWith(button);
            button.appendChild(img);
            button.addEventListener('click', () => {
                dialog.querySelector('img').src = img.currentSrc || img.src;
                dialog.querySelector('img').alt = img.alt;
                originalOverflow = document.body.style.overflow;
                document.body.style.overflow = 'hidden';
                dialog.showModal();
            });
        });

        // Kramdown emits math script elements; MathJax 3 expects delimiters.
        prose.querySelectorAll('script[type^="math/tex"]').forEach(element => {
            const display = element.type.includes('mode=display');
            element.replaceWith(document.createTextNode((display ? '\\[' : '\\(') + element.textContent + (display ? '\\]' : '\\)')));
        });
        if (MATH_PATTERN.test(prose.textContent)) {
            window.MathJax = {
                tex: { inlineMath: [['$', '$'], ['\\(', '\\)']], displayMath: [['$$', '$$'], ['\\[', '\\]']] },
                startup: { ready: () => { MathJax.startup.defaultReady(); MathJax.startup.promise.then(updateProgress); } }
            };
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js';
            script.async = true;
            script.onerror = () => { script.remove(); };
            document.head.appendChild(script);
        }
    }

    const yearEl = document.getElementById('journal-copyright-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    applyLanguage();
})();
