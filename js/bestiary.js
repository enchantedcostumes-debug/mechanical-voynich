/* THE MECHANICAL VOYNICH - SECTION VIII: 84-EDITION BESTIARY, ANIMATED PLATES & STOREFRONT */
(function () {
    'use strict';

    var SCHOLARLY_NOTES = {
        codex_gigas_devil: 'Comparative full-length horned devil from Codex Gigas f. 290r (c. 1230, National Library of Sweden), paired as medieval demonological comparandum.',
        f25v: 'Small quadruped reptilian dragon biting the lower-right Bistorta leaf on Beinecke MS 408 f25v in matching iron-gall ink and ochre-verdigris wash.',
        f25v_black_devil: 'Dark-obsidian colorway extraction of the f25v horned dragon paired with iron-gall outline contrast.',
        f73r: 'Central Scorpio medallion drawn as a four-legged spiky lizard with curled tail and arched neck on f73r.',
        f73v: 'Sagittarius represented as an archer wearing a belted tunic and pointed hat aiming a bow or crossbow on f73v.',
        f116v: 'Final folio carrying three closing European-script lines ("michiton oladabas...") beside a rough horned goat and diminutive figure.',
        f66r: 'Left margin hosts a small standing human figure beside a vertical index column of single isolated glyphs.',
        f70v1: 'Green-backed horned ram grazing beside "abril", ringed by 15 clothed barrel nymphs (5 inner + 10 outer).',
        f70v2: 'Two scaled fish joined by a cord inside the opening Pisces zodiac medallion ring ("marz").',
        f71r: 'Cream horned ram with verdigris sprig ringed by concentric bands of 15 clothed barrel nymphs.',
        f71v: 'Opening Taurus panel featuring the pale rose-ochre horned bull chewing a leaf tuft inside a 15-nymph wheel.',
        f72r1: 'Vermilion-crimson Taurus bull holding a green herb tuft inside the f71v-f72r Zodiac foldout.',
        f72r2: 'Paired Gemini figures standing side-by-side inside the f71v-f72r Zodiac foldout ring.',
        f72r3: 'Crimson Cancer crustaceans anchoring the far-right foldout wheel on f71v-f72r.',
        f72v1: 'Libra balance-scales maiden positioned inside the bare-nymph outer Zodiac wheel on f72v1.',
        f72v2: 'Virgo maiden positioned inside the f72v2 Zodiac outer foldout ring with 30 unclad bathers.',
        f72v3: 'Golden-ochre tufted-tail Leo lion anchoring the left outer gatefold panel of f72v.',
        f75r: 'Green and amber mineral streams cascading from ribbed vaults into crowded bath basins on f75r.',
        f78r: 'Primary masthead plate depicting bathing figures beneath green mineral conduits on f78r.',
        f79v: 'Emerald pool basin hosting a speckled-tail mermaid alongside four distinct quadrupeds (spotted fox, white hound, curled pup, crimson badger).',
        f80r: 'Iconographic bathers carrying crosses and vessels along connected Quire 13 fluid channels on f80r.',
        f80v: 'Hunched striped ochre badger-like beast perched on a scalloped wave/cloud in the left margin of f80v.',
        f82r: 'Smiling radiant solar face feeding curved mineral channels above wading ring-bearers on f82r.',
        f84v: 'Solar cross-medallion maiden integrated within the closing Quire 13 balneological leaf f84v.',
        f67r: 'Central golden solar face surrounded by radiating spokes, stars, and radial bands of Voynichese labels.',
        f67v: 'Multi-rayed solar hub paired with dark lunar quadrants and concentric script rings.',
        f68r: 'Smiling solar face centered inside an octagonal/circular star-field astronomical wheel.',
        f68v: 'Profiled lunar crescent face anchoring four cardinal star-field quadrants.',
        f17r: 'Faint Latin-script trial words inscribed along the upper parchment edge above the herbal illustration.',
        f49v: 'Vertical marginal key sequence of 26 isolated glyphs indexing justified text paragraphs.',
        'f85v-86r': 'Six-panel monumental foldout joining nine cosmic rosettes with swallowtail Ghibelline battlements, towers, and aqueduct tubes.'
    };

    var COMPOSITE_FOLIO_MAP = {
        '69v': { folioKey: '69v and 70r', localSvg: '69v_and_70r.svg' },
        '70r': { folioKey: '69v and 70r', localSvg: '69v_and_70r.svg' },
        '70v': { folioKey: '70v (part)', localSvg: '70v_(part).svg' },
        '70v1': { folioKey: '70v (part)', localSvg: '70v_(part).svg' },
        '70v2': { folioKey: '70v (part)', localSvg: '70v_(part).svg' },
        '71v': { folioKey: '71v and 72r', localSvg: '71v_and_72r.svg' },
        '72r': { folioKey: '71v and 72r', localSvg: '71v_and_72r.svg' },
        '72r1': { folioKey: '71v and 72r', localSvg: '71v_and_72r.svg' },
        '72r2': { folioKey: '71v and 72r', localSvg: '71v_and_72r.svg' },
        '72r3': { folioKey: '71v and 72r', localSvg: '71v_and_72r.svg' },
        '72v': { folioKey: '72v (part)', localSvg: '72v_(part).svg' },
        '72v1': { folioKey: '72v (part)', localSvg: '72v_(part).svg' },
        '72v2': { folioKey: '72v (part)', localSvg: '72v_(part).svg' },
        '72v3': { folioKey: '72v (part)', localSvg: '72v_(part).svg' },
        '85v-86r': { folioKey: '85v and 86r (foldout)', localSvg: '85v_and_86r_(foldout).svg' }
    };

    var ARCHIVAL_FINDING_AIDS = [
        {
            id: 'f49v',
            folio_key: 'f49v',
            category: 'archival',
            category_label: 'Cipher Key Column',
            title: 'Twenty-Six Isolated Marginal Key Symbols (f49v)',
            folio: 'Beinecke MS 408 f49v',
            fx: '18%',
            fy: '50%',
            fscale: '1.75',
            animClass: 'anim-marginalia',
            localSvg: '49v.svg'
        },
        {
            id: 'f17r',
            folio_key: 'f17r',
            category: 'archival',
            category_label: 'Marginalia Note',
            title: 'Upper-Margin Fifteenth-Century Script Note (f17r)',
            folio: 'Beinecke MS 408 f17r',
            fx: '45%',
            fy: '16%',
            fscale: '1.95',
            animClass: 'anim-marginalia',
            localSvg: '17r.svg'
        },
        {
            id: 'f85v-86r',
            folio_key: 'f85v-86r',
            category: 'archival',
            category_label: 'Nine-Rosette Foldout',
            title: 'Ghibelline Swallowtail Castles & Conduits (f85v-f86r)',
            folio: 'Beinecke MS 408 f85v-f86r',
            fx: '50%',
            fy: '50%',
            fscale: '1.45',
            animClass: 'anim-rosette',
            localSvg: '85v_and_86r_(foldout).svg'
        }
    ];

    /* Product listing cards stay static (replaced legacy anim-dragon hover/strip playback; audition animations in #mvDragonStudioCard). */
    var ACADEMIC_DEPT_EDITIONS = {
        crypto_math: {
            editionIds: { f49v: 1, f17r: 1, 'f85v-86r': 1, f66r: 1, f25v: 1, f25v_black_devil: 1, codex_gigas_devil: 1, f67r_sun_face: 1, f67v_sun_face: 1 },
            categories: {}
        },
        botany_med: {
            editionIds: { f75r: 1, f78r: 1, f79v_mermaid: 1, f80r: 1, f82r: 1, f84v: 1 },
            categories: { botanical: 1 }
        },
        history_classics: {
            editionIds: { codex_gigas_devil: 1, f25v: 1, f25v_black_devil: 1, f73r: 1, f73v: 1, f79v_mermaid: 1, f116v: 1, f49v: 1, f17r: 1, 'f85v-86r': 1 },
            categories: {}
        },
        astro_physics: {
            editionIds: { f67r_sun_face: 1, f67v_sun_face: 1, f68r_sun_face: 1, f68v_moon_face: 1, f70v1: 1, f70v2: 1, f71r: 1, f71v: 1, f72r1: 1, f72r2: 1, f72r3: 1, f72v1: 1, f72v2: 1, f72v3: 1, f73r: 1, f73v: 1 },
            categories: {}
        },
        under_40: {
            editionIds: { f25v: 1, codex_gigas_devil: 1, f49v: 1, f67r_sun_face: 1, f73r: 1, f79v_mermaid: 1, f93r_sunflower: 1, 'f85v-86r': 1 },
            categories: {}
        }
    };

    var state = {
        cat: 'all',
        dept: 'all',
        query: '',
        catalog: null,
        items: [],
        bundles: [],
        contradoSkus: [],
        atelierColorIdx: {},
        atelierLayoutMode: 'repeat',
        activeStudioId: 'f25v',
        modalPlate: null,
        modalMode: 'facsimile'
    };

    var DUAL_LAYOUT_MODES = {
        contrado_flax_linen_banner: 1,
        jacquard_woven_throw: 1,
        woven_area_rug: 1,
        custom_wallpaper: 1
    };

    function esc(s) {
        var d = document.createElement('div');
        d.textContent = s == null ? '' : String(s);
        return d.innerHTML;
    }

    function fmtMoney(cents) {
        return '$' + (Math.max(0, Number(cents) || 0) / 100).toFixed(2);
    }

    function resolveFolioInfo(item) {
        if (item.id === 'codex_gigas_devil') return null;
        if (item.localSvg) return { folioKey: item.folio_key.replace(/^f/, ''), localSvg: item.localSvg };
        var clean = String(item.folio_key || '').toLowerCase().replace(/^f/, '').trim();
        if (!clean) return null;
        if (COMPOSITE_FOLIO_MAP[clean]) return COMPOSITE_FOLIO_MAP[clean];
        return { folioKey: clean, localSvg: clean + '.svg' };
    }

    function getPlateImageUrl(plate, mode) {
        if (!plate || !plate.localSvg) return '';
        if (mode === 'svg') {
            return 'assets/images/' + plate.localSvg;
        }
        var fi = window.FOLIO_IMAGES || {};
        if (plate.folioKey && fi[plate.folioKey]) {
            return fi[plate.folioKey];
        }
        return 'assets/images/' + plate.localSvg;
    }

    function loadCatalogData() {
        if (window.MV_CART && typeof window.MV_CART.getCatalog === 'function') {
            return window.MV_CART.getCatalog();
        }
        return fetch('data/shop_catalog.json').then(function (r) {
            if (!r.ok) throw new Error('Catalog HTTP ' + r.status);
            return r.json();
        });
    }

    function getItemNote(item) {
        return SCHOLARLY_NOTES[item.id] || SCHOLARLY_NOTES[item.folio_key] || (item.folio + ' — ' + item.category_label + '. Available as unisex apparel, 4-frame curved mug wrap, vinyl sticker, and 300-DPI animation pack.');
    }

    function updateStudioSelection(assetId, shouldScroll) {
        var found = state.items.filter(function (it) { return it.id === assetId; })[0];
        if (!found) return;
        state.activeStudioId = found.id;
        if (window._mvBestiaryCelCtrl && typeof window._mvBestiaryCelCtrl.setCharacter === 'function') {
            window._mvBestiaryCelCtrl.setCharacter(found.id);
        }
        var sel = document.getElementById('mvStudioCelSelect');
        if (sel && sel.value !== found.id) sel.value = found.id;
        var castBtns = document.querySelectorAll('[data-cel-char]');
        for (var i = 0; i < castBtns.length; i++) {
            castBtns[i].classList.toggle('active', castBtns[i].getAttribute('data-cel-char') === found.id);
        }
        var refImg = document.getElementById('mvStudioRefImg');
        var refTitle = document.getElementById('mvStudioRefTitle');
        var refDesc = document.getElementById('mvStudioRefDesc');
        if (refImg) {
            refImg.src = found.idle_image || found.preview_image;
            refImg.alt = found.title;
        }
        if (refTitle) refTitle.textContent = found.title + ' (' + found.folio_key + ')';
        if (refDesc) refDesc.textContent = getItemNote(found);
        var fBtn = document.getElementById('mvStudioInspectF25v');
        if (fBtn) {
            fBtn.style.display = resolveFolioInfo(found) ? '' : 'none';
        }
        if (shouldScroll) {
            var card = document.getElementById('mvDragonStudioCard');
            if (card && card.scrollIntoView) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function openProductOptions(assetId, preferredMode) {
        if (window.MV_CART && typeof window.MV_CART.openProductModal === 'function') {
            window.MV_CART.openProductModal(assetId, preferredMode);
        }
    }

    function updateBestiaryGeoReadout() {
        var cSel = document.getElementById('mvBestiaryCountrySelect');
        var vSel = document.getElementById('mvBestiaryVariantSelect');
        var out = document.getElementById('mvBestiaryGeoReadout');
        if (!cSel || !vSel || !out) return;
        var cc = cSel.value || 'US';
        var vid = vSel.value || 'contrado_flax_linen_banner';
        var euSet = {
            GB: 1, UK: 1, IE: 1, FR: 1, DE: 1, IT: 1, ES: 1, NL: 1, BE: 1, PT: 1,
            AT: 1, PL: 1, SE: 1, DK: 1, FI: 1, NO: 1, CH: 1, CZ: 1, GR: 1, HU: 1, RO: 1, BG: 1
        };
        var contradoGlobal = {
            contrado_flax_linen_banner: 1,
            jacquard_woven_throw: 1,
            woven_area_rug: 1,
            custom_wallpaper: 1,
            contrado_silk_scarf: 1,
            contrado_silk_pocket_square: 1,
            contrado_silk_necktie: 1,
            contrado_fabric_yardage: 1,
            contrado_journal_pouch: 1,
            contrado_desk_mat: 1,
            contrado_fine_art_print: 1
        };
        if (vid === 'digital_single') {
            out.textContent = 'Shipping (' + cc + '): Delivered online after checkout (no physical shipment).';
            return;
        }
        if ((vid === 'jacquard_woven_throw' || vid === 'woven_area_rug' || vid === 'custom_wallpaper') && (cc === 'US' || cc === 'CA' || cc === 'MX')) {
            out.textContent = 'Shipping (' + cc + '): Woven / printed to order in US mill & studio hubs · Tracked North American courier.';
            return;
        }
        if (contradoGlobal[vid]) {
            if (cc === 'GB' || cc === 'UK') {
                out.textContent = 'Shipping (' + cc + '): Produced to order in London, UK · Domestic UK courier delivery.';
                return;
            }
            if (euSet[cc]) {
                out.textContent = 'Shipping (' + cc + '): Produced to order in London, UK · Ships to EU via tracked courier (EU import VAT/duties apply unless prepaid at checkout).';
                return;
            }
            out.textContent = 'Shipping (' + cc + '): Produced to order in London, UK · Ships via tracked international courier (import duties/taxes depend on destination rules).';
            return;
        }
        if (cc === 'GB' || cc === 'UK') {
            out.textContent = 'Shipping (' + cc + '): Routed to UK regional print fulfillment · Domestic UK courier delivery.';
            return;
        }
        if (euSet[cc]) {
            out.textContent = 'Shipping (' + cc + '): Routed to European regional print fulfillment · Intra-EU courier delivery (local VAT calculated at checkout).';
            return;
        }
        if (cc === 'US' || cc === 'CA' || cc === 'MX') {
            out.textContent = 'Shipping (' + cc + '): Routed to North American regional print fulfillment (shipping & applicable state/local tax calculated at checkout).';
            return;
        }
        out.textContent = 'Shipping (' + cc + '): Routed to regional print fulfillment (shipping & destination taxes calculated at checkout).';
    }

    function syncBestiaryProductTabs(selectedVal) {
        var tabBar = document.getElementById('mvBestiaryProductTabs');
        if (!tabBar) return;
        var norm = (selectedVal === 'contrado_silk_pocket_square') ? 'contrado_silk_scarf'
            : (selectedVal === 'contrado_journal_pouch') ? 'contrado_journal_pouch_journal'
            : selectedVal;
        var btns = tabBar.querySelectorAll('[data-atelier-fmt]');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('active', btns[i].getAttribute('data-atelier-fmt') === norm);
        }
    }

    function renderContradoAtelier() {
        var grid = document.getElementById('bestiaryContradoGrid');
        if (!grid || !state.contradoSkus.length) return;
        var vSel = document.getElementById('mvBestiaryVariantSelect');
        var selectedVid = (vSel && vSel.value) ? vSel.value : 'contrado_fine_art_print';
        syncBestiaryProductTabs(selectedVid);
        var checkoutVid = (selectedVid === 'contrado_journal_pouch_pouch' || selectedVid === 'contrado_journal_pouch_journal')
            ? 'contrado_journal_pouch'
            : selectedVid;
        var templates = (state.catalog && state.catalog.variant_templates) || [];
        var tplMap = {};
        for (var t = 0; t < templates.length; t++) {
            tplMap[templates[t].variant_id] = templates[t];
        }
        var fabricCompatibleModes = {
            contrado_fabric_yardage: 1,
            contrado_silk_necktie: 1,
            contrado_silk_scarf: 1,
            contrado_silk_pocket_square: 1,
            jacquard_woven_throw: 1,
            contrado_flax_linen_banner: 1,
            woven_area_rug: 1,
            custom_wallpaper: 1,
            contrado_journal_pouch: 1,
            contrado_desk_mat: 1,
            contrado_fine_art_print: 1
        };
        var isDualFormat = Boolean(DUAL_LAYOUT_MODES[checkoutVid]);
        var layoutWrap = document.getElementById('mvBestiaryLayoutWrap');
        if (layoutWrap) {
            layoutWrap.style.display = isDualFormat ? 'inline-flex' : 'none';
            var lBtns = layoutWrap.querySelectorAll('[data-atelier-layout]');
            for (var li = 0; li < lBtns.length; li++) {
                lBtns[li].classList.toggle('active', lBtns[li].getAttribute('data-atelier-layout') === state.atelierLayoutMode);
            }
        }
        var singleFallbackByVid = {
            jacquard_woven_throw: 'assets/fabrics/single_devil_throw.webp',
            woven_area_rug: 'assets/fabrics/single_devil_rug.webp',
            contrado_flax_linen_banner: 'assets/fabrics/single_devil_hanging.webp',
            custom_wallpaper: 'assets/fabrics/single_rosettes_f85v_wallpaper.webp'
        };

        grid.innerHTML = state.contradoSkus.map(function (cSku, idx) {
            var isFabric = Boolean(cSku.is_atelier_fabric);
            var activeVid = (isFabric && fabricCompatibleModes[checkoutVid]) ? checkoutVid : cSku.variant_id;
            var imgLookupKey = isFabric ? selectedVid : cSku.variant_id;
            var vTpl = tplMap[activeVid] || {};
            var activePriceCents = (activeVid === cSku.variant_id || !isFabric)
                ? cSku.price_cents
                : (vTpl.price_cents || cSku.price_cents);
            var activeSize = (activeVid === cSku.variant_id || !isFabric)
                ? (cSku.size || vTpl.default_size || '')
                : (vTpl.default_size || '');
            var activeLabel = isFabric ? (vTpl.label || 'Atelier Edition') : (cSku.title || 'Atelier Edition');
            if (isFabric && selectedVid === 'contrado_journal_pouch_pouch') {
                activeSize = 'Soft Velvet Zip Pouch';
                activePriceCents = 3200;
                activeLabel = 'Soft Velvet Zip Pouch';
            } else if (isFabric && selectedVid === 'contrado_journal_pouch_journal') {
                activeSize = 'A5 Hardcover Journal (80pp)';
                activePriceCents = 3600;
                activeLabel = 'Handbound A5 Satin Journal';
            }
            var cws = cSku.colorways || [];
            var cwIdx = state.atelierColorIdx[cSku.sku] || 0;
            if (cwIdx < 0 || cwIdx >= cws.length) cwIdx = 0;
            var activeCw = cws.length ? cws[cwIdx] : null;
            var cwProdMap = (activeCw && activeCw.product_images) || {};
            var skuProdMap = cSku.product_images || {};
            var basePreview = activeCw ? activeCw.preview_image : cSku.preview_image;
            var baseTiePreview = activeCw ? activeCw.tie_preview_image : cSku.tie_preview_image;
            var isSingleHero = Boolean(DUAL_LAYOUT_MODES[activeVid] && state.atelierLayoutMode === 'single');
            var activePreview = isSingleHero
                ? (cwProdMap[activeVid + '_single'] || skuProdMap[activeVid + '_single'] || singleFallbackByVid[activeVid] || basePreview)
                : (cwProdMap[imgLookupKey]
                    || cwProdMap[activeVid]
                    || skuProdMap[imgLookupKey]
                    || skuProdMap[activeVid]
                    || ((activeVid === 'contrado_silk_necktie' && baseTiePreview) ? baseTiePreview : basePreview));
            var imgStyle = (activeVid === 'contrado_fabric_yardage')
                ? 'width:100%; height:245px; object-fit:cover; background:#111318; border-radius:4px; display:block;'
                : 'width:100%; height:245px; object-fit:contain; background:#111318; border-radius:4px; display:block;';
            var metaLine = DUAL_LAYOUT_MODES[activeVid]
                ? ((isSingleHero ? 'Single Hero Image / Plate' : 'Seamless Pattern Repeat') + ' · ' + (cSku.repeat_note || cSku.substrates || ''))
                : (cSku.repeat_note || cSku.substrates || '');
            var swatchRowHtml = cws.length > 1
                ? ('<div style="margin-bottom:0.45rem;"><div style="font-size:0.74rem; font-weight:700; color:var(--ink); margin-bottom:0.25rem;">Ground Colorway: <span style="color:#8B261D;">' + esc(activeCw.label) + '</span></div><div class="mv-swatch-row">' +
                    cws.map(function (cw, cwi) {
                        return '<button type="button" class="mv-swatch' + (cwi === cwIdx ? ' active' : '') + '" data-atelier-cw="' + idx + '|' + cwi + '" title="' + esc(cw.label) + '" style="background:' + esc(cw.hex) + ';"></button>';
                    }).join('') + '</div></div>')
                : '';

            return [
                '<article style="background:var(--vellum-plate); border:1px solid var(--vellum-border-strong); border-top:3px solid #7A4B16; border-radius:4px; padding:0.95rem; display:flex; flex-direction:column;">',
                '  <div style="margin-bottom:0.7rem; border:1px solid var(--vellum-border-strong); border-radius:4px; overflow:hidden; background:#111318;">',
                '    <img src="' + esc(activePreview) + '" alt="' + esc(cSku.title) + ' — ' + esc(activeLabel) + '" loading="lazy" style="' + imgStyle + '">',
                '  </div>',
                '  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.22rem;">',
                '    <span style="font-family:JetBrains Mono,monospace; font-size:0.68rem; color:#7A4B16; font-weight:700; text-transform:uppercase;">' + esc(activeLabel) + '</span>',
                '    <span style="font-family:JetBrains Mono,monospace; font-size:0.66rem; background:var(--vellum-inset); color:#24476B; border:1px solid rgba(36,71,107,0.3); border-radius:3px; padding:0.08rem 0.36rem; font-weight:700;">' + esc(cSku.folio_key) + '</span>',
                '  </div>',
                '  <div style="font-family:Cinzel,serif; font-weight:700; color:var(--rubric); font-size:0.98rem; line-height:1.3;">' + esc(cSku.title) + '</div>',
                '  <div style="font-size:1.05rem; font-weight:700; color:var(--verdigris); margin:0.25rem 0 0.35rem;">' + fmtMoney(activePriceCents) + (activeSize ? (' <span style="font-size:0.78rem; color:var(--ink-muted); font-weight:500;">&middot; ' + esc(activeSize) + '</span>') : '') + '</div>',
                swatchRowHtml,
                '  <div style="font-family:JetBrains Mono,monospace; font-size:0.72rem; color:var(--azurite); margin-bottom:0.35rem;">' + esc(metaLine) + '</div>',
                '  <p style="font-size:0.84rem; color:var(--ink-muted); margin:0 0 0.8rem; flex:1;">' + esc(cSku.spec || '') + '</p>',
                '  <button type="button" class="bestiary-btn-primary" data-contrado-sku-idx="' + idx + '" style="background:#7A4B16; border-color:#5A350C; padding:0.5rem 0.85rem; font-size:0.8rem;">Add to Cart &mdash; ' + fmtMoney(activePriceCents) + '</button>',
                '</article>'
            ].join('');
        }).join('');

        var cwBtns = grid.querySelectorAll('[data-atelier-cw]');
        for (var ci = 0; ci < cwBtns.length; ci++) {
            cwBtns[ci].addEventListener('click', function () {
                var pair = String(this.getAttribute('data-atelier-cw') || '').split('|');
                var sIdx = Number(pair[0]);
                var cIdx = Number(pair[1]);
                var sObj = state.contradoSkus[sIdx];
                if (!sObj) return;
                state.atelierColorIdx[sObj.sku] = cIdx;
                renderContradoAtelier();
            });
        }

        var cBtns = grid.querySelectorAll('[data-contrado-sku-idx]');
        for (var i = 0; i < cBtns.length; i++) {
            cBtns[i].addEventListener('click', function () {
                var sObj = state.contradoSkus[Number(this.getAttribute('data-contrado-sku-idx'))];
                if (!sObj || !window.MV_CART) return;
                var curSel = document.getElementById('mvBestiaryVariantSelect');
                var curRawVid = (curSel && curSel.value) ? curSel.value : 'contrado_fine_art_print';
                var curVid = (curRawVid === 'contrado_journal_pouch_pouch' || curRawVid === 'contrado_journal_pouch_journal')
                    ? 'contrado_journal_pouch'
                    : curRawVid;
                var isFab = Boolean(sObj.is_atelier_fabric);
                var useVid = (isFab && fabricCompatibleModes[curVid]) ? curVid : sObj.variant_id;
                var imgKey = isFab ? curRawVid : sObj.variant_id;
                var useTpl = tplMap[useVid] || {};
                var usePrice = (useVid === sObj.variant_id || !isFab) ? sObj.price_cents : (useTpl.price_cents || sObj.price_cents);
                var useSize = (useVid === sObj.variant_id || !isFab) ? (sObj.size || useTpl.default_size || '') : (useTpl.default_size || '');
                if (isFab && curRawVid === 'contrado_journal_pouch_pouch') {
                    useSize = 'Soft Velvet Zip Pouch';
                    usePrice = 3200;
                } else if (isFab && curRawVid === 'contrado_journal_pouch_journal') {
                    useSize = 'A5 Hardcover Journal (80pp)';
                    usePrice = 3600;
                }
                var cws = sObj.colorways || [];
                var cwIdx = state.atelierColorIdx[sObj.sku] || 0;
                var cw = cws.length ? (cws[cwIdx] || cws[0]) : null;
                var cwMap = (cw && cw.product_images) || {};
                var skuMap = sObj.product_images || {};
                var baseImg = cw ? cw.preview_image : sObj.preview_image;
                var baseTie = cw ? cw.tie_preview_image : sObj.tie_preview_image;
                var useImg = cwMap[imgKey]
                    || cwMap[useVid]
                    || skuMap[imgKey]
                    || skuMap[useVid]
                    || ((useVid === 'contrado_silk_necktie' && baseTie) ? baseTie : baseImg);
                var useLayMode = DUAL_LAYOUT_MODES[useVid] ? state.atelierLayoutMode : 'repeat';
                var itemSku = useVid === sObj.variant_id ? sObj.sku : (sObj.sku + '-' + useVid);
                if (cw && cw.key) itemSku = itemSku + '-' + cw.key;
                if (DUAL_LAYOUT_MODES[useVid]) itemSku = itemSku + '-' + useLayMode;
                window.MV_CART.addItem({
                    sku: itemSku,
                    asset_id: sObj.id || sObj.sku,
                    folio_key: sObj.folio_key,
                    title: sObj.title,
                    variant_id: useVid,
                    variant_label: (useTpl.label || 'Atelier Edition') + (DUAL_LAYOUT_MODES[useVid] ? (' · ' + (useLayMode === 'single' ? 'Single Hero Image' : 'Seamless Pattern Repeat')) : ''),
                    layout_mode: useLayMode,
                    ground_color: cw ? cw.key : 'venetian_crimson',
                    color_key: cw ? cw.key : '',
                    color_label: cw ? cw.label : '',
                    size: useSize,
                    unit_price_cents: usePrice,
                    qty: 1,
                    preview_image: useImg,
                    fulfillment: 'contrado_helix_uk',
                    contrado_sku: itemSku
                });
                window.MV_CART.openDrawer();
            });
        }
    }

    function renderBundles() {
        var sec = document.getElementById('bestiaryBundlesSection');
        if (!sec || !state.bundles.length) return;
        var grid = document.getElementById('bestiaryBundlesGrid');
        if (!grid) return;
        grid.innerHTML = state.bundles.map(function (b, idx) {
            var feats = (b.formats || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
            return [
                '<article style="background:var(--vellum-plate); border:1px solid var(--vellum-border-strong); border-top:3px solid var(--rubric); border-radius:4px; padding:1rem; display:flex; flex-direction:column;">',
                '  <div style="display:flex; gap:0.75rem; align-items:center; margin-bottom:0.6rem;">',
                '    <img src="' + esc(b.preview_image) + '" alt="' + esc(b.title) + '" style="width:72px; height:72px; object-fit:contain; background:#1E1914; border-radius:4px; flex-shrink:0;">',
                '    <div>',
                '      <div style="font-family:Cinzel,serif; font-weight:700; color:var(--rubric); font-size:0.96rem;">' + esc(b.title) + '</div>',
                '      <div style="font-size:1.05rem; font-weight:700; color:var(--verdigris); margin-top:0.2rem;">' + fmtMoney(b.price_cents) + '</div>',
                '    </div>',
                '  </div>',
                '  <p style="font-size:0.86rem; color:var(--ink-muted); margin:0 0 0.45rem;">' + esc(b.subtitle) + '</p>',
                '  <ul style="margin:0 0 0.85rem; padding-left:1.1rem; font-size:0.84rem; color:var(--ink); flex:1;">' + feats + '</ul>',
                '  <button type="button" class="bestiary-btn-primary" data-bestiary-bundle="' + idx + '" style="padding:0.55rem 0.9rem; font-size:0.8rem;">Add Master Pack to Cart &mdash; ' + fmtMoney(b.price_cents) + '</button>',
                '</article>'
            ].join('');
        }).join('');

        var bBtns = grid.querySelectorAll('[data-bestiary-bundle]');
        for (var i = 0; i < bBtns.length; i++) {
            bBtns[i].addEventListener('click', function () {
                var b = state.bundles[Number(this.getAttribute('data-bestiary-bundle'))];
                if (!b || !window.MV_CART) return;
                window.MV_CART.addItem({
                    sku: b.sku,
                    title: b.title,
                    variant_id: 'bundle',
                    variant_label: b.asset_count + '-Asset Commercial Bundle',
                    unit_price_cents: b.price_cents,
                    qty: 1,
                    preview_image: b.preview_image,
                    fulfillment: b.fulfillment || 'digital_r2',
                    stripe_payment_link: b.stripe_payment_link || ''
                });
                window.MV_CART.openDrawer();
            });
        }
    }

    function renderGrid() {
        var grid = document.getElementById('bestiaryGrid');
        if (!grid) return;

        var q = (state.query || '').trim().toLowerCase();
        var filtered = [];

        if (state.cat === 'figure_keys') {
            filtered = state.items.filter(function (it) { return it.category === 'figure'; }).concat(ARCHIVAL_FINDING_AIDS);
        } else if (state.cat === 'curated') {
            filtered = state.items.filter(function (it) {
                return Boolean(it.mockups && it.mockups.tee_mockups && Object.keys(it.mockups.tee_mockups).length);
            });
        } else if (state.cat === 'all') {
            filtered = q ? state.items.concat(ARCHIVAL_FINDING_AIDS) : state.items.slice();
        } else {
            filtered = state.items.filter(function (it) { return it.category === state.cat; });
        }

        if (q) {
            filtered = filtered.filter(function (it) {
                var hay = [it.id, it.folio_key, it.folio, it.title, it.category_label, getItemNote(it)].join(' ').toLowerCase();
                return hay.indexOf(q) !== -1;
            });
        }
        if (state.dept && state.dept !== 'all') {
            var dRule = ACADEMIC_DEPT_EDITIONS[state.dept];
            if (dRule) {
                filtered = filtered.filter(function (it) {
                    return Boolean(dRule.editionIds[it.id] || dRule.editionIds[it.folio_key] || dRule.categories[it.category]);
                });
            }
        }

        var countEl = document.getElementById('bestiaryCountBadge');
        if (countEl) {
            countEl.textContent = filtered.length + ' of ' + state.items.length + ' Painted Editions';
        }

        if (!filtered.length) {
            grid.innerHTML = '<div style="padding:2rem; color:var(--ink-muted); border:1px solid var(--vellum-border); background:var(--vellum-plate);">No matching Bestiary or archival plates found.</div>';
            return;
        }

        grid.innerHTML = '';
        filtered.forEach(function (item) {
            var isArchival = item.category === 'archival';
            var folioInfo = resolveFolioInfo(item);
            var card = document.createElement('article');
            card.className = 'bestiary-card';
            card.setAttribute('data-cat', item.category);

            var stage = document.createElement('div');
            stage.className = isArchival ? 'bestiary-stage' : 'bestiary-stage bestiary-stage--cel';

            if (isArchival) {
                stage.title = 'Inspect full MS 408 folio plate';
                stage.addEventListener('click', function () {
                    openPlateModal({
                        id: item.id,
                        folio: item.folio_key,
                        folioKey: folioInfo ? folioInfo.folioKey : item.folio_key,
                        localSvg: item.localSvg,
                        title: item.title,
                        catLabel: item.category_label,
                        desc: getItemNote(item)
                    });
                });
                var aImg = document.createElement('img');
                aImg.className = 'bestiary-stage-img ' + (item.animClass || 'anim-marginalia');
                aImg.alt = item.title;
                aImg.loading = 'lazy';
                aImg.style.setProperty('--fx', item.fx || '50%');
                aImg.style.setProperty('--fy', item.fy || '50%');
                aImg.style.setProperty('--fscale', item.fscale || '1.5');
                aImg.src = getPlateImageUrl({ folioKey: folioInfo ? folioInfo.folioKey : '', localSvg: item.localSvg }, 'facsimile');
                aImg.addEventListener('error', function () {
                    if (aImg.getAttribute('data-fallback-applied')) return;
                    aImg.setAttribute('data-fallback-applied', '1');
                    aImg.src = 'assets/images/' + item.localSvg;
                });
                var ring = document.createElement('div');
                ring.className = 'bestiary-kinetic-ring';
                ring.style.setProperty('--fx', item.fx || '50%');
                ring.style.setProperty('--fy', item.fy || '50%');
                stage.appendChild(aImg);
                stage.appendChild(ring);
            } else {
                stage.title = 'Click for Tees, Mugs, Woven Wall Hangings, Real Silk, Fine-Art Paper & 300-DPI options';
                stage.addEventListener('click', function () {
                    openProductOptions(item.id);
                });
                var idleImg = document.createElement('img');
                idleImg.className = 'bestiary-cel-idle';
                idleImg.alt = item.title + ' (' + item.folio_key + ')';
                idleImg.loading = 'lazy';
                idleImg.src = item.idle_image || item.preview_image;
                stage.appendChild(idleImg);

                var pricePill = document.createElement('span');
                pricePill.className = 'bestiary-price-pill';
                var hasMerch = Boolean(item.mockups && item.mockups.tee_mockups && Object.keys(item.mockups.tee_mockups).length);
                pricePill.textContent = hasMerch ? 'Merch · Flax Linen · Silk · $4.50+' : 'Tee · Silk · Linen · Print · $4.50+';
                stage.appendChild(pricePill);
            }

            var badge = document.createElement('span');
            badge.className = 'bestiary-stage-badge';
            badge.textContent = item.folio_key;
            stage.appendChild(badge);

            var body = document.createElement('div');
            body.className = 'bestiary-body';

            var metaRow = document.createElement('div');
            metaRow.className = 'bestiary-meta-row';
            metaRow.textContent = item.category_label || item.category;

            var titleEl = document.createElement('h3');
            titleEl.className = 'bestiary-card-title';
            titleEl.textContent = item.title;

            var descEl = document.createElement('p');
            descEl.className = 'bestiary-card-desc';
            descEl.textContent = getItemNote(item);

            var actions = document.createElement('div');
            actions.className = 'bestiary-actions';
            actions.style.flexWrap = 'wrap';

            if (!isArchival) {
                var optBtn = document.createElement('button');
                optBtn.type = 'button';
                optBtn.className = 'bestiary-btn-primary';
                optBtn.textContent = 'Options & Cart ($4.50+)';
                optBtn.addEventListener('click', function () {
                    openProductOptions(item.id, state.dept === 'under_40' ? 'contrado_silk_pocket_square' : '');
                });
                actions.appendChild(optBtn);

                var studioBtn = document.createElement('button');
                studioBtn.type = 'button';
                studioBtn.className = 'bestiary-btn-sm';
                studioBtn.textContent = '2D Studio';
                studioBtn.addEventListener('click', function () {
                    updateStudioSelection(item.id, true);
                });
                actions.appendChild(studioBtn);
            }

            if (folioInfo) {
                var inspectBtn = document.createElement('button');
                inspectBtn.type = 'button';
                inspectBtn.className = 'bestiary-btn-sm';
                inspectBtn.textContent = isArchival ? 'Inspect Full Folio' : 'MS 408 Folio';
                inspectBtn.addEventListener('click', function () {
                    openPlateModal({
                        id: item.id,
                        folio: item.folio_key,
                        folioKey: folioInfo.folioKey,
                        localSvg: folioInfo.localSvg,
                        title: item.title,
                        catLabel: item.category_label || item.folio,
                        desc: getItemNote(item)
                    });
                });
                actions.appendChild(inspectBtn);
            }

            body.appendChild(metaRow);
            body.appendChild(titleEl);
            body.appendChild(descEl);
            body.appendChild(actions);

            card.appendChild(stage);
            card.appendChild(body);
            grid.appendChild(card);
        });
    }

    function renderAcademicGiftShelf() {
        var shelf = document.getElementById('bestiaryAcademicGiftShelf');
        if (!shelf) return;
        var guides = (state.catalog && state.catalog.academic_gift_guides) || {};
        var gSpec = guides[state.dept] || null;
        var skuMap = {};
        state.contradoSkus.forEach(function (s) { skuMap[s.sku] = s; });
        state.bundles.forEach(function (b) { skuMap[b.sku] = b; });
        var pickSkus = gSpec
            ? (gSpec.recommended_skus || [])
            : ['mv-gift-f25v-silk-pocket-square', 'mv-gift-f49v-cipher-journal', 'mv-gift-f85v-rosette-desk-mat', 'mv-bundle-scholar-gift-edition'];
        var cards = pickSkus.map(function (sk) {
            var obj = skuMap[sk];
            if (!obj) return '';
            return [
                '<div style="background:var(--vellum-inset); border:1px solid var(--vellum-border-strong); border-radius:4px; padding:0.55rem 0.7rem; display:flex; align-items:center; gap:0.65rem;">',
                '  <img src="' + esc(obj.preview_image) + '" alt="' + esc(obj.title) + '" loading="lazy" style="width:46px; height:46px; object-fit:contain; background:#14171F; border-radius:3px; flex-shrink:0;">',
                '  <div style="min-width:0; flex:1;">',
                '    <div style="font-family:Cinzel,serif; font-weight:700; color:var(--rubric); font-size:0.8rem; line-height:1.25;">' + esc(obj.title) + '</div>',
                '    <div style="font-size:0.78rem; font-weight:700; color:var(--verdigris);">' + fmtMoney(obj.price_cents) + (obj.size ? (' &middot; ' + esc(obj.size)) : '') + '</div>',
                '  </div>',
                '  <button type="button" class="bestiary-btn-primary mv-shelf-add-btn" data-shelf-sku="' + esc(obj.sku) + '" style="flex:0 0 auto; padding:0.32rem 0.62rem; font-size:0.74rem;">+ Add</button>',
                '</div>'
            ].join('');
        }).join('');
        var seedBar = (gSpec && gSpec.seed_kits && gSpec.seed_kits.length)
            ? '<div style="margin-top:0.5rem; display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;"><span style="font-family:JetBrains Mono,monospace; font-size:0.7rem; font-weight:700; color:var(--verdigris);">Partner Botanical Seed Kits:</span>' +
              gSpec.seed_kits.map(function (kk) {
                  return '<button type="button" data-mv-add-kit="' + esc(kk) + '" class="bestiary-btn-sm" style="border-color:var(--verdigris); color:var(--verdigris); font-weight:700;">+ ' + esc(kk.replace(/_/g, ' ')) + '</button>';
              }).join('') + '</div>'
            : '';
        shelf.innerHTML =
            (gSpec ? '<div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.5rem;">' + esc(gSpec.tagline) + '</div>' : '') +
            '<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:0.6rem;">' + cards + '</div>' +
            seedBar;

        var addBtns = shelf.querySelectorAll('.mv-shelf-add-btn');
        for (var ai = 0; ai < addBtns.length; ai++) {
            addBtns[ai].addEventListener('click', function () {
                var sk = this.getAttribute('data-shelf-sku') || '';
                var bObj = state.bundles.filter(function (x) { return x.sku === sk; })[0];
                if (bObj && window.MV_CART) {
                    window.MV_CART.addItem({
                        sku: bObj.sku,
                        title: bObj.title,
                        variant_id: 'bundle',
                        variant_label: bObj.asset_count + '-Plate Scholarly Gift Bundle',
                        unit_price_cents: bObj.price_cents,
                        qty: 1,
                        preview_image: bObj.preview_image,
                        fulfillment: bObj.fulfillment || 'digital_r2'
                    });
                    window.MV_CART.openDrawer();
                    return;
                }
                var sObj = state.contradoSkus.filter(function (x) { return x.sku === sk; })[0];
                if (sObj && window.MV_CART) {
                    window.MV_CART.addItem({
                        sku: sObj.sku,
                        folio_key: sObj.folio_key,
                        title: sObj.title,
                        variant_id: sObj.variant_id,
                        variant_label: 'Scholarly Edition',
                        size: sObj.size || '',
                        unit_price_cents: sObj.price_cents,
                        qty: 1,
                        preview_image: sObj.preview_image,
                        fulfillment: 'contrado_helix_uk',
                        contrado_sku: sObj.sku
                    });
                    window.MV_CART.openDrawer();
                }
            });
        }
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
        var params = new URLSearchParams(window.location.search);
        var noticeEl = document.getElementById('bestiaryCheckoutNotice');
        if (noticeEl && params.get('status') === 'success') {
            noticeEl.innerHTML = '<div style="background:#ECF7F0; border:1px solid #2B5942; color:#2B5942; border-radius:4px; padding:0.8rem 1rem; margin:1rem 0; font-weight:600;">Checkout complete. Your Stripe receipt, digital download link, and shipment tracking details will arrive by email.</div>';
        }
        if (params.get('q')) {
            state.query = params.get('q');
            var sIn = document.getElementById('bestiarySearchInput');
            if (sIn) sIn.value = state.query;
        }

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

        var deptBtns = document.querySelectorAll('[data-academic-dept]');
        for (var di = 0; di < deptBtns.length; di++) {
            deptBtns[di].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                state.dept = btn.getAttribute('data-academic-dept') || 'all';
                for (var dj = 0; dj < deptBtns.length; dj++) {
                    deptBtns[dj].classList.remove('active');
                }
                btn.classList.add('active');
                if (state.dept !== 'all' && state.cat !== 'all') {
                    state.cat = 'all';
                    for (var k = 0; k < filterBtns.length; k++) {
                        filterBtns[k].classList.toggle('active', filterBtns[k].getAttribute('data-bestiary-cat') === 'all');
                    }
                }
                renderAcademicGiftShelf();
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
            closeBtn.addEventListener('click', function () { modal.classList.remove('open'); });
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
            if (ev.key === 'Escape' && modal) modal.classList.remove('open');
        });

        var celCanvas = document.getElementById('mvDragonCelCanvas');
        var studioCanvas = document.getElementById('mvDragonStudioCanvas');
        var celCtrl = null;
        var studioCtrl = null;
        if (celCanvas && window.Voynich2D && typeof window.Voynich2D.mountDragonCelStudio === 'function') {
            celCtrl = window.Voynich2D.mountDragonCelStudio(celCanvas);
            window._mvBestiaryCelCtrl = celCtrl;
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
                var cid = ev.currentTarget.getAttribute('data-cel-char') || 'f25v';
                updateStudioSelection(cid, false);
            });
        }
        var celSelect = document.getElementById('mvStudioCelSelect');
        if (celSelect) {
            celSelect.addEventListener('change', function () {
                updateStudioSelection(celSelect.value, false);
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
                if (celCtrl) celCtrl.setMode(act);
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
                if (studioCtrl) studioCtrl.setAction(act);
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
                if (studioCtrl) studioCtrl.setShadingMode(mode);
            });
        }
        var refBtn = document.getElementById('mvStudioInspectF25v');
        if (refBtn) {
            refBtn.addEventListener('click', function () {
                var curItem = state.items.filter(function (it) { return it.id === state.activeStudioId; })[0];
                if (!curItem) return;
                var fInfo = resolveFolioInfo(curItem);
                if (!fInfo) return;
                openPlateModal({
                    id: curItem.id,
                    folio: curItem.folio_key,
                    folioKey: fInfo.folioKey,
                    localSvg: fInfo.localSvg,
                    title: curItem.title,
                    catLabel: curItem.category_label || curItem.folio,
                    desc: getItemNote(curItem)
                });
            });
        }
        var orderStudioBtn = document.getElementById('mvStudioOrderBtn');
        if (orderStudioBtn) {
            orderStudioBtn.addEventListener('click', function () {
                openProductOptions(state.activeStudioId || 'f25v');
            });
        }

        loadCatalogData().then(function (cat) {
            state.catalog = cat || {};
            state.items = (cat && cat.items) || [];
            state.bundles = (cat && cat.bundles) || [];
            state.contradoSkus = (cat && cat.contrado_atelier_skus) || [];
            if (celSelect && state.items.length) {
                celSelect.innerHTML = state.items.map(function (it) {
                    return '<option value="' + esc(it.id) + '">' + esc(it.folio_key + ' · ' + it.title) + '</option>';
                }).join('');
                celSelect.value = state.activeStudioId;
            }
            var geoCountrySel = document.getElementById('mvBestiaryCountrySelect');
            var geoVarSel = document.getElementById('mvBestiaryVariantSelect');
            if (geoCountrySel) {
                if (window.MV_CART && typeof window.MV_CART.getShipCountry === 'function') {
                    geoCountrySel.value = window.MV_CART.getShipCountry();
                }
                geoCountrySel.addEventListener('change', function () {
                    if (window.MV_CART && typeof window.MV_CART.setShipCountry === 'function') {
                        window.MV_CART.setShipCountry(this.value);
                    }
                    updateBestiaryGeoReadout();
                });
            }
            var productTabBar = document.getElementById('mvBestiaryProductTabs');
            if (productTabBar && geoVarSel) {
                productTabBar.addEventListener('click', function (ev) {
                    var b = ev.target && ev.target.closest ? ev.target.closest('[data-atelier-fmt]') : null;
                    if (!b) return;
                    geoVarSel.value = b.getAttribute('data-atelier-fmt');
                    updateBestiaryGeoReadout();
                    renderContradoAtelier();
                });
            }
            if (geoVarSel) {
                geoVarSel.addEventListener('change', function () {
                    updateBestiaryGeoReadout();
                    renderContradoAtelier();
                });
            }
            var layoutWrap = document.getElementById('mvBestiaryLayoutWrap');
            if (layoutWrap) {
                layoutWrap.addEventListener('click', function (ev) {
                    var b = ev.target && ev.target.closest ? ev.target.closest('[data-atelier-layout]') : null;
                    if (!b) return;
                    state.atelierLayoutMode = b.getAttribute('data-atelier-layout') === 'single' ? 'single' : 'repeat';
                    renderContradoAtelier();
                });
            }
            var heroCartBtn = document.getElementById('mvBestiaryHeroCartBtn');
            if (heroCartBtn) {
                heroCartBtn.addEventListener('click', function () {
                    if (window.MV_CART) window.MV_CART.openDrawer();
                });
            }
            updateBestiaryGeoReadout();
            updateStudioSelection(state.activeStudioId, false);
            renderAcademicGiftShelf();
            renderContradoAtelier();
            renderBundles();
            renderGrid();
        }).catch(function (err) {
            var gridEl = document.getElementById('bestiaryGrid');
            if (gridEl) {
                gridEl.innerHTML = '<div style="padding:2rem; color:var(--rubric);">Unable to load 84 Bestiary editions: ' + esc(err && err.message ? err.message : String(err)) + '</div>';
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBestiary);
    } else {
        initBestiary();
    }
})();
