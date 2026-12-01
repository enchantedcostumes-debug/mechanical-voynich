/* THE MECHANICAL VOYNICH - SECTION XVI: MULTISPECTRAL & RTI FORENSIC IMAGING LAB */
(function () {
    'use strict';

    var ALGO_DESCRIPTIONS = {
        raw: 'Original Raw Scan: unmodified Beinecke IIIF plate or local uploaded scan without optical stretching.',
        d_stretch: 'NASA D-Stretch: 3x3 RGB covariance Jacobi PCA eigendecomposition separating faint pigment layers and erased marginalia.',
        raking_light: 'Virtual Raking Light (RTI): move your cursor across the manuscript to shift the grazing light vector across vellum contours.',
        clahe: 'Adaptive CLAHE (8x8 grid contrast equalization): evens illumination gradients and lifts faded iron-gall ink out of dark vellum.',
        sauvola: 'Sauvola Adaptive Binarization: isolates pure quill-pen strokes from parchment stains via local integral-image variance.',
        ink_peel: 'Beer-Lambert Spectral Paint Peel: subtracts green copper-resinate and parchment absorption to uncover underdrawings.',
        ink_heatmap: 'Ink Deposition Heatmap: false-color Beer-Lambert optical density map showing quill pressure and heavy secondary retouching.',
        bleed_cancel: 'Verso Bleed-Through Cancellation: suppresses low-density optical bleed coming through thin parchment from the opposite face.'
    };

    var FALLBACK_SVGS = {
        '17r': 'assets/images/17r.svg',
        '25v': 'assets/images/25v.svg',
        '49v': 'assets/images/49v.svg',
        '66r': 'assets/images/66r.svg',
        '67r': 'assets/images/67r.svg',
        '67v': 'assets/images/67v.svg',
        '68r': 'assets/images/68r.svg',
        '68v': 'assets/images/68v.svg',
        '71r': 'assets/images/71r.svg',
        '73r': 'assets/images/73r.svg',
        '73v': 'assets/images/73v.svg',
        '75r': 'assets/images/75r.svg',
        '78r': 'assets/images/78r.svg',
        '79v': 'assets/images/79v.svg',
        '80r': 'assets/images/80r.svg',
        '82r': 'assets/images/82r.svg',
        '85v and 86r (foldout)': 'assets/images/85v_and_86r_(foldout).svg',
        '116v': 'assets/images/116v.svg'
    };

    var state = {
        folioImages: {},
        folioKeys: [],
        currentKey: '1r',
        mode: 'clahe',
        localMode: false,
        engineInitialized: false
    };

    function setStatus(msg) {
        var el = document.getElementById('forlabStatusText');
        if (el) el.textContent = msg;
    }

    function updateModeUi() {
        var btns = document.querySelectorAll('[data-fmode]');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('active', btns[i].getAttribute('data-fmode') === state.mode);
        }
        var descEl = document.getElementById('forlabAlgoDesc');
        if (descEl) {
            descEl.textContent = ALGO_DESCRIPTIONS[state.mode] || ALGO_DESCRIPTIONS.clahe;
        }
        var splitBtn = document.getElementById('forlabSplitBtn');
        if (splitBtn && window.ForensicEngine) {
            splitBtn.classList.toggle('tool-active', Boolean(window.ForensicEngine.splitActive));
        }
    }

    function applyCurrentMode() {
        updateModeUi();
        if (!window.ForensicEngine) return;
        var img = document.getElementById('manuscript-image');
        if (!img || !img.complete) return;
        var natW = img.naturalWidth || img.clientWidth;
        var natH = img.naturalHeight || img.clientHeight;
        if (!natW || !natH) return;
        setStatus('Computing ' + state.mode.toUpperCase() + ' on ' + state.currentKey + '...');
        window.requestAnimationFrame(function () {
            window.ForensicEngine.setMode(state.mode);
            updateModeUi();
            var modeLabel = state.mode === 'raw' ? 'ORIGINAL RAW' : state.mode.toUpperCase();
            setStatus('Active: ' + modeLabel + ' | Folio: ' + state.currentKey + ' (' + natW + 'x' + natH + ')');
        });
    }

    function loadFolioByKey(folioKey) {
        var img = document.getElementById('manuscript-image');
        if (!img) return;
        state.currentKey = folioKey;
        state.localMode = false;

        var sel = document.getElementById('forlabFolioSelect');
        if (sel && sel.value !== folioKey) {
            sel.value = folioKey;
        }

        var url = state.folioImages[folioKey] || FALLBACK_SVGS[folioKey] || FALLBACK_SVGS['25v'];
        setStatus('Fetching Beinecke scan for ' + folioKey + '...');
        img.removeAttribute('data-cors-retried');
        img.crossOrigin = 'anonymous';
        img.src = url;
    }

    function populateFolioSelect() {
        var sel = document.getElementById('forlabFolioSelect');
        if (!sel) return;
        sel.innerHTML = '';
        state.folioKeys.forEach(function (k) {
            if (
                k.indexOf('ront cover') !== -1 ||
                (k.indexOf('oldout') !== -1 && k.indexOf('foldout') === -1) ||
                k.indexOf('lylea') !== -1 ||
                k.indexOf('ore-edge') !== -1
            ) {
                return;
            }
            var opt = document.createElement('option');
            opt.value = k;
            opt.textContent = (k.charAt(0) === '[') ? k : ('f' + k);
            sel.appendChild(opt);
        });
    }

    function parseInitialFolio() {
        var q = window.location.search || '';
        if (q.indexOf('folio=') === -1) return '';
        var params = new window.URLSearchParams(q);
        var raw = (params.get('folio') || '').trim();
        if (!raw) return '';
        if (state.folioImages[raw]) return raw;
        var stripped = raw.replace(/^f/i, '');
        if (state.folioImages[stripped]) return stripped;
        return '';
    }

    function initLab() {
        var img = document.getElementById('manuscript-image');
        var container = document.getElementById('image-container');
        if (!img || !container) return;

        if (window.ForensicEngine) {
            window.ForensicEngine.onError = function (errMsg) {
                setStatus(errMsg);
            };
            window.ForensicEngine.init(img, container);
            state.engineInitialized = true;
        }

        img.addEventListener('load', function () {
            applyCurrentMode();
        });

        img.addEventListener('error', function () {
            if (img.getAttribute('data-cors-retried')) {
                setStatus('Unable to load image scan for ' + state.currentKey + '. Use Load Local Scan to test offline.');
                return;
            }
            img.setAttribute('data-cors-retried', '1');
            var fallback = FALLBACK_SVGS[state.currentKey] || FALLBACK_SVGS['25v'];
            setStatus('Remote IIIF unreachable; switching to local plate ' + fallback);
            img.removeAttribute('crossorigin');
            img.src = fallback;
        });

        var modeBtns = document.querySelectorAll('[data-fmode]');
        for (var i = 0; i < modeBtns.length; i++) {
            modeBtns[i].addEventListener('click', function (ev) {
                state.mode = ev.currentTarget.getAttribute('data-fmode') || 'clahe';
                applyCurrentMode();
            });
        }

        var presetBtns = document.querySelectorAll('[data-preset-folio]');
        for (var p = 0; p < presetBtns.length; p++) {
            presetBtns[p].addEventListener('click', function (ev) {
                var target = ev.currentTarget.getAttribute('data-preset-folio');
                if (target && (state.folioImages[target] || FALLBACK_SVGS[target])) {
                    loadFolioByKey(target);
                }
            });
        }

        var loupeBtn = document.getElementById('forlabLoupeBtn');
        if (window.ForensicEngine) {
            window.ForensicEngine.onZoomChange = function (z) {
                if (loupeBtn) loupeBtn.textContent = z.toFixed(1) + 'x Reticle Loupe';
            };
        }
        if (loupeBtn) {
            loupeBtn.addEventListener('click', function () {
                if (!window.ForensicEngine) return;
                var on = window.ForensicEngine.toggleLoupe();
                loupeBtn.classList.toggle('tool-active', Boolean(on));
                loupeBtn.textContent = window.ForensicEngine.loupeZoom.toFixed(1) + 'x Reticle Loupe';
            });
        }

        var splitBtn = document.getElementById('forlabSplitBtn');
        if (splitBtn) {
            splitBtn.addEventListener('click', function () {
                if (!window.ForensicEngine) return;
                if (state.mode === 'raw') {
                    window.ForensicEngine.splitActive = false;
                    splitBtn.classList.toggle('tool-active', false);
                    setStatus('Original Raw has no active filter to split — choose NASA D-Stretch, CLAHE, or another filter to compare Before/After.');
                    return;
                }
                window.ForensicEngine.splitActive = !window.ForensicEngine.splitActive;
                splitBtn.classList.toggle('tool-active', Boolean(window.ForensicEngine.splitActive));
                window.ForensicEngine.renderSplit();
                if (window.ForensicEngine.loupeActive) {
                    window.ForensicEngine.updateLoupe();
                }
            });
        }

        var exportBtn = document.getElementById('forlabExportBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', function () {
                if (window.ForensicEngine && typeof window.ForensicEngine.exportPNG === 'function') {
                    window.ForensicEngine.exportPNG();
                }
            });
        }

        var sel = document.getElementById('forlabFolioSelect');
        if (sel) {
            sel.addEventListener('change', function () {
                if (sel.value) loadFolioByKey(sel.value);
            });
        }

        var prevBtn = document.getElementById('forlabPrevBtn');
        var nextBtn = document.getElementById('forlabNextBtn');
        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                var idx = state.folioKeys.indexOf(state.currentKey);
                if (idx > 0) loadFolioByKey(state.folioKeys[idx - 1]);
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                var idx = state.folioKeys.indexOf(state.currentKey);
                if (idx !== -1 && idx + 1 < state.folioKeys.length) loadFolioByKey(state.folioKeys[idx + 1]);
            });
        }

        var fileInput = document.getElementById('forlabFileInput');
        if (fileInput) {
            fileInput.addEventListener('change', function (ev) {
                var files = ev.target.files;
                if (!files || !files.length) return;
                var file = files[0];
                var reader = new window.FileReader();
                reader.onload = function (loadEv) {
                    state.currentKey = file.name;
                    state.localMode = true;
                    setStatus('Loaded local scan: ' + file.name);
                    img.removeAttribute('crossorigin');
                    img.src = loadEv.target.result;
                };
                reader.readAsDataURL(file);
            });
        }

        fetch('data/folio_images.json')
            .then(function (r) {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.json();
            })
            .then(function (data) {
                state.folioImages = data || {};
                state.folioKeys = Object.keys(state.folioImages);
                populateFolioSelect();
                var startFolio = parseInitialFolio() || (state.folioImages['1r'] ? '1r' : state.folioKeys[0]);
                if (startFolio) {
                    loadFolioByKey(startFolio);
                } else {
                    setStatus('No folio entries found in data/folio_images.json');
                }
            })
            .catch(function (err) {
                state.folioKeys = Object.keys(FALLBACK_SVGS);
                populateFolioSelect();
                loadFolioByKey('17r');
                setStatus('Offline fallback active (' + err.message + ')');
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLab);
    } else {
        initLab();
    }
})();
