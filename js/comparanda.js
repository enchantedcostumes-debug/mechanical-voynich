/* THE MECHANICAL VOYNICH - SECTION XIII: 15TH-C. COMPARANDA */
(function () {
    'use strict';

    var CATEGORY_LABELS = {
        herbal: 'Herbal & Root Tradition',
        apothecary: 'Apothecary Albarelli',
        balneo: 'Balneological Bath Codices',
        astro: 'Astronomical & Zodiac Wheels',
        arch: 'Architecture & Dress'
    };

    var COMPARANDA = [
        {
            id: 'carrara-herbal',
            title: 'Carrara Herbal (Liber aggregatus in medicinis simplicibus)',
            shelfmark: 'British Library, Egerton MS 2020',
            region: 'Padua, Veneto',
            dateDisplay: 'c. 1390-1404',
            dateSort: 1397,
            accent: 'verdigris',
            categories: ['herbal'],
            ms408Display: 'f25v',
            sharedMotif: 'Full-page single-specimen plant plates exposing whole subterranean rootstocks alongside leaf and floral habit.',
            divergence: 'Paduan court artists painted naturalistic botanical specimens from life; MS 408 uses stylized, agglutinated morphological roots with marginal reptile/creature motifs.',
            source: 'BL Egerton MS 2020; Palmer 1985 (JRSM 78:149-157); Beinecke MS 408',
            plates: [
                {
                    folio: 'f25v',
                    folioKey: '25v',
                    transId: '25v',
                    localSvg: 'assets/images/25v.svg',
                    caption: 'MS 408 f25v: Stylized agglutinated root and leaf-chewing dragon motif.'
                }
            ]
        },
        {
            id: 'codice-rinio',
            title: 'Codice Rinio (Liber de Simplicibus of Benedetto Rinio & Andrea Amadio)',
            shelfmark: 'Biblioteca Nazionale Marciana, MS Lat. VI, 59 (= 2548)',
            region: 'Venice, Veneto',
            dateDisplay: '1415-1449',
            dateSort: 1432,
            accent: 'verdigris',
            categories: ['herbal'],
            ms408Display: 'f17r',
            sharedMotif: 'Venetian apothecary simples paired with multi-script annotations in the upper parchment margin.',
            divergence: 'Rinio records explicit Latin, Greek, Arabic, and Slavic polyglot plant glosses; MS 408 replaces readable nomenclature with dense Voynichese paragraphs and sparse upper-margin script trials.',
            source: 'Marciana MS Lat. VI, 59 (= 2548); Palmer 1985 (JRSM 78:149-157)',
            plates: [
                {
                    folio: 'f17r',
                    folioKey: '17r',
                    transId: '17r',
                    localSvg: 'assets/images/17r.svg',
                    caption: 'MS 408 f17r: Herbal simple with upper-margin European script trial.'
                }
            ]
        },
        {
            id: 'erbario-estense',
            title: 'Erbario Estense (Tractatus de Herbis)',
            shelfmark: 'Biblioteca Estense Universitaria, Modena, MS Lat. 993 (alpha.L.9.28)',
            region: 'Northern Italy (Ferrara / Lombardy)',
            dateDisplay: 'c. 1440-1460',
            dateSort: 1450,
            accent: 'verdigris',
            categories: ['herbal'],
            ms408Display: 'f66r',
            sharedMotif: 'Schematic herbal rootstocks, vertical marginal indexing keys, and compact compound-preparation text blocks.',
            divergence: 'Modena Lat. 993 follows standard Salernitan alphabetical headings in Gothic bookhand; MS 408 f66r anchors paragraphs with 10+ isolated gutter symbols and a nude marginal figure.',
            source: 'Modena MS Lat. 993 (alpha.L.9.28); Zandbergen (voynich.nu)',
            plates: [
                {
                    folio: 'f66r',
                    folioKey: '66r',
                    transId: '66r',
                    localSvg: 'assets/images/66r.svg',
                    caption: 'MS 408 f66r: Left-margin key column and schematic plant layout.'
                }
            ]
        },
        {
            id: 'sloane-4016',
            title: 'Circa Instans / Tractatus de Herbis',
            shelfmark: 'British Library, Sloane MS 4016',
            region: 'Lombardy, Northern Italy',
            dateDisplay: 'c. 1440',
            dateSort: 1440,
            accent: 'cochineal',
            categories: ['apothecary'],
            ms408Display: 'f88v-f89r',
            sharedMotif: 'Early Renaissance ceramic albarelli silhouettes, tiered painted lids, and compartmentalized root-stock labels.',
            divergence: 'Sloane 4016 separates pharmacological scenes from roots; Quire 15-17 of MS 408 stacks miniature dissected roots vertically beside ornate albarelli in horizontal registers.',
            source: 'BL Sloane MS 4016; Beinecke MS 408 Quire 15',
            sprite: {
                src: 'assets/sprites/f89r_jar.png',
                alt: 'Beinecke MS 408 f89r isolated apothecary albarello jar sprite',
                label: 'Isolated MS 408 f89r Albarello Profile (tiered base, waisted body, painted lid)'
            },
            plates: [
                {
                    folio: 'f88v-f89r',
                    folioKey: '88v and 89r',
                    transId: '89r',
                    localSvg: 'assets/images/49v.svg',
                    caption: 'MS 408 f88v-f89r: Pharmaceutical albarelli vessels and labelled root fragments.'
                }
            ]
        },
        {
            id: 'tacuinum-sanitatis',
            title: 'Tacuinum Sanitatis (Lombard Health Regimen)',
            shelfmark: 'ONB Vienna Cod. Ser. n. 2644 & BnF Paris NAL 1673',
            region: 'Lombardy (Milan / Verona)',
            dateDisplay: 'c. 1385-1405',
            dateSort: 1395,
            accent: 'ochre',
            categories: ['balneo', 'herbal'],
            ms408Display: 'f75r',
            sharedMotif: 'Seasonal medicinal harvesting, humoral preparation rules, and therapeutic bath-house water scenes.',
            divergence: 'Tacuinum manuscripts pair realistic courtly genre scenes with tabular Latin Galenic headings; MS 408 strips away architectural rooms in favor of interconnected green-tinted conduits and nude bathers.',
            source: 'ONB Vienna Cod. Ser. n. 2644; BnF NAL 1673; Zandbergen (voynich.nu)',
            plates: [
                {
                    folio: 'f75r',
                    folioKey: '75r',
                    transId: '75r',
                    localSvg: 'assets/images/75r.svg',
                    caption: 'MS 408 f75r: Ribbed vault jets feeding crowded balneological basins.'
                }
            ]
        },
        {
            id: 'de-balneis-puteolanis',
            title: 'Pietro da Eboli, De Balneis Puteolanis (Baths of Pozzuoli)',
            shelfmark: 'Biblioteca Angelica MS 1474 & Vat. Ross. 379',
            region: 'Campania / Central-Southern Italy',
            dateDisplay: '14th-15th c.',
            dateSort: 1410,
            accent: 'azurite',
            categories: ['balneo'],
            ms408Display: 'f78r',
            sharedMotif: 'Nude communing bathers immersed inside arched vaulted thermal pools fed by overhead mineral conduits.',
            divergence: 'De Balneis assigns named Neapolitan mineral springs and Latin elegiac couplets to specific ailments; MS 408 Quire 13 links multi-tiered biological pools without Latin hydrotherapy captions.',
            source: 'Angelica MS 1474; Vat. Ross. 379; Beinecke MS 408 Quire 13',
            plates: [
                {
                    folio: 'f78r',
                    folioKey: '78r',
                    transId: '78r',
                    localSvg: 'assets/images/78r.svg',
                    caption: 'MS 408 f78r: Emerald mineral bath and overhead conduit arches.'
                }
            ]
        },
        {
            id: 'ghibelline-sagittarius',
            title: 'Ghibelline Swallowtail Merlons & Sagittarius Crossbowman',
            shelfmark: 'Savoy / Milan / Veneto Frescoes & Astrological Calendars',
            region: 'Northern Italy & Alpine Corridor',
            dateDisplay: 'c. 1400-1440',
            dateSort: 1420,
            accent: 'rubric',
            categories: ['astro', 'arch'],
            ms408Display: 'f85v-86r & f73v',
            sharedMotif: 'Swallowtail merli ghibellini castle battlements, belted houppelande gowns, and pointed-hat Sagittarius crossbowman.',
            divergence: 'Secular Alpine fresco cycles and calendars remain strictly figurative; MS 408 fuses Ghibelline fortresses into a nine-rosette cosmological foldout alongside barrel-ringed zodiac nymphs.',
            source: 'Beinecke MS 408 f85v-86r & f73v; Bowern & Lindemann 2021 (Ann. Rev. Linguist. 7:285)',
            plates: [
                {
                    folio: 'f85v-86r',
                    folioKey: '85v and 86r (foldout)',
                    transId: '85v',
                    localSvg: 'assets/images/85v_and_86r_(foldout).svg',
                    caption: 'MS 408 f85v-86r: Nine-rosette foldout bearing Ghibelline swallowtail merlons.'
                },
                {
                    folio: 'f73v',
                    folioKey: '73v',
                    transId: '73v',
                    localSvg: 'assets/images/73v.svg',
                    caption: 'MS 408 f73v: Sagittarius crossbowman in pointed hat and belted tunic.'
                }
            ]
        }
    ];

    var state = {
        cat: 'all',
        query: '',
        sortCol: 'dateSort',
        sortDir: 'asc',
        selectedId: '',
        folioImages: {},
        botanicalData: {},
        modalPlate: null,
        modalItem: null,
        modalMode: 'facsimile',
        modalZoom: 1
    };

    function getPlateSrc(plate, mode) {
        if (mode === 'svg') {
            return plate.localSvg;
        }
        if (state.folioImages && state.folioImages[plate.folioKey]) {
            return state.folioImages[plate.folioKey];
        }
        return plate.localSvg;
    }

    function getFilteredItems() {
        var q = (state.query || '').trim().toLowerCase();
        return COMPARANDA.filter(function (item) {
            if (state.cat !== 'all' && item.categories.indexOf(state.cat) === -1) {
                return false;
            }
            if (!q) return true;
            var haystack = [
                item.title,
                item.shelfmark,
                item.region,
                item.dateDisplay,
                item.ms408Display,
                item.sharedMotif,
                item.divergence,
                item.source
            ].join(' ').toLowerCase();
            return haystack.indexOf(q) !== -1;
        });
    }

    function openPlateModal(item, plate) {
        state.modalItem = item;
        state.modalPlate = plate;
        state.modalMode = 'facsimile';
        state.modalZoom = 1;
        var modal = document.getElementById('compModal');
        if (!modal) return;
        updateModalView();
        modal.classList.add('open');
    }

    function updateModalView() {
        var item = state.modalItem;
        var plate = state.modalPlate;
        if (!item || !plate) return;

        var titleEl = document.getElementById('compModalTitle');
        var provEl = document.getElementById('compModalProvenance');
        var capEl = document.getElementById('compModalCaption');
        var imgEl = document.getElementById('compModalImg');
        var srcBtn = document.getElementById('compModalSourceBtn');
        var linkEl = document.getElementById('compModalTranscriptLink');
        var resetBtn = document.getElementById('compZoomResetBtn');

        if (titleEl) {
            titleEl.textContent = 'Beinecke MS 408 ' + plate.folio + ' vs. ' + item.title;
        }
        if (provEl) {
            provEl.textContent = item.shelfmark + ' | ' + item.region + ' (' + item.dateDisplay + ')';
        }
        if (capEl) {
            capEl.textContent = plate.caption;
        }
        if (imgEl) {
            imgEl.removeAttribute('data-fallback-applied');
            imgEl.src = getPlateSrc(plate, state.modalMode);
            imgEl.alt = 'Beinecke MS 408 ' + plate.folio;
            imgEl.style.transform = 'scale(' + state.modalZoom + ')';
        }
        if (srcBtn) {
            srcBtn.textContent = state.modalMode === 'facsimile' ? 'Switch to Vector SVG' : 'Switch to Color Facsimile';
        }
        if (resetBtn) {
            resetBtn.textContent = Math.round(state.modalZoom * 100) + '%';
        }
        if (linkEl) {
            linkEl.href = 'transcriptions.html?folio=' + encodeURIComponent(plate.transId);
            linkEl.textContent = 'Inspect ' + plate.folio + ' in Transcriptions ->';
        }
    }

    function createEl(tag, cls, text) {
        var el = document.createElement(tag);
        if (cls) el.className = cls;
        if (text !== undefined && text !== null) el.textContent = text;
        return el;
    }

    function renderCards() {
        var grid = document.getElementById('compGrid');
        if (!grid) return;
        var items = getFilteredItems();

        var countBadge = document.getElementById('compCountBadge');
        if (countBadge) {
            countBadge.textContent = items.length + ' of ' + COMPARANDA.length + ' Comparative Plates';
        }

        grid.innerHTML = '';
        if (!items.length) {
            grid.appendChild(createEl('div', 'comp-empty-state', 'No comparative manuscripts match the active filter or search term.'));
            return;
        }

        items.forEach(function (item) {
            var card = createEl('article', 'comp-card' + (state.selectedId === item.id ? ' is-highlighted' : ''));
            card.id = 'comp-card-' + item.id;
            card.setAttribute('data-accent', item.accent);

            var header = createEl('div', 'comp-card-header');
            header.appendChild(createEl('h3', 'comp-card-title', item.title));
            header.appendChild(createEl('span', 'comp-card-shelfmark', item.shelfmark));
            card.appendChild(header);

            var split = createEl('div', 'comp-card-split');

            var leftPane = createEl('div', 'comp-pane-codex');
            leftPane.appendChild(createEl('div', 'comp-pane-label', '15th-Century Comparative Manuscript'));

            var metaGrid = createEl('div', 'comp-meta-grid');
            var regionCell = createEl('div', 'comp-meta-cell');
            regionCell.appendChild(createEl('div', 'comp-meta-k', 'Region'));
            regionCell.appendChild(createEl('div', 'comp-meta-v', item.region));
            var dateCell = createEl('div', 'comp-meta-cell');
            dateCell.appendChild(createEl('div', 'comp-meta-k', 'Date Window'));
            dateCell.appendChild(createEl('div', 'comp-meta-v', item.dateDisplay));
            var pairCell = createEl('div', 'comp-meta-cell');
            pairCell.appendChild(createEl('div', 'comp-meta-k', 'MS 408 Folio Pair'));
            pairCell.appendChild(createEl('div', 'comp-meta-v', item.ms408Display));
            metaGrid.appendChild(regionCell);
            metaGrid.appendChild(dateCell);
            metaGrid.appendChild(pairCell);
            leftPane.appendChild(metaGrid);

            var sharedBox = createEl('div', 'comp-analysis-block');
            sharedBox.appendChild(createEl('div', 'comp-analysis-heading', 'Shared Codicological Motif'));
            sharedBox.appendChild(createEl('div', '', item.sharedMotif));
            leftPane.appendChild(sharedBox);

            var divBox = createEl('div', 'comp-analysis-block is-divergence');
            divBox.appendChild(createEl('div', 'comp-analysis-heading', 'Structural Divergence in MS 408'));
            divBox.appendChild(createEl('div', '', item.divergence));
            leftPane.appendChild(divBox);

            var tags = createEl('div', 'comp-tag-list');
            item.categories.forEach(function (catKey) {
                tags.appendChild(createEl('span', 'comp-cat-tag', CATEGORY_LABELS[catKey] || catKey));
            });
            leftPane.appendChild(tags);
            leftPane.appendChild(createEl('div', 'comp-source-line', 'Archival Source: ' + item.source));

            var rightPane = createEl('div', 'comp-pane-ms408');
            rightPane.appendChild(createEl('div', 'comp-pane-label', 'Beinecke MS 408 Paired Folio(s) - Click Plate to Zoom'));

            var gallery = createEl('div', 'comp-plate-gallery');
            item.plates.forEach(function (plate) {
                var fig = createEl('figure', 'comp-plate-figure');
                var thumbBtn = createEl('button', 'comp-plate-thumb-btn');
                thumbBtn.type = 'button';
                thumbBtn.setAttribute('aria-label', 'Inspect Beinecke MS 408 ' + plate.folio);
                thumbBtn.addEventListener('click', function () {
                    openPlateModal(item, plate);
                });

                var img = createEl('img', 'comp-plate-thumb-img');
                img.alt = 'Beinecke MS 408 ' + plate.folio;
                img.loading = 'lazy';
                img.src = getPlateSrc(plate, 'facsimile');
                img.addEventListener('error', function () {
                    if (img.getAttribute('data-fallback-applied')) return;
                    img.setAttribute('data-fallback-applied', '1');
                    img.src = plate.localSvg;
                });

                thumbBtn.appendChild(img);
                thumbBtn.appendChild(createEl('span', 'comp-plate-folio-tag', plate.folio));
                fig.appendChild(thumbBtn);

                var cap = createEl('figcaption', 'comp-plate-caption');
                cap.appendChild(createEl('span', '', plate.caption));
                fig.appendChild(cap);
                gallery.appendChild(fig);
            });
            rightPane.appendChild(gallery);

            if (item.sprite) {
                var spriteWrap = createEl('div', 'comp-sprite-strip');
                var spImg = createEl('img', 'comp-sprite-img');
                spImg.src = item.sprite.src;
                spImg.alt = item.sprite.alt;
                spriteWrap.appendChild(spImg);
                spriteWrap.appendChild(createEl('div', '', item.sprite.label));
                rightPane.appendChild(spriteWrap);
            }

            var primaryPlate = item.plates[0];
            var botEntry = state.botanicalData && state.botanicalData[primaryPlate.folio];
            if (botEntry && botEntry.binomial) {
                var botBox = createEl('div', 'comp-botanical-note');
                botBox.textContent = 'Botanical Index (' + primaryPlate.folio + '): ' + botEntry.binomial + (botEntry.common_name ? ' (' + botEntry.common_name + ')' : '');
                rightPane.appendChild(botBox);
            }

            var actionRow = createEl('div', 'comp-action-row');
            var inspectBtn = createEl('button', 'comp-btn-sm', 'Zoom & Inspect ' + primaryPlate.folio);
            inspectBtn.type = 'button';
            inspectBtn.addEventListener('click', function () {
                openPlateModal(item, primaryPlate);
            });
            actionRow.appendChild(inspectBtn);

            var transLink = createEl('a', 'comp-btn-sm comp-btn-primary', 'Open ' + primaryPlate.folio + ' Transcriptions');
            transLink.href = 'transcriptions.html?folio=' + encodeURIComponent(primaryPlate.transId);
            actionRow.appendChild(transLink);
            rightPane.appendChild(actionRow);

            split.appendChild(leftPane);
            split.appendChild(rightPane);
            card.appendChild(split);
            grid.appendChild(card);
        });
    }

    function renderMatrix() {
        var tbody = document.getElementById('compMatrixBody');
        if (!tbody) return;

        var items = getFilteredItems().slice();
        items.sort(function (a, b) {
            var va = a[state.sortCol];
            var vb = b[state.sortCol];
            if (typeof va === 'number' && typeof vb === 'number') {
                return state.sortDir === 'asc' ? va - vb : vb - va;
            }
            var sa = String(va || '').toLowerCase();
            var sb = String(vb || '').toLowerCase();
            if (sa < sb) return state.sortDir === 'asc' ? -1 : 1;
            if (sa > sb) return state.sortDir === 'asc' ? 1 : -1;
            return 0;
        });

        var sortBtns = document.querySelectorAll('.comp-sort-btn');
        for (var i = 0; i < sortBtns.length; i++) {
            var col = sortBtns[i].getAttribute('data-sort-col');
            sortBtns[i].classList.toggle('is-sorted', col === state.sortCol);
        }

        tbody.innerHTML = '';
        if (!items.length) {
            var emptyTr = document.createElement('tr');
            var emptyTd = document.createElement('td');
            emptyTd.colSpan = 7;
            emptyTd.textContent = 'No rows match the current comparanda filter.';
            emptyTr.appendChild(emptyTd);
            tbody.appendChild(emptyTr);
            return;
        }

        items.forEach(function (item) {
            var tr = document.createElement('tr');
            tr.className = 'comp-matrix-row' + (state.selectedId === item.id ? ' is-selected' : '');
            tr.addEventListener('click', function () {
                state.selectedId = item.id;
                renderAll();
                var target = document.getElementById('comp-card-' + item.id);
                if (target && typeof target.scrollIntoView === 'function') {
                    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });

            var tdTitle = document.createElement('td');
            var strongTitle = document.createElement('strong');
            strongTitle.textContent = item.title;
            tdTitle.appendChild(strongTitle);
            tdTitle.appendChild(document.createElement('br'));
            tdTitle.appendChild(createEl('span', '', item.shelfmark));

            var tdRegion = createEl('td', '', item.region);
            var tdDate = createEl('td', '', item.dateDisplay);
            var tdFolio = document.createElement('td');
            tdFolio.appendChild(createEl('span', 'comp-folio-pill', item.ms408Display));
            var tdShared = createEl('td', '', item.sharedMotif);
            var tdDiv = createEl('td', '', item.divergence);
            var tdSource = createEl('td', '', item.source);

            tr.appendChild(tdTitle);
            tr.appendChild(tdRegion);
            tr.appendChild(tdDate);
            tr.appendChild(tdFolio);
            tr.appendChild(tdShared);
            tr.appendChild(tdDiv);
            tr.appendChild(tdSource);
            tbody.appendChild(tr);
        });
    }

    function renderAll() {
        renderCards();
        renderMatrix();
    }

    function fetchJsonSafe(url) {
        if (typeof window.fetch !== 'function') {
            return Promise.resolve(null);
        }
        return window.fetch(url).then(function (resp) {
            if (!resp.ok) return null;
            return resp.json();
        }).catch(function () {
            return null;
        });
    }

    function initModalEvents() {
        var modal = document.getElementById('compModal');
        var closeBtn = document.getElementById('compModalCloseBtn');
        var srcBtn = document.getElementById('compModalSourceBtn');
        var zoomInBtn = document.getElementById('compZoomInBtn');
        var zoomOutBtn = document.getElementById('compZoomOutBtn');
        var zoomResetBtn = document.getElementById('compZoomResetBtn');
        var modalImg = document.getElementById('compModalImg');

        if (modalImg) {
            modalImg.addEventListener('error', function () {
                if (!state.modalPlate || modalImg.getAttribute('data-fallback-applied')) return;
                modalImg.setAttribute('data-fallback-applied', '1');
                modalImg.src = state.modalPlate.localSvg;
            });
        }
        if (closeBtn && modal) {
            closeBtn.addEventListener('click', function () {
                modal.classList.remove('open');
            });
        }
        if (modal) {
            modal.addEventListener('click', function (ev) {
                if (ev.target === modal) modal.classList.remove('open');
            });
        }
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape' && modal) {
                modal.classList.remove('open');
            }
        });
        if (srcBtn) {
            srcBtn.addEventListener('click', function () {
                state.modalMode = state.modalMode === 'facsimile' ? 'svg' : 'facsimile';
                updateModalView();
            });
        }
        if (zoomInBtn) {
            zoomInBtn.addEventListener('click', function () {
                state.modalZoom = Math.min(2.6, Math.round((state.modalZoom + 0.25) * 100) / 100);
                updateModalView();
            });
        }
        if (zoomOutBtn) {
            zoomOutBtn.addEventListener('click', function () {
                state.modalZoom = Math.max(0.75, Math.round((state.modalZoom - 0.25) * 100) / 100);
                updateModalView();
            });
        }
        if (zoomResetBtn) {
            zoomResetBtn.addEventListener('click', function () {
                state.modalZoom = 1;
                updateModalView();
            });
        }
    }

    function init() {
        var catBtns = document.querySelectorAll('[data-comp-cat]');
        for (var i = 0; i < catBtns.length; i++) {
            catBtns[i].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                state.cat = btn.getAttribute('data-comp-cat') || 'all';
                for (var j = 0; j < catBtns.length; j++) {
                    catBtns[j].classList.toggle('active', catBtns[j] === btn);
                }
                renderAll();
            });
        }

        var searchEl = document.getElementById('compSearchInput');
        if (searchEl) {
            searchEl.addEventListener('input', function (ev) {
                state.query = ev.target.value || '';
                renderAll();
            });
        }

        var sortBtns = document.querySelectorAll('[data-sort-col]');
        for (var s = 0; s < sortBtns.length; s++) {
            sortBtns[s].addEventListener('click', function (ev) {
                var col = ev.currentTarget.getAttribute('data-sort-col') || 'dateSort';
                if (state.sortCol === col) {
                    state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
                } else {
                    state.sortCol = col;
                    state.sortDir = 'asc';
                }
                renderMatrix();
            });
        }

        initModalEvents();
        renderAll();

        Promise.all([
            fetchJsonSafe('data/folio_images.json'),
            fetchJsonSafe('data/botanical_data.json')
        ]).then(function (results) {
            if (results[0] && typeof results[0] === 'object') {
                state.folioImages = results[0];
            } else if (window.FOLIO_IMAGES && typeof window.FOLIO_IMAGES === 'object') {
                state.folioImages = window.FOLIO_IMAGES;
            }
            if (results[1] && typeof results[1] === 'object') {
                state.botanicalData = results[1];
            } else if (window.BOTANICAL_DATA && typeof window.BOTANICAL_DATA === 'object') {
                state.botanicalData = window.BOTANICAL_DATA;
            }
            renderAll();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
