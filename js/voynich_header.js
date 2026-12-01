/* THE MECHANICAL VOYNICH - PERSISTENT SCHOLARLY HEADER (ALL 32 PAGES) */
(function () {
    'use strict';
    if (document.getElementById('mvPersistentHeader')) return;

    var NAV_ITEMS = [
        { key: 'intro', href: 'index.html', label: 'Introduction' },
        { key: 'atlas', href: 'atlas.html', label: 'I. Concordance Atlas' },
        { key: 'botanical', href: 'botanical.html', label: 'II. Botanical Index' },
        { key: 'pagemap', href: 'page-map.html', label: 'III. 131-Folio Map' },
        { key: 'lexicon', href: 'lexicon.html', label: 'IV. Corpus Lexicon' },
        { key: 'monograph', href: 'monograph.html', label: 'V. Monograph' },
        { key: 'recipes', href: 'recipes.html', label: 'VI. 223 Recipes' },
        { key: 'dossier', href: 'dossier.html', label: 'VII. Materia Medica' },
        { key: 'bestiary', href: 'bestiary.html', label: 'VIII. Bestiary &amp; Marginalia' },
        { key: 'debates', href: 'debates.html', label: 'IX. Debates &amp; Codicology' }
    ];

    var LAB_NAV_ITEMS = [
        { key: 'scribes', href: 'scribes.html', label: 'X. Paleography &amp; 5-Scribe Workbench' },
        { key: 'statistics', href: 'statistics.html', label: 'XI. Statistical &amp; Cryptanalytic Lab' },
        { key: 'codicology', href: 'codicology.html', label: 'XII. Quire Structure &amp; Bifolio Reconstruction' },
        { key: 'comparanda', href: 'comparanda.html', label: 'XIII. Comparative 15th-C. Herbals &amp; Bath Codices' },
        { key: 'search', href: 'search.html', label: 'XIV. KWIC Concordance Search &amp; Bibliography' },
        { key: 'transcriptions', href: 'transcriptions.html', label: 'XV. Multi-Transcription Comparator &amp; Glyph Picker' },
        { key: 'forensics', href: 'forensics.html', label: 'XVI. Multispectral &amp; RTI Imaging Lab' }
    ];

    function ensureCodexStylesheet() {
        var head = document.head || document.documentElement;
        if (!head) return;
        if (!document.querySelector('link[href*="css/codex_theme.css"]')) {
            var codexLink = document.createElement('link');
            codexLink.rel = 'stylesheet';
            codexLink.href = 'css/codex_theme.css';
            head.appendChild(codexLink);
        }
        if (!document.querySelector('link[href*="EB+Garamond"]')) {
            var fontLink = document.createElement('link');
            fontLink.rel = 'stylesheet';
            fontLink.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap';
            head.appendChild(fontLink);
        }
    }

    function detectActiveNav() {
        var mount = document.getElementById('mvHeaderMount');
        if (mount && mount.getAttribute('data-active-nav')) {
            return mount.getAttribute('data-active-nav');
        }
        var rawPath = (window.location.pathname || '').split('/').pop().toLowerCase();
        if (!rawPath || rawPath === 'index.html') {
            return 'intro';
        }
        if (rawPath === 'atlas.html' || rawPath === 'voynich_hyperlink_concordance_atlas.html') {
            return 'atlas';
        }
        for (var i = 0; i < NAV_ITEMS.length; i++) {
            if (NAV_ITEMS[i].href.toLowerCase() === rawPath) {
                return NAV_ITEMS[i].key;
            }
        }
        for (var j = 0; j < LAB_NAV_ITEMS.length; j++) {
            if (LAB_NAV_ITEMS[j].href.toLowerCase() === rawPath) {
                return LAB_NAV_ITEMS[j].key;
            }
        }
        return 'monograph';
    }

    ensureCodexStylesheet();
    var activeNav = detectActiveNav();

    var storedPause = null;
    try {
        storedPause = window.localStorage.getItem('mv_marginalia_paused');
    } catch (e) {}
    var isScenePaused = storedPause === '1';
    if (storedPause === null && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        isScenePaused = true;
    }
    if (isScenePaused) {
        document.documentElement.classList.add('mv-scene-paused');
    }

    var style = document.createElement('style');
    style.id = 'mvPersistentHeaderStyles';
    style.textContent = [
        'body > header:not(#mvPersistentHeader) .header-title-bar { display: none !important; }',
        'body > header:not(#mvPersistentHeader) { position: static !important; top: auto !important; z-index: 10 !important; }',
        'body:not(.mv-atlas-viewport) > header:not(#mvPersistentHeader) { display: none !important; }',
        '#mvPersistentHeader { position: fixed; top: 0; left: 0; right: 0; z-index: 10000; width: 100%; }',
        '@media (min-width: 1024px) {',
        '  html.mv-atlas-viewport, body.mv-atlas-viewport { height: 100vh !important; max-height: 100vh !important; overflow: hidden !important; }',
        '}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);

    var navHtml = NAV_ITEMS.map(function (item) {
        var cls = item.key === activeNav ? 'mv-hdr-link active' : 'mv-hdr-link';
        return '<a href="' + item.href + '" class="' + cls + '">' + item.label + '</a>';
    }).join('');

    var isLabActive = LAB_NAV_ITEMS.some(function (item) { return item.key === activeNav; });
    var labsNavHtml = LAB_NAV_ITEMS.map(function (item) {
        var cls = item.key === activeNav ? 'mv-hdr-drop-item active' : 'mv-hdr-drop-item';
        return '<a href="' + item.href + '" class="' + cls + '" role="menuitem">' + item.label + '</a>';
    }).join('');

    var sceneToggleLabel = isScenePaused ? 'Play Scene' : 'Pause Scene';
    var headerEl = document.createElement('header');
    headerEl.id = 'mvPersistentHeader';
    headerEl.setAttribute('role', 'banner');
    headerEl.innerHTML = [
        '<div class="mv-hdr-masthead">',
        '  <div class="mv-hdr-banner-bg" aria-hidden="true"></div>',
        '  <a href="index.html" class="mv-hdr-banner-media mv-hdr-banner-static" aria-label="The Mechanical Voynich - Balneological Header">',
        '    <img src="assets/voynich_substack_banner_1100x220.png" alt="Voynich MS 408 Balneological Bathing Ladies Header" class="mv-hdr-banner-img">',
        '  </a>',
        '  <div class="mv-hdr-scene" aria-hidden="true">',
        '    <div class="mv-hdr-pool-wrap">',
        '      <div class="mv-apothecary-unit">',
        '        <div class="mv-jar-steam"></div>',
        '        <div class="mv-jar-steam delay-2"></div>',
        '        <img src="assets/sprites/f89r_jar.png" alt="" class="mv-jar-img">',
        '      </div>',
        '      <div class="mv-hdr-dancers-stage">',
        '        <canvas id="mvBathersCanvas" class="mv-bathers-canvas" aria-label="Animated Beinecke f78r Bathing Ladies Scene"></canvas>',
        '      </div>',
        '      <div class="mv-apothecary-unit extra-jar">',
        '        <div class="mv-jar-steam"></div>',
        '        <div class="mv-jar-steam delay-2"></div>',
        '        <img src="assets/sprites/f100r_jar.png" alt="" class="mv-jar-img">',
        '      </div>',
        '      <img src="assets/sprites/f67r_sun.png" alt="" class="mv-sun-medallion">',
        '    </div>',
        '  </div>',
        '  <div class="mv-hdr-brand">',
        '    <div class="mv-hdr-eyebrow">Beinecke MS 408 &middot; Digital Critical Edition</div>',
        '    <h1 class="mv-hdr-title"><a href="index.html">The Mechanical Voynich</a></h1>',
        '    <div class="mv-hdr-sub">Independent Researcher: <b>Tammy Lou Casey</b></div>',
        '  </div>',
        '</div>',
        '<div class="mv-hdr-nav-row">',
        '  <nav class="mv-hdr-nav" id="mvPrimaryNav" aria-label="Primary site navigation">' + navHtml + '</nav>',
        '  <div class="mv-hdr-controls-right">',
        '    <button type="button" id="mvMobileMenuBtn" aria-expanded="false" aria-controls="mvPrimaryNav">Sections &#9662;</button>',
        '    <div class="mv-hdr-dropdown-wrap">',
        '      <button type="button" class="mv-hdr-labs-btn' + (isLabActive ? ' active' : '') + '" id="mvLabsMenuBtn" aria-expanded="false" aria-haspopup="true">X&ndash;XVI. Research Labs &#9662;</button>',
        '      <div id="mvLabsDropdownMenu" role="menu">' + labsNavHtml + '</div>',
        '    </div>',
        '    <button type="button" id="mvSceneToggleBtn" aria-pressed="' + (isScenePaused ? 'false' : 'true') + '">' + sceneToggleLabel + '</button>',
        '    <div class="mv-hdr-dropdown-wrap">',
        '      <button type="button" class="mv-hdr-support-btn" id="mvSupportMenuBtn" aria-expanded="false" aria-haspopup="true">Support &amp; Links &#9662;</button>',
        '      <div id="mvHeaderDropdownMenu" role="menu">',
        '        <a href="https://tammylcasey.substack.com" target="_blank" rel="noopener" class="mv-hdr-drop-item" role="menuitem">Substack Series &#8599;</a>',
        '        <a href="https://www.patreon.com/c/rightinghistory" target="_blank" rel="noopener" class="mv-hdr-drop-item" role="menuitem">Support on Patreon &#8599;</a>',
        '        <button type="button" id="mvOpenAboutBtn" class="mv-hdr-drop-item" role="menuitem">About Independent Researcher</button>',
        '      </div>',
        '    </div>',
        '  </div>',
        '</div>'
    ].join('');

    var modalEl = document.createElement('div');
    modalEl.id = 'mvAboutModal';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-labelledby', 'mvAboutHeading');
    modalEl.innerHTML = [
        '<div class="mv-about-card">',
        '  <div class="mv-about-top">',
        '    <h2 id="mvAboutHeading">About Independent Researcher</h2>',
        '    <button type="button" class="mv-about-close" id="mvCloseAboutBtn" aria-label="Close">&times;</button>',
        '  </div>',
        '  <p style="margin:0 0 0.75rem; line-height:1.6;"><strong>Independent Researcher: Tammy Lou Casey</strong> &mdash; independent codicological, paleobotanical, and astronomical investigation of Beinecke MS 408 (The Mechanical Voynich Project).</p>',
        '  <p style="margin:0 0 0.4rem; line-height:1.6; color:#584C3E;">Edition archives at <strong>voynich.ozark-oracle.com</strong>. Published research appears on <a href="https://tammylcasey.substack.com" target="_blank" rel="noopener" style="color:#8B261D;">Substack</a> and patron dispatches on <a href="https://www.patreon.com/c/rightinghistory" target="_blank" rel="noopener" style="color:#24476B;">Patreon</a>.</p>',
        '</div>'
    ].join('');

    function stripLeadingPictographs(root) {
        if (!root) return;
        var si = root.querySelector('.search-icon');
        if (si) si.textContent = '⌕';
        var targets = root.querySelectorAll('.controls-bar button, .pane-title, .hero-banner-title, .btn-bot-filter, .modal-header h3');
        for (var i = 0; i < targets.length; i++) {
            var spans = targets[i].querySelectorAll('span');
            for (var s = 0; s < spans.length; s++) {
                var txt = (spans[s].textContent || '').trim();
                if (txt.length && txt.codePointAt(0) > 0x2500) {
                    spans[s].style.display = 'none';
                }
            }
            var firstNode = targets[i].firstChild;
            if (firstNode && firstNode.nodeType === 3 && firstNode.nodeValue) {
                var raw = firstNode.nodeValue.trimStart();
                if (raw.length && raw.codePointAt(0) > 0x2500 && raw.codePointAt(0) !== 0x2713) {
                    firstNode.nodeValue = raw.slice(1).trimStart();
                }
            }
        }
    }

    function mountHeader() {
        if (!document.body) return;
        var baseTopPad = parseFloat(window.getComputedStyle(document.body).paddingTop) || 0;
        if (document.querySelector('.triad-panes-container')) {
            document.documentElement.classList.add('mv-atlas-viewport');
            document.body.classList.add('mv-atlas-viewport');
        }
        document.body.prepend(headerEl);
        document.body.appendChild(modalEl);
        stripLeadingPictographs(document);

        function syncBodyOffset() {
            var h = headerEl.getBoundingClientRect().height || 0;
            var isAtlas = document.body.classList.contains('mv-atlas-viewport');
            document.body.style.paddingTop = Math.ceil(h + (!isAtlas && baseTopPad > 8 ? 16 : 0)) + 'px';
        }
        syncBodyOffset();
        if (typeof ResizeObserver !== 'undefined') {
            new ResizeObserver(syncBodyOffset).observe(headerEl);
        }
        window.addEventListener('resize', syncBodyOffset);

        var supportBtn = document.getElementById('mvSupportMenuBtn');
        var dropMenu = document.getElementById('mvHeaderDropdownMenu');
        var labsBtn = document.getElementById('mvLabsMenuBtn');
        var labsMenu = document.getElementById('mvLabsDropdownMenu');
        var mobileBtn = document.getElementById('mvMobileMenuBtn');
        var sceneBtn = document.getElementById('mvSceneToggleBtn');
        var primaryNav = document.getElementById('mvPrimaryNav');
        var aboutBtn = document.getElementById('mvOpenAboutBtn');
        var closeAboutBtn = document.getElementById('mvCloseAboutBtn');

        function setMenuOpen(isOpen) {
            if (!dropMenu || !supportBtn) return;
            dropMenu.classList.toggle('open', isOpen);
            supportBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (isOpen && labsMenu && labsBtn) {
                labsMenu.classList.remove('open');
                labsBtn.setAttribute('aria-expanded', 'false');
            }
        }

        function setLabsMenuOpen(isOpen) {
            if (!labsMenu || !labsBtn) return;
            labsMenu.classList.toggle('open', isOpen);
            labsBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (isOpen && dropMenu && supportBtn) {
                dropMenu.classList.remove('open');
                supportBtn.setAttribute('aria-expanded', 'false');
            }
        }

        if (sceneBtn) {
            sceneBtn.addEventListener('click', function () {
                var nowPaused = !document.documentElement.classList.contains('mv-scene-paused');
                document.documentElement.classList.toggle('mv-scene-paused', nowPaused);
                sceneBtn.textContent = nowPaused ? 'Play Scene' : 'Pause Scene';
                sceneBtn.setAttribute('aria-pressed', nowPaused ? 'false' : 'true');
                try {
                    window.localStorage.setItem('mv_marginalia_paused', nowPaused ? '1' : '0');
                } catch (e) {}
                window.dispatchEvent(new CustomEvent('mvSceneStateChange', { detail: { paused: nowPaused } }));
            });
        }

        if (mobileBtn && primaryNav) {
            mobileBtn.addEventListener('click', function (ev) {
                ev.stopPropagation();
                var nowOpen = !primaryNav.classList.contains('mobile-open');
                primaryNav.classList.toggle('mobile-open', nowOpen);
                mobileBtn.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
            });
        }
        if (labsBtn && labsMenu) {
            labsBtn.addEventListener('click', function (ev) {
                ev.stopPropagation();
                setLabsMenuOpen(!labsMenu.classList.contains('open'));
            });
        }
        if (supportBtn) {
            supportBtn.addEventListener('click', function (ev) {
                ev.stopPropagation();
                setMenuOpen(!dropMenu.classList.contains('open'));
            });
        }
        if (aboutBtn) {
            aboutBtn.addEventListener('click', function () {
                setMenuOpen(false);
                var pageAbout = document.getElementById('aboutMeModal') || document.getElementById('aboutModal');
                if (pageAbout) {
                    pageAbout.classList.add('active');
                } else {
                    modalEl.classList.add('open');
                }
            });
        }
        if (closeAboutBtn) {
            closeAboutBtn.addEventListener('click', function () {
                modalEl.classList.remove('open');
            });
        }
        modalEl.addEventListener('click', function (ev) {
            if (ev.target === modalEl) modalEl.classList.remove('open');
        });
        document.addEventListener('click', function (ev) {
            if (dropMenu && dropMenu.classList.contains('open') && !headerEl.contains(ev.target)) {
                setMenuOpen(false);
            }
            if (labsMenu && labsMenu.classList.contains('open') && !headerEl.contains(ev.target)) {
                setLabsMenuOpen(false);
            }
            if (primaryNav && primaryNav.classList.contains('mobile-open') && !headerEl.contains(ev.target)) {
                primaryNav.classList.remove('mobile-open');
                if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
            }
        });
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape') {
                setMenuOpen(false);
                setLabsMenuOpen(false);
                if (primaryNav) primaryNav.classList.remove('mobile-open');
                if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
                modalEl.classList.remove('open');
            }
        });
    }

    if (document.body) {
        mountHeader();
    } else {
        document.addEventListener('DOMContentLoaded', mountHeader);
    }
})();
