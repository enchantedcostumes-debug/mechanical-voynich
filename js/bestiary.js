/* THE MECHANICAL VOYNICH - SECTION VIII: MARGINALIA & BESTIARY INVENTORY */
(function () {
    'use strict';

    var PLATES = [
        {
            id: 'f25v',
            folio: 'f25v',
            folioKey: '25v',
            localSvg: '25v.svg',
            category: 'creatures',
            catLabel: 'Creature / Marginalia',
            title: 'The Leaf-Chewing Dragon ("Devil Guy")',
            animClass: 'anim-dragon',
            fx: '72%',
            fy: '78%',
            fscale: '2.15',
            desc: 'Small quadruped reptilian/horned beast biting the lower-right Bistorta leaf. Rendered in the same iron-gall ink and ochre-verdigris palette as the botanical stem.'
        },
        {
            id: 'f73r',
            folio: 'f73r',
            folioKey: '73r',
            localSvg: '73r.svg',
            category: 'zodiac',
            catLabel: 'Zodiac Medallion · Scorpio',
            title: 'Scorpio Spiky Lizard-Dragon',
            animClass: 'anim-dragon',
            fx: '50%',
            fy: '52%',
            fscale: '2.0',
            desc: 'Central Scorpio medallion drawn as a four-legged spiky lizard/dragon with a curled tail and arched neck.'
        },
        {
            id: 'f73v',
            folio: 'f73v',
            folioKey: '73v',
            localSvg: '73v.svg',
            category: 'zodiac',
            catLabel: 'Zodiac Medallion · Sagittarius',
            title: 'Northern Italian Crossbowman',
            animClass: 'anim-archer',
            fx: '50%',
            fy: '50%',
            fscale: '2.05',
            desc: 'Sagittarius represented as an archer wearing a belted tunic and pointed hat aiming a bow or crossbow — a key 15th-century Northern Italian iconographic clue.'
        },
        {
            id: 'f116v',
            folio: 'f116v',
            folioKey: '116v',
            localSvg: '116v.svg',
            category: 'creatures',
            catLabel: 'Closing Folio Marginalia',
            title: 'Goat Sketch, Tiny Figure & Michiton Script',
            animClass: 'anim-marginalia',
            fx: '38%',
            fy: '34%',
            fscale: '1.75',
            desc: 'Final folio carrying three closing European-script lines ("michiton oladabas...") beside a rough four-legged horned animal and a diminutive human figure.'
        },
        {
            id: 'f66r',
            folio: 'f66r',
            folioKey: '66r',
            localSvg: '66r.svg',
            category: 'creatures',
            catLabel: 'Marginal Figure & Key',
            title: 'Standing Nude Figure & Vertical Key Column',
            animClass: 'anim-marginalia',
            fx: '20%',
            fy: '34%',
            fscale: '1.85',
            desc: 'Left margin hosts a small standing human figure near a column of single isolated glyphs indexing paragraphs.'
        },
        {
            id: 'f49v',
            folio: 'f49v',
            folioKey: '49v',
            localSvg: '49v.svg',
            category: 'creatures',
            catLabel: 'Cipher Key Column',
            title: 'Twenty-Six Isolated Marginal Key Symbols',
            animClass: 'anim-marginalia',
            fx: '18%',
            fy: '50%',
            fscale: '1.75',
            desc: 'Vertical marginal alphabet/key sequence running down the outer gutter beside densely justified blocks of text.'
        },
        {
            id: 'f17r',
            folio: 'f17r',
            folioKey: '17r',
            localSvg: '17r.svg',
            category: 'creatures',
            catLabel: 'Marginalia Note',
            title: 'Upper-Margin Fifteenth-Century Script Note',
            animClass: 'anim-marginalia',
            fx: '45%',
            fy: '16%',
            fscale: '1.95',
            desc: 'Faint Latin-script trial words inscribed along the upper parchment edge above the herbal illustration.'
        },
        {
            id: 'f67r',
            folio: 'f67r',
            folioKey: '67r',
            localSvg: '67r.svg',
            category: 'celestial',
            catLabel: 'Astronomical Wheel',
            title: 'Anthropomorphic Solar Face Medallion',
            animClass: 'anim-solar',
            fx: '50%',
            fy: '50%',
            fscale: '1.65',
            desc: 'Central golden sun face surrounded by radiating spokes, stars, and radial bands of Voynich astrological labels.'
        },
        {
            id: 'f67v',
            folio: 'f67v',
            folioKey: '67v',
            localSvg: '67v.svg',
            category: 'celestial',
            catLabel: 'Astronomical Diagram',
            title: 'Watching Sun & Lunar Eclipse Rosettes',
            animClass: 'anim-solar',
            fx: '50%',
            fy: '50%',
            fscale: '1.6',
            desc: 'Multi-rayed solar hub paired with dark lunar quadrants and ring labels.'
        },
        {
            id: 'f68r',
            folio: 'f68r',
            folioKey: '68r',
            localSvg: '68r.svg',
            category: 'celestial',
            catLabel: 'Cosmological Diagram',
            title: 'Smiling Sun Face & Starry Sector Wheel',
            animClass: 'anim-solar',
            fx: '48%',
            fy: '48%',
            fscale: '1.65',
            desc: 'Humanoid facial features centered inside an octagonal/circular star-field schematic.'
        },
        {
            id: 'f68v',
            folio: 'f68v',
            folioKey: '68v',
            localSvg: '68v.svg',
            category: 'celestial',
            catLabel: 'Astronomical / Pleiades Wheel',
            title: 'Crescent Moon Face & Radial Sectors',
            animClass: 'anim-solar',
            fx: '50%',
            fy: '50%',
            fscale: '1.6',
            desc: 'Profiled lunar crescent face anchors four cardinal star wedges across the folio.'
        },
        {
            id: 'f70v2',
            folio: 'f70v2',
            folioKey: '70v (part)',
            localSvg: '70v_(part).svg',
            category: 'zodiac',
            catLabel: 'Zodiac Medallion · Pisces',
            title: 'Twin Tethered Fish (Pisces)',
            animClass: 'anim-zodiac',
            fx: '50%',
            fy: '50%',
            fscale: '1.55',
            desc: 'Two fish joined at the mouth by a cord inside the opening zodiac medallion ring surrounded by nymphs in barrels.'
        },
        {
            id: 'f71r',
            folio: 'f71r',
            folioKey: '71r',
            localSvg: '71r.svg',
            category: 'zodiac',
            catLabel: 'Zodiac Medallion · Aries',
            title: 'Grazing Ram Medallion (Aries)',
            animClass: 'anim-zodiac',
            fx: '50%',
            fy: '50%',
            fscale: '1.55',
            desc: 'Central horned ram ringed by concentric bands of thirty stars and thirty marginal female figures.'
        },
        {
            id: 'f71v-72r',
            folio: 'f71v-72r',
            folioKey: '71v and 72r',
            localSvg: '71v_and_72r.svg',
            category: 'zodiac',
            catLabel: 'Zodiac Foldout · Taurus, Gemini, Cancer',
            title: 'Bulls, Embracing Twins & Twin Crayfish',
            animClass: 'anim-zodiac',
            fx: '50%',
            fy: '50%',
            fscale: '1.45',
            desc: 'Unfolding bifolio uniting Taurus bulls, intertwined Gemini twins holding hands, and Cancer twin crayfish.'
        },
        {
            id: 'f72v',
            folio: 'f72v',
            folioKey: '72v (part)',
            localSvg: '72v_(part).svg',
            category: 'zodiac',
            catLabel: 'Zodiac Sequence · Leo, Virgo, Libra',
            title: 'Tufted-Tail Lion, Maiden & Balance Scales',
            animClass: 'anim-zodiac',
            fx: '50%',
            fy: '50%',
            fscale: '1.5',
            desc: 'Successive medallions depicting the Leo lion, Virgo figure, and paired Libra scale bearers.'
        },
        {
            id: 'f75r',
            folio: 'f75r',
            folioKey: '75r',
            localSvg: '75r.svg',
            category: 'balneo',
            catLabel: 'Balneological Plumbwork',
            title: 'Fountain Jets & Receiving Nymphs',
            animClass: 'anim-balneo',
            fx: '50%',
            fy: '55%',
            fscale: '1.6',
            desc: 'Green and amber mineral streams cascading from ribbed vaults into crowded basins of bathers.'
        },
        {
            id: 'f78r',
            folio: 'f78r',
            folioKey: '78r',
            localSvg: '78r.svg',
            category: 'balneo',
            catLabel: 'Balneological Header Source',
            title: 'Green-Pool Bathers & Conduit Pipes',
            animClass: 'anim-balneo',
            fx: '50%',
            fy: '25%',
            fscale: '1.7',
            desc: 'Original source illustration of the site masthead banner: interlocking figures wading in an emerald bath under vertical streams.'
        },
        {
            id: 'f79v',
            folio: 'f79v',
            folioKey: '79v',
            localSvg: '79v.svg',
            category: 'balneo',
            catLabel: 'Balneological Role Figures',
            title: 'Crowned & Star-Bearing Bathers',
            animClass: 'anim-balneo',
            fx: '50%',
            fy: '55%',
            fscale: '1.6',
            desc: 'Marked bathers wearing headpieces or extending small rings, stars, and vessels across the basin hierarchy.'
        },
        {
            id: 'f80r',
            folio: 'f80r',
            folioKey: '80r',
            localSvg: '80r.svg',
            category: 'balneo',
            catLabel: 'Balneological Role Figures',
            title: 'Cross-Bearing & Vessel-Holding Figures',
            animClass: 'anim-balneo',
            fx: '48%',
            fy: '52%',
            fscale: '1.6',
            desc: 'Distinctive iconographic attributes (small crosses and hand-held containers) embedded along fluid channels.'
        },
        {
            id: 'f82r',
            folio: 'f82r',
            folioKey: '82r',
            localSvg: '82r.svg',
            category: 'balneo',
            catLabel: 'Solar-Balneo Synthesis',
            title: 'Radiant Sun-Face Conduit & Ring-Bearer',
            animClass: 'anim-solar',
            fx: '50%',
            fy: '52%',
            fscale: '1.65',
            desc: 'Rare union of astronomical emblem and balneology: a smiling radiant sun face presiding above lower tub bathers.'
        },
        {
            id: 'f85v-86r',
            folio: 'f85v-86r',
            folioKey: '85v and 86r (foldout)',
            localSvg: '85v_and_86r_(foldout).svg',
            category: 'architecture',
            catLabel: 'Cosmological Nine-Rosette Foldout',
            title: 'Ghibelline Swallowtail Castles & Conduits',
            animClass: 'anim-rosette',
            fx: '50%',
            fy: '50%',
            fscale: '1.45',
            desc: 'Six-panel monumental foldout joining nine cosmic rosettes with swallowtail Ghibelline battlements, towers, volcanoes, and aqueduct tubes.'
        }
    ];

    var state = {
        cat: 'all',
        query: '',
        animateAll: false,
        animatedIds: {},
        modalPlate: null,
        modalMode: 'facsimile'
    };

    function getPlateImageUrl(plate, mode) {
        if (mode === 'svg') {
            return 'assets/images/' + plate.localSvg;
        }
        var fi = window.FOLIO_IMAGES || {};
        if (fi[plate.folioKey]) {
            return fi[plate.folioKey];
        }
        return 'assets/images/' + plate.localSvg;
    }

    function renderGrid() {
        var grid = document.getElementById('bestiaryGrid');
        if (!grid) return;
        grid.classList.toggle('animate-all', state.animateAll);

        var q = (state.query || '').trim().toLowerCase();
        var filtered = PLATES.filter(function (p) {
            if (state.cat !== 'all' && p.category !== state.cat) return false;
            if (!q) return true;
            return (
                p.folio.toLowerCase().indexOf(q) !== -1 ||
                p.title.toLowerCase().indexOf(q) !== -1 ||
                p.catLabel.toLowerCase().indexOf(q) !== -1 ||
                p.desc.toLowerCase().indexOf(q) !== -1
            );
        });

        var countEl = document.getElementById('bestiaryCountBadge');
        if (countEl) {
            countEl.textContent = filtered.length + ' of ' + PLATES.length + ' Non-Botanical Plates';
        }

        if (!filtered.length) {
            grid.innerHTML = '<div style="padding:2rem; color:var(--ink-muted); border:1px solid var(--vellum-border); background:var(--vellum-plate);">No matching non-botanical characters found.</div>';
            return;
        }

        grid.innerHTML = '';
        filtered.forEach(function (plate) {
            var isCardAnim = Boolean(state.animatedIds[plate.id]);
            var card = document.createElement('article');
            card.className = 'bestiary-card' + (isCardAnim ? ' is-animated' : '');
            card.setAttribute('data-cat', plate.category);

            var stage = document.createElement('div');
            stage.className = 'bestiary-stage';
            stage.title = 'Click to inspect full Beinecke plate';
            stage.addEventListener('click', function () {
                openPlateModal(plate);
            });

            var img = document.createElement('img');
            img.className = 'bestiary-stage-img ' + plate.animClass;
            img.alt = plate.title + ' (' + plate.folio + ')';
            img.loading = 'lazy';
            img.style.setProperty('--fx', plate.fx);
            img.style.setProperty('--fy', plate.fy);
            img.style.setProperty('--fscale', plate.fscale);
            img.src = getPlateImageUrl(plate, 'facsimile');
            img.addEventListener('error', function () {
                if (img.getAttribute('data-fallback-applied')) return;
                img.setAttribute('data-fallback-applied', '1');
                img.src = 'assets/images/' + plate.localSvg;
            });

            var ring = document.createElement('div');
            ring.className = 'bestiary-kinetic-ring';
            ring.style.setProperty('--fx', plate.fx);
            ring.style.setProperty('--fy', plate.fy);

            var badge = document.createElement('span');
            badge.className = 'bestiary-stage-badge';
            badge.textContent = plate.folio;

            stage.appendChild(img);
            stage.appendChild(ring);
            stage.appendChild(badge);

            var body = document.createElement('div');
            body.className = 'bestiary-body';

            var metaRow = document.createElement('div');
            metaRow.className = 'bestiary-meta-row';
            metaRow.textContent = plate.catLabel;

            var titleEl = document.createElement('h3');
            titleEl.className = 'bestiary-card-title';
            titleEl.textContent = plate.title;

            var descEl = document.createElement('p');
            descEl.className = 'bestiary-card-desc';
            descEl.textContent = plate.desc;

            var actions = document.createElement('div');
            actions.className = 'bestiary-actions';

            var animBtn = document.createElement('button');
            animBtn.type = 'button';
            animBtn.className = 'bestiary-btn-sm' + ((state.animateAll || isCardAnim) ? ' is-active' : '');
            animBtn.textContent = (state.animateAll || isCardAnim) ? 'Kinetic Active' : 'Animate Plate';
            animBtn.addEventListener('click', function () {
                state.animatedIds[plate.id] = !state.animatedIds[plate.id];
                renderGrid();
            });

            var inspectBtn = document.createElement('button');
            inspectBtn.type = 'button';
            inspectBtn.className = 'bestiary-btn-sm';
            inspectBtn.textContent = 'Inspect Full Folio';
            inspectBtn.addEventListener('click', function () {
                openPlateModal(plate);
            });

            actions.appendChild(animBtn);
            actions.appendChild(inspectBtn);

            body.appendChild(metaRow);
            body.appendChild(titleEl);
            body.appendChild(descEl);
            body.appendChild(actions);

            card.appendChild(stage);
            card.appendChild(body);
            grid.appendChild(card);
        });
    }

    function openPlateModal(plate) {
        state.modalPlate = plate;
        state.modalMode = 'facsimile';
        var modal = document.getElementById('bestiaryModal');
        if (!modal) return;
        updateModalView();
        modal.classList.add('open');
    }

    function updateModalView() {
        var plate = state.modalPlate;
        if (!plate) return;
        var title = document.getElementById('bestiaryModalTitle');
        var caption = document.getElementById('bestiaryModalCaption');
        var img = document.getElementById('bestiaryModalImg');
        var toggleBtn = document.getElementById('bestiaryModalSourceBtn');

        if (title) title.textContent = plate.folio + ' — ' + plate.title;
        if (caption) caption.textContent = plate.catLabel + ' · ' + plate.desc;
        if (img) {
            img.removeAttribute('data-fallback-applied');
            img.src = getPlateImageUrl(plate, state.modalMode);
            img.alt = plate.title;
        }
        if (toggleBtn) {
            toggleBtn.textContent = state.modalMode === 'facsimile' ? 'Switch to Vector SVG' : 'Switch to Color Facsimile';
        }
    }

    function initBestiary() {
        var filterBtns = document.querySelectorAll('[data-bestiary-cat]');
        for (var i = 0; i < filterBtns.length; i++) {
            filterBtns[i].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                state.cat = btn.getAttribute('data-bestiary-cat') || 'all';
                for (var j = 0; j < filterBtns.length; j++) {
                    filterBtns[j].classList.remove('active');
                }
                btn.classList.add('active');
                renderGrid();
            });
        }

        var searchEl = document.getElementById('bestiarySearchInput');
        if (searchEl) {
            searchEl.addEventListener('input', function (ev) {
                state.query = ev.target.value || '';
                renderGrid();
            });
        }

        var animAllBtn = document.getElementById('bestiaryAnimateAllBtn');
        if (animAllBtn) {
            animAllBtn.addEventListener('click', function () {
                state.animateAll = !state.animateAll;
                animAllBtn.classList.toggle('is-active', state.animateAll);
                animAllBtn.textContent = state.animateAll ? 'Pause All Animations' : 'Animate All Plates';
                renderGrid();
            });
        }

        var modal = document.getElementById('bestiaryModal');
        var closeBtn = document.getElementById('bestiaryModalCloseBtn');
        var sourceBtn = document.getElementById('bestiaryModalSourceBtn');
        var modalImg = document.getElementById('bestiaryModalImg');

        if (modalImg) {
            modalImg.addEventListener('error', function () {
                if (!state.modalPlate || modalImg.getAttribute('data-fallback-applied')) return;
                modalImg.setAttribute('data-fallback-applied', '1');
                modalImg.src = 'assets/images/' + state.modalPlate.localSvg;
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
        if (sourceBtn) {
            sourceBtn.addEventListener('click', function () {
                state.modalMode = state.modalMode === 'facsimile' ? 'svg' : 'facsimile';
                updateModalView();
            });
        }
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape' && modal) {
                modal.classList.remove('open');
            }
        });

        var celCanvas = document.getElementById('mvDragonCelCanvas');
        var studioCanvas = document.getElementById('mvDragonStudioCanvas');
        var celCtrl = null;
        var studioCtrl = null;
        if (celCanvas && window.Voynich2D && typeof window.Voynich2D.mountDragonCelStudio === 'function') {
            celCtrl = window.Voynich2D.mountDragonCelStudio(celCanvas);
        }
        if (studioCanvas && window.Voynich3D && typeof window.Voynich3D.mountDragonStudio === 'function') {
            studioCtrl = window.Voynich3D.mountDragonStudio(studioCanvas);
        }
        var engineBtns = document.querySelectorAll('[data-studio-engine]');
        var controls2d = document.getElementById('mvStudioControls2D');
        var controls3d = document.getElementById('mvStudioControls3D');
        for (var eb = 0; eb < engineBtns.length; eb++) {
            engineBtns[eb].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                var eng = btn.getAttribute('data-studio-engine') || '2d';
                for (var k = 0; k < engineBtns.length; k++) {
                    engineBtns[k].classList.toggle('active', engineBtns[k] === btn);
                }
                if (celCanvas) celCanvas.classList.toggle('mv-studio-canvas-hidden', eng !== '2d');
                if (studioCanvas) studioCanvas.classList.toggle('mv-studio-canvas-hidden', eng !== '3d');
                if (controls2d) controls2d.classList.toggle('mv-studio-canvas-hidden', eng !== '2d');
                if (controls3d) controls3d.classList.toggle('mv-studio-canvas-hidden', eng !== '3d');
            });
        }
        var castBtns = document.querySelectorAll('[data-cel-char]');
        for (var cb = 0; cb < castBtns.length; cb++) {
            castBtns[cb].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                var cid = btn.getAttribute('data-cel-char') || 'f25v';
                for (var k = 0; k < castBtns.length; k++) {
                    castBtns[k].classList.toggle('active', castBtns[k] === btn);
                }
                if (celCtrl) {
                    celCtrl.setCharacter(cid);
                }
            });
        }
        var celActBtns = document.querySelectorAll('[data-cel-action]');
        for (var ca = 0; ca < celActBtns.length; ca++) {
            celActBtns[ca].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                var act = btn.getAttribute('data-cel-action') || 'walk';
                if (act === 'step') {
                    if (celCtrl) celCtrl.stepFrame();
                    return;
                }
                for (var k = 0; k < celActBtns.length; k++) {
                    if (celActBtns[k].getAttribute('data-cel-action') !== 'step') {
                        celActBtns[k].classList.toggle('active', celActBtns[k] === btn);
                    }
                }
                if (celCtrl) {
                    celCtrl.setMode(act);
                }
            });
        }
        var actionBtns = document.querySelectorAll('[data-studio-action]');
        for (var a = 0; a < actionBtns.length; a++) {
            actionBtns[a].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                var act = btn.getAttribute('data-studio-action') || 'walk';
                for (var k = 0; k < actionBtns.length; k++) {
                    actionBtns[k].classList.toggle('active', actionBtns[k] === btn);
                }
                if (studioCtrl) {
                    studioCtrl.setAction(act);
                }
            });
        }
        var modeBtns = document.querySelectorAll('[data-studio-mode]');
        for (var m = 0; m < modeBtns.length; m++) {
            modeBtns[m].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                var mode = parseInt(btn.getAttribute('data-studio-mode') || '0', 10);
                for (var k = 0; k < modeBtns.length; k++) {
                    modeBtns[k].classList.toggle('active', modeBtns[k] === btn);
                }
                if (studioCtrl) {
                    studioCtrl.setShadingMode(mode);
                }
            });
        }
        var refBtn = document.getElementById('mvStudioInspectF25v');
        if (refBtn) {
            refBtn.addEventListener('click', function () {
                for (var p = 0; p < PLATES.length; p++) {
                    if (PLATES[p].id === 'f25v') {
                        openPlateModal(PLATES[p]);
                        break;
                    }
                }
            });
        }

        renderGrid();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBestiary);
    } else {
        initBestiary();
    }
})();
