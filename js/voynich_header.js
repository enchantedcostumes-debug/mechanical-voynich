/* THE MECHANICAL VOYNICH - PERSISTENT SCHOLARLY HEADER (ALL 32 PAGES) */
(function () {
    'use strict';
    if (document.getElementById('mvPersistentHeader')) return;

    var NAV_ITEMS = [
        { key: 'intro', href: 'index.html', label: 'Intro' },
        { key: 'atlas', href: 'atlas.html', label: 'I. Atlas' },
        { key: 'botanical', href: 'botanical.html', label: 'II. Botanical' },
        { key: 'pagemap', href: 'page-map.html', label: 'III. Folio Map' },
        { key: 'lexicon', href: 'lexicon.html', label: 'IV. Lexicon' },
        { key: 'monograph', href: 'monograph.html', label: 'V. Monograph' },
        { key: 'recipes', href: 'recipes.html', label: 'VI. Recipes' },
        { key: 'dossier', href: 'dossier.html', label: 'VII. Materia Medica' },
        { key: 'bestiary', href: 'bestiary.html', label: 'VIII. Bestiary' },
        { key: 'debates', href: 'debates.html', label: 'IX. Debates' },
        { key: 'sitemap', href: 'sitemap.html', label: 'Site Map' }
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

    var CURRENT_MV_VER = '20261215l';
    function withNavVer(href) {
        if (!href || /^(https?:|mailto:|tel:|#)/i.test(href)) return href || '';
        return href + (href.indexOf('?') === -1 ? '?v=' : '&v=') + CURRENT_MV_VER;
    }

    var ALL_ARCHIVE_NAV_GROUPS = [{"group": "Core Sections &amp; Navigation", "items": [{"href": "index.html", "label": "Introduction & Architecture Overview"}, {"href": "atlas.html", "label": "I. Interactive SVG Concordance Atlas"}, {"href": "botanical.html", "label": "II. Botanical Index & 131-Folio Photos"}, {"href": "page-map.html", "label": "III. 131-Folio Interactive Map"}, {"href": "lexicon.html", "label": "IV. Corpus EVA Lexicon"}, {"href": "monograph.html", "label": "V. Monograph Reader (19 Compiled Papers)"}, {"href": "recipes.html", "label": "VI. 223 Starred Recipes & Posology"}, {"href": "dossier.html", "label": "VII. Materia Medica & Spagyric Dossiers"}, {"href": "bestiary.html", "label": "VIII. 84-Edition Bestiary & Marginalia"}, {"href": "debates.html", "label": "IX. Scholarly Debates & Open Datasets"}, {"href": "shop.html", "label": "Merchandise Storefront & Digital Editions"}, {"href": "sitemap.html", "label": "Complete Research Archive & Site Map"}]}, {"group": "X&ndash;XVI. Empirical Research Labs", "items": [{"href": "scribes.html", "label": "X. Paleography & 5-Scribe Workbench"}, {"href": "statistics.html", "label": "XI. Statistical & Cryptanalytic Lab"}, {"href": "codicology.html", "label": "XII. Quire Structure & Bifolio Reconstruction"}, {"href": "comparanda.html", "label": "XIII. Comparative 15th-C. Herbals & Bath Codices"}, {"href": "search.html", "label": "XIV. KWIC Concordance Search & Bibliography"}, {"href": "transcriptions.html", "label": "XV. Multi-Transcription Comparator & Glyph Picker"}, {"href": "forensics.html", "label": "XVI. Multispectral NASA D-Stretch & RTI Lab"}]}, {"group": "Provenance, Architecture &amp; Cracking", "items": [{"href": "VOYNICH_DISCOVERY_TIMELINE_AND_ARCHITECTURAL_MONOGRAPH.html", "label": "Chronological Steps of Discovery & Architectural Monograph"}, {"href": "VOYNICH_TWO_LAYER_MECHANICAL_GRAMMAR_MONOGRAPH.html", "label": "The Two-Layer Mechanical Grammar of Beinecke MS 408: Shared Affix Scaffold, Recursive Core-Chain Syntax, Balneological vs. Apothecary Bifurcation, and Dual Null-Calibrated Falsifications (AX-08–AX-12)"}, {"href": "VOYNICH_EPISTEMOLOGICAL_AXIOMS_AND_THEORIES.html", "label": "THE VOYNICH EPISTEMOLOGICAL AXIOMS & HYPOTHESES MATRIX"}, {"href": "VOYNICH_MEDIEVAL_FINDING_AIDS_REPORT.html", "label": "THE 15TH-CENTURY PHYSICAL FINDING AIDS IN BEINECKE MS 408"}, {"href": "VOYNICH_SCRIBAL_HANDS_AND_TWO_AUTHORS_ANALYSIS.html", "label": "THE TWO SCRIBES OF BEINECKE MS 408: HERBALIST VS. APOTHECARY"}, {"href": "VOYNICH_MECHANISM_CRACKING_REPORT.html", "label": "Voynich MS 408 Mechanism-Cracking Report (Tests A-D)"}, {"href": "VOYNICH_DEEP_CORE_CRACKING_REPORT.html", "label": "Voynich MS 408: Deep Core-Cracking Follow-Up Report (Tests 1–3)"}, {"href": "VOYNICH_LEN_AND_CLUSTER_CRACKING_REPORT.html", "label": "Voynich MS 408 Length-Momentum & Currier A Cluster Bridge Report"}, {"href": "VOYNICH_ORACLE_FULL_RESCAN_REPORT.html", "label": "Voynich MS 408: Oracle Full-Corpus Re-Scan Report"}, {"href": "VOYNICH_LINE_BY_LINE_DECODING_GOAL.html", "label": "VOYNICH MS 408: LINE-BY-LINE STRUCTURAL DECODING GOAL & ROADMAP"}, {"href": "VOYNICH_SYSTEM_USER_MANUAL_AND_DICTIONARY_GUIDE.html", "label": "The Mechanical Voynich: System User Manual, Dictionary, and Codicological Handbook"}, {"href": "VOYNICH_UNTESTED_SIGNALS_MASTER_INVENTORY.html", "label": "Master Inventory of Remaining Untested Physical, Visual & Textual Signals in Beinecke MS 408"}]}, {"group": "Translations, Concordances &amp; Grammar", "items": [{"href": "VOYNICH_PAGE_BY_PAGE_TRANSLATION_AND_STRUCTURAL_EXEGESIS.html", "label": "The Decoded Codex: Master Page-by-Page Structural Translation and Clinical Exegesis of Yale Beinecke MS 408"}, {"href": "VOYNICH_GLOBAL_CONCORDANCE.html", "label": "Master Voynich Concordance - Complete Label-to-Corpus Cross Reference"}, {"href": "VOYNICH_HYPERLINK_CONCORDANCE_ATLAS.html", "label": "Hyperlink Concordance Atlas (Legacy Full Edition)"}, {"href": "VOYNICH_TOP50_CORE_CONJUGATION_ATLAS.html", "label": "Voynich MS 408: Top-50 Core Conjugation Atlas (Deliverable 2)"}, {"href": "VOYNICH_UNIFIED_SLOT_GRAMMAR_REPORT.html", "label": "Voynich MS 408: Unified 225-Folio Currier A/B Interlinear Slot Grammar Report (Deliverable 4)"}, {"href": "VOYNICH_FSG_SPACE_MERGE_REPORT.html", "label": "Voynich MS 408: FSG Comma Space-Merge & Re-Tokenization Report (Deliverable 1)"}, {"href": "VOYNICH_GLOBAL_PATTERNS_REPORT.html", "label": "Master Global Pattern Analysis Across All 225 Folios"}, {"href": "VOYNICH_NAIBBE_CIPHER_EVALUATION.html", "label": "Independent Empirical Evaluation: The \"Naibbe Cipher\" Voynich Claim"}, {"href": "VOYNICH_TEXT_DECODING_EXPERIMENTS_REPORT.html", "label": "Voynich MS 408: Four-Experiment Deterministic Text-Decoding Report"}, {"href": "VOYNICH_CROSS_REFERENCE_ANOMALY_INVESTIGATION.html", "label": "THE VOYNICH CROSS-REFERENCE ANOMALY INVESTIGATION"}]}, {"group": "Empirical Test Batches (1&ndash;5C)", "items": [{"href": "VOYNICH_BATCH1_NEGLECTED_TESTS_REPORT.html", "label": "Voynich MS 408: Batch 1 Verification of Neglected Visual, Positional & Melothesia Hypotheses"}, {"href": "VOYNICH_BATCH2_NEGLECTED_TESTS_REPORT.html", "label": "Beinecke MS 408: Batch 2 Neglected Hypotheses Verification Suite (AX-23–AX-26)"}, {"href": "VOYNICH_BATCH3A_STRUCTURAL_AND_INK_REPORT.html", "label": "Beinecke MS 408: Batch 3A Physical Ink & Pure Structural Suite (AX-27–AX-31)"}, {"href": "VOYNICH_BATCH3B_VISUAL_CENSUSES_REPORT.html", "label": "Beinecke MS 408: Batch 3B Remaining Local-SVG Visual Censuses (AX-32–AX-35)"}, {"href": "VOYNICH_BATCH4_INTERNAL_DECODING_REPORT.html", "label": "Beinecke MS 408: Batch 4 Internal Decoding, Bridge Grammar & X-Gap Audit (AX-36–AX-40)"}, {"href": "VOYNICH_BATCH5A_OVERPAINTING_AUDIT_REPORT.html", "label": "Beinecke MS 408: Batch 5A Physical Overpainting & Paint Chronology Audit (AX-41–AX-43)"}, {"href": "VOYNICH_BATCH5B_DEEP_MECHANISMS_REPORT.html", "label": "Beinecke MS 408: Batch 5B Deep Mechanism Decoupling, Obstacle Reflexes & Quire Reconstruction (AX-44–AX-48)"}, {"href": "VOYNICH_BATCH5C_COMPLETE_VISUAL_INDEX_REPORT.html", "label": "Beinecke MS 408: Batch 5C Complete Visual Geometry, Q13 Micro-Pose & 100% Yale IIIF Gatefold Closure (AX-49–AX-51)"}, {"href": "VOYNICH_CURRIER_A_BOTANICAL_CORE_TEST_REPORT.html", "label": "Voynich MS 408: Currier A Botanical Morphology vs. Core Permutation Test (Deliverable 3)"}, {"href": "VOYNICH_Q13_VISUAL_CORRELATION_REPORT.html", "label": "Voynich MS 408 Quire 13 Direct Visual & Pigment Correlation Report (f75r-f84v)"}]}, {"group": "Botanical, Recipes, Trade &amp; Zodiac", "items": [{"href": "VOYNICH_MASTER_BOTANICAL_INDEX_AND_PHARMACOPEIA.html", "label": "The Master Botanical Index and Pharmacopeia of Yale Beinecke MS 408"}, {"href": "VOYNICH_BOTANICAL_CRIB_EVALUATION.html", "label": "Voynich Botanical-Crib Thesis: Formal Evaluation Report"}, {"href": "VOYNICH_GARDEN_SOURCING_AND_HERBAL_CROSSREF.html", "label": "Voynich Botanical Garden Sourcing & 15th-Century Herbal Cross-Reference"}, {"href": "VOYNICH_PALEOBOTANY_AND_FORGOTTEN_CROPS_REPORT.html", "label": "Paleobotanical Diagnostic Monograph: Obsolete Medieval Crops, Extinct Taxa, and the Resolution of Unidentified Voynich Folios"}, {"href": "VOYNICH_MORPHOLOGICAL_GROWTH_PATTERNS_MONOGRAPH.html", "label": "Morphological Kinematics, Phyllotaxy, and Heterophylly: Resolving the Unidentified Botanical Folios of Beinecke MS 408"}, {"href": "VOYNICH_IMPORTED_EXOTIC_PHARMACOGNOSY_REPORT.html", "label": "The Levantine Trade and Dried Materia Medica in Beinecke MS 408: Resolving the Unidentified Flora Through 15th-Century Imported Oriental Pharmacognosy"}, {"href": "VOYNICH_VENETIAN_IMPORT_TRADE_REPORT.html", "label": "The Merchants of Materia Medica: Archival Trade Records, Venetian State Galleys (Le Mude), and the Commercial Supply Chains of Yale Beinecke MS 408 (1404-1438)"}, {"href": "VOYNICH_PROCEDURAL_RECIPE_FORMULARY_PAPER.html", "label": "The Universal Procedural Formulary of Yale Beinecke MS 408: Empirical Proof of Five-Stage Compounding Architecture and Galenic Posology Across 223 Recipe Units"}, {"href": "VOYNICH_RECIPE_POSOLOGY_AND_BOTANICAL_RESOLUTION.html", "label": "THE VOYNICH RECIPE POSOLOGY & BOTANICAL RESOLUTION REPORT"}, {"href": "VOYNICH_RECIPE_INTERLINEAR_REPORT.html", "label": "Voynich Recipe Section Interlinear Slot-by-Slot Parse (Folios 103r–116v)"}, {"href": "VOYNICH_RECIPE_BEHAVIORAL_CLUSTERS.html", "label": "Voynich Recipe Section Behavioral Clustering of UNRESOLVED_CORE (Milestone 3)"}, {"href": "VOYNICH_IATROMATHEMATICAL_CONCORDANCE_HYPOTHESIS.html", "label": "THE IATROMATHEMATICAL CONCORDANCE HYPOTHESIS"}, {"href": "OOCEPHALUS_PUBLICATION_PAPER.html", "label": "The Oocephalus Invariant: Key-Free Empirical Evaluation of the Botanical-Crib Decipherment Hypothesis in the Voynich Manuscript"}, {"href": "OOCEPHALUS_TEST_PROOF.html", "label": "Mathematical and Empirical Falsification Proof of the Voynich Botanical-Crib Paradigm (The Formalized Oocephalus Invariant)"}, {"href": "ORGAN_LABEL_HYPOTHESIS_REPORT.html", "label": "Formal Evaluation of the Organ and Preparation Label Hypothesis (Hypothesis 2)"}, {"href": "ZODIAC_STAR_CONCORDANCE_REPORT.html", "label": "THE VOYNICH ZODIAC STAR CONCORDANCE & ASTRONOMICAL GROUND-TRUTH"}]}];

    (function checkStaleShell() {
        try {
            var mountEl = document.getElementById('mvHeaderMount');
            var urlObj = new URL(window.location.href);
            var urlVer = urlObj.searchParams.get('v') || '';
            var mountVer = mountEl ? (mountEl.getAttribute('data-mv-ver') || '') : '';
            var isStaleShell = Boolean(mountEl && mountVer !== CURRENT_MV_VER);
            var isStaleQuery = Boolean(urlVer && urlVer !== CURRENT_MV_VER);
            if (!isStaleShell && !isStaleQuery) return;
            var guardKey = 'mv_reloaded_' + CURRENT_MV_VER;
            if (!window.sessionStorage.getItem(guardKey)) {
                window.sessionStorage.setItem(guardKey, '1');
                if (urlObj.searchParams.get('v') !== CURRENT_MV_VER) {
                    urlObj.searchParams.set('v', CURRENT_MV_VER);
                    window.location.replace(urlObj.toString());
                    return;
                }
                window.location.reload();
            }
        } catch (e) {}
    })();

    function ensureCodexStylesheet() {
        var head = document.head || document.documentElement;
        if (!head) return;
        if (!document.querySelector('link[href*="css/codex_theme.css"]')) {
            var codexLink = document.createElement('link');
            codexLink.rel = 'stylesheet';
            codexLink.href = withNavVer('css/codex_theme.css');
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
        if (rawPath === 'shop.html') {
            return 'bestiary';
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
        return '<a href="' + withNavVer(item.href) + '" class="' + cls + '">' + item.label + '</a>';
    }).join('');

    var isLabActive = LAB_NAV_ITEMS.some(function (item) { return item.key === activeNav; });
    var labsNavHtml = LAB_NAV_ITEMS.map(function (item) {
        var cls = item.key === activeNav ? 'mv-hdr-drop-item active' : 'mv-hdr-drop-item';
        return '<a href="' + withNavVer(item.href) + '" class="' + cls + '" role="menuitem">' + item.label + '</a>';
    }).join('');
    var currentPageFile = (window.location.pathname || '').split('/').pop().toLowerCase() || 'index.html';
    var archiveMenuHtml = (ALL_ARCHIVE_NAV_GROUPS || []).map(function (grp) {
        var rows = (grp.items || []).map(function (it) {
            var isCur = it.href.toLowerCase() === currentPageFile;
            return '<a href="' + withNavVer(it.href) + '" class="mv-hdr-drop-item' + (isCur ? ' active' : '') + '" role="menuitem">' + it.label + '</a>';
        }).join('');
        return '<div class="mv-hdr-drop-group">' + grp.group + '</div>' + rows;
    }).join('');
    var totalArchiveCount = (ALL_ARCHIVE_NAV_GROUPS || []).reduce(function (acc, grp) {
        return acc + ((grp.items || []).length);
    }, 0);

    var sceneToggleLabel = isScenePaused ? 'Play Scene' : 'Pause Scene';
    var headerEl = document.createElement('header');
    headerEl.id = 'mvPersistentHeader';
    headerEl.setAttribute('role', 'banner');
    headerEl.innerHTML = [
        '<div class="mv-hdr-masthead">',
        '  <div class="mv-hdr-banner-bg" aria-hidden="true"></div>',
        '  <a href="' + withNavVer('index.html') + '" class="mv-hdr-banner-media mv-hdr-banner-static" aria-label="The Mechanical Voynich - Balneological Header">',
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
        '    <h1 class="mv-hdr-title"><a href="' + withNavVer('index.html') + '">The Mechanical Voynich</a></h1>',
        '    <div class="mv-hdr-sub">Independent Researcher: <b>Tammy Lou Casey</b></div>',
        '  </div>',
        '</div>',
        '<div class="mv-hdr-nav-row">',
        '  <nav class="mv-hdr-nav" id="mvPrimaryNav" aria-label="Primary site navigation">' + navHtml + '</nav>',
        '  <div class="mv-hdr-controls-right">',
        '    <button type="button" id="mvMobileMenuBtn" aria-expanded="false" aria-controls="mvPrimaryNav">Sections &#9662;</button>',
        '    <div class="mv-hdr-dropdown-wrap">',
        '      <button type="button" class="mv-hdr-labs-btn' + (isLabActive ? ' active' : '') + '" id="mvLabsMenuBtn" aria-expanded="false" aria-haspopup="true">X&ndash;XVI. Labs &#9662;</button>',
        '      <div id="mvLabsDropdownMenu" role="menu">' + labsNavHtml + '</div>',
        '    </div>',
        '    <div class="mv-hdr-dropdown-wrap">',
        '      <button type="button" class="mv-hdr-labs-btn' + (currentPageFile === 'sitemap.html' ? ' active' : '') + '" id="mvArchiveMenuBtn" aria-expanded="false" aria-haspopup="true">All Pages (' + totalArchiveCount + ') &#9662;</button>',
        '      <div id="mvArchiveDropdownMenu" role="menu">' + archiveMenuHtml + '</div>',
        '    </div>',
        '    <a href="' + withNavVer('shop.html') + '" class="mv-hdr-shop-link' + (currentPageFile === 'shop.html' ? ' active' : '') + '" id="mvHeaderShopLink">Shop</a>',
        '    <button type="button" class="mv-hdr-cart-btn" id="mvHeaderCartBtn">Cart (0)</button>',
        '    <button type="button" id="mvSceneToggleBtn" aria-pressed="' + (isScenePaused ? 'false' : 'true') + '">' + sceneToggleLabel + '</button>',
        '    <div class="mv-hdr-dropdown-wrap">',
        '      <button type="button" class="mv-hdr-support-btn" id="mvSupportMenuBtn" aria-expanded="false" aria-haspopup="true">Support &#9662;</button>',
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

        if (!window.MV_CART && !document.querySelector('script[src*="js/voynich_cart.js"]')) {
            var cartScript = document.createElement('script');
            cartScript.src = 'js/voynich_cart.js' + '?v=' + CURRENT_MV_VER;
            document.body.appendChild(cartScript);
        }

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
        var archiveBtn = document.getElementById('mvArchiveMenuBtn');
        var archiveMenu = document.getElementById('mvArchiveDropdownMenu');
        var mobileBtn = document.getElementById('mvMobileMenuBtn');
        var sceneBtn = document.getElementById('mvSceneToggleBtn');
        var cartBtn = document.getElementById('mvHeaderCartBtn');
        if (cartBtn) {
            cartBtn.addEventListener('click', function () {
                if (window.MV_CART) {
                    window.MV_CART.openDrawer();
                } else {
                    window.location.href = 'bestiary.html';
                }
            });
        }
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
            if (isOpen && archiveMenu && archiveBtn) {
                archiveMenu.classList.remove('open');
                archiveBtn.setAttribute('aria-expanded', 'false');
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
            if (isOpen && archiveMenu && archiveBtn) {
                archiveMenu.classList.remove('open');
                archiveBtn.setAttribute('aria-expanded', 'false');
            }
        }

        function setArchiveMenuOpen(isOpen) {
            if (!archiveMenu || !archiveBtn) return;
            archiveMenu.classList.toggle('open', isOpen);
            archiveBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (isOpen && dropMenu && supportBtn) {
                dropMenu.classList.remove('open');
                supportBtn.setAttribute('aria-expanded', 'false');
            }
            if (isOpen && labsMenu && labsBtn) {
                labsMenu.classList.remove('open');
                labsBtn.setAttribute('aria-expanded', 'false');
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
        if (archiveBtn && archiveMenu) {
            archiveBtn.addEventListener('click', function (ev) {
                ev.stopPropagation();
                setArchiveMenuOpen(!archiveMenu.classList.contains('open'));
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
            if (archiveMenu && archiveMenu.classList.contains('open') && !headerEl.contains(ev.target)) {
                setArchiveMenuOpen(false);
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
                setArchiveMenuOpen(false);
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
