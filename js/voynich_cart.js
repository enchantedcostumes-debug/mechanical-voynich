/* THE MECHANICAL VOYNICH · OPTION A PRODUCT-FIRST STOREFRONT & CART CONTROLLER */
(function () {
    'use strict';
    if (window.MV_CART) return;

    var STORAGE_KEY = 'mv_shop_cart_v1';
    var SHIP_COUNTRY_KEY = 'mv_ship_country_v1';
    var CATALOG_URL = 'data/shop_catalog.json' + '?v=20261215c';
    var catalogPromise = null;
    var catalogCache = null;

    var EU_UK_COUNTRIES = {
        GB: 1, UK: 1, IE: 1, FR: 1, DE: 1, IT: 1, ES: 1, NL: 1, BE: 1, PT: 1,
        AT: 1, PL: 1, SE: 1, DK: 1, FI: 1, NO: 1, CH: 1, CZ: 1, GR: 1, HU: 1, RO: 1, BG: 1
    };
    var NORTH_AMERICA_COUNTRIES = { US: 1, CA: 1, MX: 1 };
    var CONTRADO_GLOBAL_MODES = {
        contrado_flax_linen_banner: 1,
        contrado_silk_scarf: 1,
        contrado_silk_necktie: 1,
        contrado_fabric_yardage: 1,
        contrado_journal_pouch: 1,
        contrado_fine_art_print: 1
    };
    var SHIP_COUNTRIES = [
        { code: 'US', label: 'United States (US)' },
        { code: 'CA', label: 'Canada (CA)' },
        { code: 'GB', label: 'United Kingdom (GB)' },
        { code: 'FR', label: 'France (FR)' },
        { code: 'DE', label: 'Germany (DE)' },
        { code: 'NL', label: 'Netherlands (NL)' },
        { code: 'IT', label: 'Italy (IT)' },
        { code: 'AU', label: 'Australia (AU)' }
    ];

    function getShipCountry() {
        try {
            var cc = String(window.localStorage.getItem(SHIP_COUNTRY_KEY) || 'US').trim().toUpperCase();
            return cc || 'US';
        } catch (e) {
            return 'US';
        }
    }

    function setShipCountry(code) {
        var cc = String(code || 'US').trim().toUpperCase() || 'US';
        try {
            window.localStorage.setItem(SHIP_COUNTRY_KEY, cc);
        } catch (e) {}
        return cc;
    }

    function resolveGeoFulfillment(variantId, countryCode) {
        var vid = String(variantId || 'pod_tee').trim().toLowerCase();
        var cc = String(countryCode || getShipCountry()).trim().toUpperCase();
        if (vid === 'digital_single' || vid === 'bundle') {
            return {
                provider: 'cloudflare_r2_digital',
                badge: 'Digital Download',
                color: '#2B5942',
                note: 'Delivered online after checkout (no physical shipment).'
            };
        }
        if (CONTRADO_GLOBAL_MODES[vid]) {
            if (cc === 'GB' || cc === 'UK') {
                return {
                    provider: 'contrado_helix_uk',
                    badge: 'Dispatched from London, UK',
                    color: '#7A4B16',
                    note: 'Produced to order in London, UK · Domestic UK courier delivery.'
                };
            }
            if (EU_UK_COUNTRIES[cc]) {
                return {
                    provider: 'contrado_helix_uk',
                    badge: 'Dispatched from London, UK',
                    color: '#7A4B16',
                    note: 'Produced to order in London, UK · Ships to EU via international courier (EU import VAT/customs apply unless prepaid at checkout).'
                };
            }
            return {
                provider: 'contrado_helix_uk',
                badge: 'Dispatched from London, UK',
                color: '#7A4B16',
                note: 'Produced to order in London, UK · Ships internationally via tracked air courier (import duties/taxes depend on destination rules).'
            };
        }
        if (cc === 'GB' || cc === 'UK') {
            return {
                provider: 'gelato_local_hub',
                badge: 'UK Regional Print Dispatch',
                color: '#24476B',
                note: 'Routed to UK regional print fulfillment · Domestic UK courier delivery.'
            };
        }
        if (EU_UK_COUNTRIES[cc]) {
            return {
                provider: 'gelato_local_hub',
                badge: 'EU Regional Print Dispatch',
                color: '#24476B',
                note: 'Routed to European regional print fulfillment · Intra-EU courier delivery (local VAT calculated at checkout).'
            };
        }
        if (NORTH_AMERICA_COUNTRIES[cc]) {
            return {
                provider: 'gelato_local_hub',
                badge: 'North America Print Dispatch',
                color: '#24476B',
                note: 'Routed to North American regional print fulfillment (shipping & applicable state/local tax calculated at checkout).'
            };
        }
        return {
            provider: 'gelato_local_hub',
            badge: 'Regional Print Dispatch',
            color: '#24476B',
            note: 'Routed to regional print fulfillment (shipping & destination taxes calculated at checkout).'
        };
    }

    function esc(s) {
        var d = document.createElement('div');
        d.textContent = s == null ? '' : String(s);
        return d.innerHTML;
    }

    function fmtMoney(cents) {
        var c = Math.max(0, Math.round(Number(cents) || 0));
        return '$' + (c / 100).toFixed(2);
    }

    function loadCartItems() {
        try {
            var raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return [];
            var parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function saveCartItems(items) {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch (e) {}
    }

    function getCatalog() {
        if (catalogCache) return Promise.resolve(catalogCache);
        if (!catalogPromise) {
            catalogPromise = fetch(CATALOG_URL)
                .then(function (r) {
                    if (!r.ok) throw new Error('Failed to load ' + CATALOG_URL);
                    return r.json();
                })
                .then(function (data) {
                    catalogCache = data;
                    return data;
                });
        }
        return catalogPromise;
    }

    function injectStyles() {
        if (document.getElementById('mvCartStyles')) return;
        var st = document.createElement('style');
        st.id = 'mvCartStyles';
        st.textContent = [
            '.mv-hdr-cart-btn { font-family:"Cinzel", Georgia, serif; font-size:clamp(0.64rem,0.74vw,0.74rem); font-weight:700; letter-spacing:0.04em; color:#F8F3E8; background:#8B261D; border:1px solid #6E1C15; border-radius:3px; padding:0.25rem 0.62rem; margin:0.24rem 0; cursor:pointer; white-space:nowrap; display:inline-flex; align-items:center; gap:0.3rem; }',
            '.mv-hdr-cart-btn:hover { background:#A33025; }',
            '.mv-hdr-shop-link { font-family:"Cinzel", Georgia, serif; font-size:clamp(0.64rem,0.74vw,0.74rem); font-weight:700; letter-spacing:0.04em; color:#24476B; background:rgba(36,71,107,0.08); border:1px solid rgba(36,71,107,0.38); border-radius:3px; padding:0.25rem 0.58rem; margin:0.24rem 0; text-decoration:none; white-space:nowrap; }',
            '.mv-hdr-shop-link:hover { background:rgba(36,71,107,0.16); color:#1B3755; }',
            '#mvCartBackdrop { display:none; position:fixed; inset:0; background:rgba(20,16,12,0.55); z-index:10050; }',
            '#mvCartBackdrop.open { display:block; }',
            '#mvCartDrawer { position:fixed; top:0; right:-440px; width:min(420px, 96vw); height:100vh; background:#F8F3E8; color:#261F18; border-left:2px solid #8B261D; box-shadow:-10px 0 32px rgba(20,16,12,0.28); z-index:10051; display:flex; flex-direction:column; transition:right 0.22s ease; font-family:"EB Garamond", Georgia, serif; }',
            '#mvCartDrawer.open { right:0; }',
            '.mv-cart-head { padding:0.95rem 1.15rem; border-bottom:1px solid rgba(110,92,69,0.28); background:#EFE6D4; display:flex; justify-content:space-between; align-items:center; }',
            '.mv-cart-head h3 { margin:0; font-family:"Cinzel", Georgia, serif; font-size:1.05rem; color:#8B261D; }',
            '.mv-cart-close { background:transparent; border:1px solid rgba(110,92,69,0.38); border-radius:3px; font-size:1.25rem; line-height:1; padding:0.15rem 0.55rem; cursor:pointer; color:#261F18; }',
            '.mv-cart-body { flex:1; overflow-y:auto; padding:0.9rem 1.1rem; display:flex; flex-direction:column; gap:0.7rem; }',
            '.mv-cart-row { display:grid; grid-template-columns:64px 1fr; gap:0.7rem; background:#FFFDF9; border:1px solid rgba(110,92,69,0.26); border-radius:4px; padding:0.65rem; }',
            '.mv-cart-thumb { width:64px; height:64px; object-fit:contain; background:#EAE2D3; border-radius:3px; }',
            '.mv-cart-foot { padding:0.9rem 1.1rem 1.1rem; border-top:1px solid rgba(110,92,69,0.28); background:#EFE6D4; }',
            '.mv-cart-qty-btn { background:#F8F3E8; border:1px solid rgba(110,92,69,0.38); border-radius:3px; width:24px; height:24px; cursor:pointer; font-weight:700; color:#261F18; }',
            '.mv-cart-primary { width:100%; background:#8B261D; color:#FFFDF9; border:1px solid #6E1C15; border-radius:4px; padding:0.65rem 1rem; font-family:"Cinzel", Georgia, serif; font-weight:700; font-size:0.84rem; cursor:pointer; }',
            '.mv-cart-primary:hover { background:#A33025; }',
            '.mv-cart-secondary { background:transparent; color:#584C3E; border:1px solid rgba(110,92,69,0.35); border-radius:4px; padding:0.42rem 0.7rem; font-size:0.8rem; cursor:pointer; }',
            '.mv-cart-toast { position:fixed; bottom:1.1rem; right:1.1rem; z-index:10060; background:#1E1914; color:#F8F3E8; border:1px solid #C69B49; border-radius:4px; padding:0.55rem 0.9rem; font-size:0.88rem; box-shadow:0 8px 20px rgba(0,0,0,0.35); opacity:0; transform:translateY(8px); transition:opacity 0.2s, transform 0.2s; pointer-events:none; }',
            '.mv-cart-toast.show { opacity:1; transform:translateY(0); }',
            '#mvQuickPickOverlay { display:none; position:fixed; inset:0; background:rgba(20,16,12,0.68); z-index:10055; align-items:center; justify-content:center; padding:1rem; overflow-y:auto; }',
            '#mvQuickPickOverlay.open { display:flex; }',
            '.mv-qp-card { background:#F8F3E8; color:#261F18; border:2px solid #8B261D; border-radius:6px; max-width:820px; width:100%; padding:1.25rem; box-shadow:0 18px 44px rgba(0,0,0,0.42); font-family:"EB Garamond", Georgia, serif; }',
            '.mv-qp-grid { display:grid; grid-template-columns:minmax(240px, 1fr) 1.1fr; gap:1.2rem; align-items:start; }',
            '@media (max-width:720px) { .mv-qp-grid { grid-template-columns:1fr; } }',
            '.mv-swatch-row { display:flex; gap:0.45rem; align-items:center; flex-wrap:wrap; }',
            '.mv-swatch { width:24px; height:24px; border-radius:50%; border:2px solid rgba(38,31,24,0.28); cursor:pointer; padding:0; transition:transform 0.12s, box-shadow 0.12s; }',
            '.mv-swatch.active { transform:scale(1.14); box-shadow:0 0 0 2px #F8F3E8, 0 0 0 4px #8B261D; }',
            '.mv-size-row { display:flex; gap:0.35rem; flex-wrap:wrap; }',
            '.mv-size-pill { min-width:36px; padding:0.25rem 0.5rem; border:1px solid rgba(110,92,69,0.45); background:#FFFDF9; color:#261F18; border-radius:3px; font-family:"JetBrains Mono", monospace; font-size:0.76rem; font-weight:700; cursor:pointer; }',
            '.mv-size-pill.active { background:#8B261D; color:#FFFDF9; border-color:#6E1C15; }',
            '.mv-shop-tabs { display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:1.15rem; border-bottom:2px solid rgba(110,92,69,0.25); padding-bottom:0.65rem; }',
            '.mv-shop-tab { font-family:"Cinzel", Georgia, serif; font-size:0.86rem; font-weight:700; padding:0.5rem 1rem; border-radius:4px; border:1px solid rgba(110,92,69,0.38); background:#EFE6D4; color:#261F18; cursor:pointer; }',
            '.mv-shop-tab.active { background:#8B261D; color:#FFFDF9; border-color:#6E1C15; }',
            '.mv-mode-tabs { display:flex; gap:0.35rem; flex-wrap:wrap; margin-bottom:0.75rem; }',
            '.mv-mode-btn { padding:0.32rem 0.6rem; border:1px solid rgba(110,92,69,0.4); border-radius:3px; background:#EFE6D4; color:#261F18; font-size:0.78rem; font-weight:700; cursor:pointer; }',
            '.mv-mode-btn.active { background:#24476B; color:#FFFDF9; border-color:#1B3755; }',
            '.mv-qp-stage-box { background:#EAE2D3; border:1px solid rgba(110,92,69,0.28); border-radius:4px; overflow:hidden; aspect-ratio:1/1; display:flex; align-items:center; justify-content:center; position:relative; }',
            '.mv-qp-mug-body { position:relative; width:74%; height:62%; background:linear-gradient(90deg, #EDE7DC 0%, #FFFFFF 18%, #FFFFFF 78%, #DDD5C7 100%); border:1px solid rgba(110,92,69,0.34); border-radius:8px 8px 18px 18px; box-shadow:0 14px 26px rgba(26,22,18,0.22); display:flex; align-items:center; justify-content:center; padding:8%; box-sizing:border-box; z-index:2; }',
            '.mv-qp-mug-handle { position:absolute; right:7%; top:31%; width:13%; height:36%; border:12px solid #F7F3EA; border-left:none; border-radius:0 28px 28px 0; box-shadow:4px 6px 12px rgba(26,22,18,0.16); z-index:1; }',
            '.mv-qp-sticker-img { width:72%; height:72%; object-fit:contain; filter:drop-shadow(0 0 2px #FFFFFF) drop-shadow(0 0 5px #FFFFFF) drop-shadow(0 8px 16px rgba(26,22,18,0.3)); }',
            '.mv-mode-group-lbl { font-family:"JetBrains Mono", monospace; font-size:0.68rem; font-weight:700; text-transform:uppercase; letter-spacing:0.04em; color:#584C3E; margin:0.15rem 0 0.28rem; }',
            '.mv-mode-btn--contrado.active { background:#7A4B16; color:#FFFDF9; border-color:#5A350C; }',
            '.mv-country-sel { font-family:"JetBrains Mono", monospace; font-size:0.74rem; padding:0.26rem 0.45rem; border:1px solid rgba(110,92,69,0.42); border-radius:3px; background:#FFFDF9; color:#261F18; font-weight:700; }',
            '.mv-cntr-linen { width:74%; height:84%; background:repeating-linear-gradient(0deg, rgba(168,148,118,0.12) 0 2px, transparent 2px 5px), repeating-linear-gradient(90deg, rgba(168,148,118,0.12) 0 2px, transparent 2px 5px), #E6DAC2; border:1px solid rgba(110,92,69,0.52); border-radius:3px; box-shadow:0 12px 24px rgba(20,16,12,0.28); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:8%; box-sizing:border-box; position:relative; }',
            '.mv-cntr-dowel { position:absolute; top:-8px; left:-10%; right:-10%; height:10px; background:linear-gradient(180deg, #9C7244, #5E4020); border-radius:5px; box-shadow:0 3px 6px rgba(0,0,0,0.35); }',
            '.mv-cntr-silk { width:80%; height:80%; background:radial-gradient(circle at 30% 25%, #FFFDF8, #F4EBDC 72%, #E8DBC3 100%); border:6px double #8B261D; outline:2px solid #C69B49; outline-offset:-11px; box-shadow:0 14px 28px rgba(20,16,12,0.26); display:flex; align-items:center; justify-content:center; padding:10%; box-sizing:border-box; position:relative; }',
            '.mv-cntr-yard { width:86%; height:78%; background:#EFE5D0; border:1px dashed rgba(110,92,69,0.62); box-shadow:0 10px 22px rgba(20,16,12,0.22); display:grid; grid-template-columns:repeat(3, 1fr); grid-template-rows:repeat(2, 1fr); gap:6px; padding:16px 12px 18px; box-sizing:border-box; position:relative; }',
            '.mv-cntr-book { width:62%; height:80%; background:linear-gradient(90deg, #5F1A14 0 14%, #8B261D 14% 17%, #DFD2B8 17% 100%); border:2px solid #6E1C15; border-radius:3px 7px 7px 3px; box-shadow:8px 14px 24px rgba(20,16,12,0.32); display:flex; align-items:center; justify-content:center; padding:10% 8% 10% 20%; box-sizing:border-box; position:relative; }',
            '.mv-cntr-pouch { width:76%; height:58%; background:linear-gradient(160deg, #4B1D24, #2E1015); border:2px solid #C69B49; border-radius:8px; box-shadow:0 12px 24px rgba(20,16,12,0.34); display:flex; align-items:center; justify-content:center; padding:8%; box-sizing:border-box; position:relative; }',
            '.mv-cntr-frame { width:78%; height:86%; background:#2C2017; padding:12px; box-sizing:border-box; box-shadow:0 14px 28px rgba(20,16,12,0.36); display:flex; }',
            '.mv-cntr-mat { flex:1; background:#FAF5EA; border:1px solid #CBB99B; padding:12%; box-sizing:border-box; display:flex; align-items:center; justify-content:center; }'
        ].join('\n');
        (document.head || document.documentElement).appendChild(st);
    }

    function showToast(msg) {
        var t = document.getElementById('mvCartToast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'mvCartToast';
            t.className = 'mv-cart-toast';
            document.body.appendChild(t);
        }
        t.textContent = msg;
        t.classList.add('show');
        window.clearTimeout(t._timer);
        t._timer = window.setTimeout(function () {
            t.classList.remove('show');
        }, 2200);
    }

    function ensureDrawerDom() {
        injectStyles();
        if (!document.getElementById('mvCartBackdrop')) {
            var bd = document.createElement('div');
            bd.id = 'mvCartBackdrop';
            bd.addEventListener('click', closeDrawer);
            document.body.appendChild(bd);
        }
        if (!document.getElementById('mvCartDrawer')) {
            var dr = document.createElement('aside');
            dr.id = 'mvCartDrawer';
            dr.setAttribute('aria-label', 'Shopping Cart Drawer');
            dr.innerHTML = [
                '<div class="mv-cart-head">',
                '  <h3>Voynich Print &amp; Cel Cart</h3>',
                '  <button type="button" class="mv-cart-close" id="mvCartCloseBtn" aria-label="Close Cart">&times;</button>',
                '</div>',
                '<div class="mv-cart-body" id="mvCartDrawerBody"></div>',
                '<div class="mv-cart-foot" id="mvCartDrawerFoot"></div>'
            ].join('');
            document.body.appendChild(dr);
            document.getElementById('mvCartCloseBtn').addEventListener('click', closeDrawer);
        }
        if (!document.getElementById('mvQuickPickOverlay')) {
            var qp = document.createElement('div');
            qp.id = 'mvQuickPickOverlay';
            qp.setAttribute('role', 'dialog');
            qp.setAttribute('aria-modal', 'true');
            qp.innerHTML = '<div class="mv-qp-card" id="mvQuickPickCard"></div>';
            qp.addEventListener('click', function (ev) {
                if (ev.target === qp) qp.classList.remove('open');
            });
            document.body.appendChild(qp);
        }
    }

    function updateBadges() {
        var items = loadCartItems();
        var qtyTotal = 0;
        for (var i = 0; i < items.length; i++) {
            qtyTotal += Math.max(1, Number(items[i].qty) || 1);
        }
        var btn = document.getElementById('mvHeaderCartBtn');
        if (btn) btn.textContent = 'Cart (' + qtyTotal + ')';
        var countBadges = document.querySelectorAll('[data-mv-cart-count]');
        for (var b = 0; b < countBadges.length; b++) {
            countBadges[b].textContent = String(qtyTotal);
        }
    }

    function renderDrawer() {
        ensureDrawerDom();
        var body = document.getElementById('mvCartDrawerBody');
        var foot = document.getElementById('mvCartDrawerFoot');
        var items = loadCartItems();

        if (!items.length) {
            body.innerHTML = [
                '<div style="text-align:center; padding:2rem 0.75rem; color:#584C3E;">',
                '  <div style="font-family:Cinzel,serif; font-size:1.05rem; color:#8B261D; margin-bottom:0.45rem;">Your Cart Is Empty</div>',
                '  <p style="font-size:0.94rem; line-height:1.5; margin:0 0 1rem;">Click any of the 84 painted characters, zodiac beasts, bathers, or animated botanicals in the Bestiary to choose Tee, Mug, Sticker, or 300-DPI Digital options.</p>',
                '  <a href="bestiary.html" class="mv-cart-primary" style="display:inline-block; text-decoration:none; width:auto; padding:0.55rem 1.1rem;">Browse All 84 Editions &rarr;</a>',
                '</div>'
            ].join('');
            foot.innerHTML = '<div style="font-size:0.8rem; color:#584C3E; text-align:center;">Estimated pre-launch catalog &middot; Taxes &amp; shipping calculated at checkout</div>';
            updateBadges();
            return;
        }

        var shipCountry = getShipCountry();
        var countryOptsHtml = SHIP_COUNTRIES.map(function (c) {
            return '<option value="' + esc(c.code) + '"' + (c.code === shipCountry ? ' selected' : '') + '>' + esc(c.label) + '</option>';
        }).join('');

        var subtotalCents = 0;
        var hasContrado = false;
        var hasRegionalPod = false;
        var hasDigital = false;
        var rowsHtml = items.map(function (it, idx) {
            var q = Math.max(1, Number(it.qty) || 1);
            var lineCents = (Number(it.unit_price_cents) || 0) * q;
            subtotalCents += lineCents;
            var geo = resolveGeoFulfillment(it.variant_id, shipCountry);
            if (geo.provider === 'contrado_helix_uk') hasContrado = true;
            else if (geo.provider === 'gelato_local_hub') hasRegionalPod = true;
            else hasDigital = true;
            var fulfLabel = geo.badge;
            var fulfColor = geo.color;
            var metaParts = [];
            if (it.variant_label) metaParts.push(esc(it.variant_label));
            if (it.color_label) metaParts.push(esc(it.color_label));
            if (it.size) metaParts.push(esc(it.size));
            return [
                '<div class="mv-cart-row">',
                '  <img class="mv-cart-thumb" src="' + esc(it.preview_image || 'assets/plants_anim/f93r.gif') + '" alt="' + esc(it.title) + '">',
                '  <div style="min-width:0;">',
                '    <div style="font-family:Cinzel,serif; font-size:0.88rem; font-weight:700; color:#8B261D; line-height:1.25;">' + esc(it.title) + '</div>',
                '    <div style="font-size:0.82rem; color:#584C3E; margin:0.15rem 0;">' + metaParts.join(' &middot; ') + '</div>',
                '    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-top:0.3rem;">',
                '      <span style="font-family:JetBrains Mono,monospace; font-size:0.7rem; color:' + fulfColor + '; border:1px solid ' + fulfColor + '; border-radius:3px; padding:0.08rem 0.35rem;">' + fulfLabel + '</span>',
                '      <strong style="font-size:0.92rem;">' + fmtMoney(lineCents) + '</strong>',
                '    </div>',
                '    <div style="display:flex; align-items:center; gap:0.35rem; margin-top:0.4rem;">',
                '      <button type="button" class="mv-cart-qty-btn" data-mv-qty="-1" data-mv-idx="' + idx + '" aria-label="Decrease quantity">&minus;</button>',
                '      <span style="font-family:JetBrains Mono,monospace; font-size:0.82rem; min-width:20px; text-align:center;">' + q + '</span>',
                '      <button type="button" class="mv-cart-qty-btn" data-mv-qty="1" data-mv-idx="' + idx + '" aria-label="Increase quantity">+</button>',
                '      <button type="button" class="mv-cart-secondary" data-mv-remove="' + idx + '" style="margin-left:auto; padding:0.18rem 0.45rem; font-size:0.74rem;">Remove</button>',
                '    </div>',
                '  </div>',
                '</div>'
            ].join('');
        }).join('');

        body.innerHTML = [
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; background:#EFE6D4; border:1px solid rgba(110,92,69,0.28); border-radius:4px; padding:0.45rem 0.65rem;">',
            '  <label for="mvDrawerCountrySel" style="font-size:0.78rem; font-weight:700; color:#584C3E;">Ship To:</label>',
            '  <select id="mvDrawerCountrySel" class="mv-country-sel">' + countryOptsHtml + '</select>',
            '</div>',
            rowsHtml,
            '<div id="mvCartCheckoutNotice" style="margin-top:0.4rem;"></div>'
        ].join('');

        var routeSummaryParts = [];
        if (hasContrado) routeSummaryParts.push('London, UK Specialty Textile Dispatch');
        if (hasRegionalPod) routeSummaryParts.push('Regional Print Fulfillment');
        if (hasDigital) routeSummaryParts.push('Digital Download');
        var shipNote = 'Dispatch (' + shipCountry + '): ' + routeSummaryParts.join(' + ') + ' (shipping & destination taxes calculated at checkout).';

        foot.innerHTML = [
            '<div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:0.35rem;">',
            '  <span style="font-size:0.95rem;">Subtotal</span>',
            '  <strong style="font-family:Cinzel,serif; font-size:1.15rem; color:#8B261D;">' + fmtMoney(subtotalCents) + ' USD</strong>',
            '</div>',
            '<div style="font-size:0.78rem; color:#584C3E; margin-bottom:0.65rem; line-height:1.35;">' + esc(shipNote) + '</div>',
            '<button type="button" class="mv-cart-primary" id="mvCartCheckoutBtn">Checkout with Stripe &rarr;</button>',
            '<div style="display:flex; justify-content:space-between; margin-top:0.5rem;">',
            '  <a href="bestiary.html" style="font-size:0.82rem; color:#24476B; text-decoration:none; font-weight:600;">Continue Browsing</a>',
            '  <button type="button" class="mv-cart-secondary" id="mvCartClearBtn">Clear Cart</button>',
            '</div>'
        ].join('');

        var drawerCountrySel = document.getElementById('mvDrawerCountrySel');
        if (drawerCountrySel) {
            drawerCountrySel.addEventListener('change', function () {
                setShipCountry(this.value);
                renderDrawer();
            });
        }

        var qtyBtns = body.querySelectorAll('[data-mv-qty]');
        for (var i = 0; i < qtyBtns.length; i++) {
            qtyBtns[i].addEventListener('click', function () {
                updateQty(Number(this.getAttribute('data-mv-idx')), Number(this.getAttribute('data-mv-qty')));
            });
        }
        var remBtns = body.querySelectorAll('[data-mv-remove]');
        for (var r = 0; r < remBtns.length; r++) {
            remBtns[r].addEventListener('click', function () {
                removeItem(Number(this.getAttribute('data-mv-remove')));
            });
        }
        document.getElementById('mvCartClearBtn').addEventListener('click', clearCart);
        document.getElementById('mvCartCheckoutBtn').addEventListener('click', runCheckout);
        updateBadges();
    }

    function openDrawer() {
        renderDrawer();
        document.getElementById('mvCartBackdrop').classList.add('open');
        document.getElementById('mvCartDrawer').classList.add('open');
    }

    function closeDrawer() {
        var bd = document.getElementById('mvCartBackdrop');
        var dr = document.getElementById('mvCartDrawer');
        if (bd) bd.classList.remove('open');
        if (dr) dr.classList.remove('open');
    }

    function addItem(entry) {
        if (!entry || !entry.sku) return;
        var items = loadCartItems();
        var sizeStr = String(entry.size || '');
        var colorKey = String(entry.color_key || '');
        var variantId = String(entry.variant_id || 'default');
        var matched = false;
        for (var i = 0; i < items.length; i++) {
            if (items[i].sku === entry.sku && String(items[i].variant_id || 'default') === variantId && String(items[i].color_key || '') === colorKey && String(items[i].size || '') === sizeStr) {
                items[i].qty = Math.max(1, Number(items[i].qty) || 1) + Math.max(1, Number(entry.qty) || 1);
                matched = true;
                break;
            }
        }
        if (!matched) {
            items.push({
                sku: String(entry.sku),
                asset_id: String(entry.asset_id || ''),
                folio_key: String(entry.folio_key || ''),
                title: String(entry.title || entry.sku),
                variant_id: variantId,
                variant_label: String(entry.variant_label || ''),
                color_key: colorKey,
                color_label: String(entry.color_label || ''),
                size: sizeStr,
                unit_price_cents: Math.max(0, Math.round(Number(entry.unit_price_cents) || 0)),
                qty: Math.max(1, Number(entry.qty) || 1),
                preview_image: String(entry.preview_image || ''),
                fulfillment: String(entry.fulfillment || 'digital_r2'),
                product_uid: String(entry.product_uid || ''),
                contrado_sku: String(entry.contrado_sku || ''),
                stripe_payment_link: String(entry.stripe_payment_link || '')
            });
        }
        saveCartItems(items);
        updateBadges();
        showToast('Added: ' + entry.title + (entry.color_label ? ' · ' + entry.color_label : '') + (sizeStr ? ' (' + sizeStr + ')' : ''));
        var dr = document.getElementById('mvCartDrawer');
        if (dr && dr.classList.contains('open')) renderDrawer();
    }

    function updateQty(index, delta) {
        var items = loadCartItems();
        if (index < 0 || index >= items.length) return;
        var next = (Number(items[index].qty) || 1) + delta;
        if (next <= 0) items.splice(index, 1);
        else items[index].qty = next;
        saveCartItems(items);
        renderDrawer();
    }

    function removeItem(index) {
        var items = loadCartItems();
        if (index < 0 || index >= items.length) return;
        items.splice(index, 1);
        saveCartItems(items);
        renderDrawer();
    }

    function clearCart() {
        saveCartItems([]);
        renderDrawer();
    }

    async function runCheckout() {
        var notice = document.getElementById('mvCartCheckoutNotice');
        var btn = document.getElementById('mvCartCheckoutBtn');
        var items = loadCartItems();
        if (!items.length) return;

        var subtotalCents = items.reduce(function (acc, it) {
            return acc + (Number(it.unit_price_cents) || 0) * Math.max(1, Number(it.qty) || 1);
        }, 0);
        var shipCountry = getShipCountry();

        try {
            var cat = await getCatalog();
            var cfg = (cat && cat.checkout_config) || {};
            var endpoint = String(cfg.stripe_checkout_endpoint || '/api/checkout').trim();
            var waitlistEndpoint = String(cfg.waitlist_endpoint || '/api/checkout/voynich/waitlist').trim();
            var routedItems = items.map(function (it) {
                var geo = resolveGeoFulfillment(it.variant_id, shipCountry);
                return Object.assign({}, it, { resolved_provider: geo.provider, shipping_country: shipCountry });
            });

            if (items.length === 1 && items[0].stripe_payment_link) {
                window.open(items[0].stripe_payment_link, '_blank', 'noopener');
                return;
            }

            var errDetail = '';
            if (endpoint) {
                btn.disabled = true;
                btn.textContent = 'Preparing Checkout...';
                try {
                    var res = await fetch(endpoint, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            items: routedItems,
                            shipping_country: shipCountry,
                            currency: cfg.currency || 'USD',
                            success_url: window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + 'bestiary.html?status=success',
                            cancel_url: window.location.href
                        })
                    });
                    var ct = (res.headers && res.headers.get && res.headers.get('content-type')) || '';
                    if (ct.indexOf('application/json') !== -1) {
                        var payload = await res.json();
                        if (res.ok && payload && payload.checkout_url) {
                            window.location.href = payload.checkout_url;
                            return;
                        }
                        if (payload && payload.error) {
                            errDetail = String(payload.error);
                        }
                    } else if (!res.ok) {
                        errDetail = 'Checkout service returned HTTP ' + res.status + '.';
                    }
                } catch (_err) {
                    errDetail = 'Checkout API unreachable from this origin.';
                }
            }

            if (notice) {
                var skuList = routedItems.map(function (it) {
                    return esc(it.title) + ' (' + esc(it.variant_label || it.variant_id) + (it.color_label ? ' · ' + esc(it.color_label) : '') + (it.size ? ' · ' + esc(it.size) : '') + ') x' + (it.qty || 1);
                }).join('; ');
                notice.innerHTML = [
                    '<div style="background:#FFF8E7; border:1px solid #C69B49; border-radius:4px; padding:0.75rem; font-size:0.82rem; color:#261F18; line-height:1.45;">',
                    '  <strong style="color:#8B261D;">Cart Saved (' + esc(shipCountry) + ' Dispatch &mdash; ' + fmtMoney(subtotalCents) + ' USD):</strong> ',
                    '  <span>' + skuList + '.</span>',
                    (errDetail ? '<div style="margin-top:0.35rem; color:#584C3E;">' + esc(errDetail) + '</div>' : ''),
                    '  <form id="mvCartWaitlistForm" style="display:flex; gap:0.35rem; margin-top:0.55rem; flex-wrap:wrap;">',
                    '    <input type="email" id="mvCartWaitlistEmail" required placeholder="Email for checkout link / release alert" style="flex:1 1 180px; padding:0.32rem 0.5rem; border:1px solid rgba(110,92,69,0.42); border-radius:3px; font-size:0.78rem;">',
                    '    <button type="submit" class="mv-cart-primary" style="width:auto; padding:0.32rem 0.7rem; font-size:0.74rem;">Notify Me</button>',
                    '  </form>',
                    '  <div id="mvCartWaitlistStatus" style="margin-top:0.35rem; font-size:0.76rem; color:#2B5942;"></div>',
                    '</div>'
                ].join('');
                var wf = document.getElementById('mvCartWaitlistForm');
                if (wf) {
                    wf.addEventListener('submit', async function (ev) {
                        ev.preventDefault();
                        var emEl = document.getElementById('mvCartWaitlistEmail');
                        var stEl = document.getElementById('mvCartWaitlistStatus');
                        var emailVal = emEl ? String(emEl.value || '').trim() : '';
                        if (!emailVal) return;
                        try {
                            var wr = await fetch(waitlistEndpoint, {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ email: emailVal, source_page: 'cart_drawer' })
                            });
                            var wj = await wr.json();
                            if (wr.ok && wj && wj.ok) {
                                stEl.textContent = 'Saved ' + emailVal + ' for direct checkout launch notice.';
                            } else {
                                stEl.style.color = '#8B261D';
                                stEl.textContent = (wj && wj.error) || 'Could not save email right now.';
                            }
                        } catch (wErr) {
                            stEl.style.color = '#8B261D';
                            stEl.textContent = 'Notification endpoint offline right now.';
                        }
                    });
                }
            }
        } catch (err) {
            if (notice) {
                notice.innerHTML = '<div style="background:#FDF2F2; border:1px solid #8B261D; border-radius:4px; padding:0.65rem; font-size:0.82rem; color:#8B261D;">Checkout error: ' + esc(err && err.message ? err.message : String(err)) + '</div>';
            }
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = 'Checkout with Stripe &rarr;';
            }
        }
    }

    function findCatalogItem(cat, key) {
        if (!cat || !cat.items) return null;
        var clean = String(key || '').toLowerCase().trim();
        for (var i = 0; i < cat.items.length; i++) {
            var it = cat.items[i];
            if (it.id.toLowerCase() === clean || it.folio_key.toLowerCase() === clean || it.folio_key.toLowerCase() === ('f' + clean.replace(/^f/, ''))) {
                return it;
            }
        }
        return null;
    }

    function getProductUidForVariant(item, variantId) {
        if (!item || !item.gelato_product_uids) return '';
        return String(item.gelato_product_uids[variantId] || '');
    }

    function buildModalPreviewHtml(item, mks, mode, activeColor, activeOptSize, palette) {
        var artSrc = item.idle_image || item.preview_image || item.anim_gif || '';
        if (mode === 'pod_tee') {
            if (mks.tee_mockups && mks.tee_mockups[activeColor]) {
                return '<img src="' + esc(mks.tee_mockups[activeColor]) + '" alt="' + esc(item.title) + ' Tee" style="width:100%; height:100%; object-fit:contain; display:block;">';
            }
            var pInfo = palette[activeColor] || { hex: '#EFE6D4', is_dark: false };
            var fillHex = pInfo.hex || '#EFE6D4';
            var strokeHex = pInfo.is_dark ? 'rgba(255,255,255,0.22)' : 'rgba(38,31,24,0.24)';
            return [
                '<svg viewBox="0 0 400 400" style="width:100%; height:100%; display:block;" role="img" aria-label="' + esc(item.title) + ' Tee Preview">',
                '  <rect width="400" height="400" fill="#EAE2D3"/>',
                '  <path d="M148,54 Q200,82 252,54 L298,74 L366,136 L324,188 L294,160 L294,352 L106,352 L106,160 L76,188 L34,136 L102,74 Z" fill="' + esc(fillHex) + '" stroke="' + esc(strokeHex) + '" stroke-width="2.5"/>',
                '  <path d="M148,54 Q200,90 252,54" fill="none" stroke="' + esc(strokeHex) + '" stroke-width="2.5"/>',
                '  <image href="' + esc(artSrc) + '" x="132" y="122" width="136" height="136" preserveAspectRatio="xMidYMid meet"/>',
                '</svg>'
            ].join('');
        }
        if (mode === 'pod_mug') {
            if (mks.mug_mockup) {
                return '<img src="' + esc(mks.mug_mockup) + '" alt="' + esc(item.title) + ' 11oz Mug" style="width:100%; height:100%; object-fit:contain; display:block;">';
            }
            var wrapSrc = item.cel_strip || artSrc;
            return [
                '<div class="mv-qp-mug-handle"></div>',
                '<div class="mv-qp-mug-body">',
                '  <img src="' + esc(wrapSrc) + '" alt="' + esc(item.title) + ' 4-Frame Mug Wrap" style="width:100%; max-height:100%; object-fit:contain; display:block;">',
                '</div>',
                '<span style="position:absolute; bottom:10px; left:12px; font-family:JetBrains Mono,monospace; font-size:0.68rem; color:#584C3E;">11oz Ceramic &middot; 4-Frame Wrap</span>'
            ].join('');
        }
        if (mode === 'pod_sticker') {
            if (mks.sticker_mockup) {
                return '<img src="' + esc(mks.sticker_mockup) + '" alt="' + esc(item.title) + ' Sticker" style="width:100%; height:100%; object-fit:contain; display:block;">';
            }
            return '<img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Die-Cut Sticker" class="mv-qp-sticker-img">';
        }
        if (mode === 'contrado_flax_linen_banner') {
            return [
                '<div class="mv-cntr-linen">',
                '  <div class="mv-cntr-dowel"></div>',
                '  <img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Woven Wall Hanging" style="max-width:86%; max-height:76%; object-fit:contain; display:block;">',
                '  <div style="font-family:JetBrains Mono,monospace; font-size:0.64rem; color:#584C3E; margin-top:0.35rem; text-transform:uppercase;">Woven Wall Hanging &middot; ' + esc(activeOptSize || '50x70cm') + '</div>',
                '</div>'
            ].join('');
        }
        if (mode === 'contrado_silk_scarf') {
            return [
                '<div class="mv-cntr-silk">',
                '  <img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Silk Scarf" style="max-width:84%; max-height:84%; object-fit:contain; display:block;">',
                '  <span style="position:absolute; bottom:6px; right:8px; font-family:JetBrains Mono,monospace; font-size:0.62rem; color:#8B261D;">Natural Silk &middot; ' + esc(activeOptSize || '50x50cm') + '</span>',
                '</div>'
            ].join('');
        }
        if (mode === 'contrado_silk_necktie') {
            if (mks.necktie_mockup) {
                return '<img src="' + esc(mks.necktie_mockup) + '" alt="' + esc(item.title) + ' 100% Silk Satin Necktie" style="width:100%; height:100%; object-fit:contain; display:block;">';
            }
            return [
                '<svg viewBox="0 0 400 400" style="width:100%; height:100%; display:block;" role="img" aria-label="' + esc(item.title) + ' Silk Satin Necktie Preview">',
                '  <defs><clipPath id="mvTieBladeClip"><polygon points="190,72 210,72 246,312 200,362 154,312"/></clipPath></defs>',
                '  <rect width="400" height="400" fill="#EAE2D3"/>',
                '  <polygon points="190,72 210,72 246,312 200,362 154,312" fill="#F2EADA" stroke="rgba(110,92,69,0.45)" stroke-width="2"/>',
                '  <g clip-path="url(#mvTieBladeClip)"><image href="' + esc(artSrc) + '" x="158" y="198" width="84" height="106" preserveAspectRatio="xMidYMid meet"/></g>',
                '  <polygon points="174,34 226,34 212,76 188,76" fill="#EBE1CE" stroke="rgba(110,92,69,0.5)" stroke-width="2"/>',
                '  <text x="12" y="388" fill="#584C3E" font-family="JetBrains Mono,monospace" font-size="11">100% Real Silk Satin &middot; ' + esc(activeOptSize || '58.5x3.7 in') + '</text>',
                '</svg>'
            ].join('');
        }
        if (mode === 'contrado_fabric_yardage') {
            var repeatCells = '';
            for (var r = 0; r < 6; r++) {
                repeatCells += '<div style="display:flex; align-items:center; justify-content:center; background:rgba(255,253,249,0.55); border-radius:2px;"><img src="' + esc(artSrc) + '" alt="" style="max-width:86%; max-height:86%; object-fit:contain;"></div>';
            }
            return [
                '<div class="mv-cntr-yard">',
                repeatCells,
                '  <span style="position:absolute; bottom:3px; left:8px; right:8px; display:flex; justify-content:space-between; font-family:JetBrains Mono,monospace; font-size:0.62rem; color:#584C3E;"><span>136&ndash;138 cm Bolt &middot; 8x8 in 300-DPI Tile</span><span>' + esc(activeOptSize || '1m Cotton-Linen (228gsm)') + '</span></span>',
                '</div>'
            ].join('');
        }
        if (mode === 'contrado_journal_pouch') {
            var isPouchOnly = String(activeOptSize || '').toLowerCase().indexOf('pouch') !== -1 && String(activeOptSize || '').toLowerCase().indexOf('set') === -1;
            if (isPouchOnly) {
                return [
                    '<div class="mv-cntr-pouch">',
                    '  <img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Soft Velvet Zip Pouch" style="max-width:74%; max-height:84%; object-fit:contain; filter:drop-shadow(0 2px 4px rgba(0,0,0,0.45));">',
                    '  <span style="position:absolute; bottom:6px; right:10px; font-family:JetBrains Mono,monospace; font-size:0.62rem; color:#F8F3E8;">Soft Velvet Zip Pouch</span>',
                    '</div>'
                ].join('');
            }
            return [
                '<div class="mv-cntr-book">',
                '  <img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Satin A5 Journal" style="max-width:86%; max-height:76%; object-fit:contain; background:#FFFDF9; border:1px solid #C69B49; padding:4px; border-radius:2px;">',
                '  <span style="position:absolute; bottom:6px; right:8px; font-family:JetBrains Mono,monospace; font-size:0.6rem; color:#584C3E;">Handbound Satin A5 Journal &middot; 80 Pages</span>',
                '</div>'
            ].join('');
        }
        if (mode === 'contrado_fine_art_print') {
            return [
                '<div class="mv-cntr-frame">',
                '  <div class="mv-cntr-mat">',
                '    <img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Archival Matte Paper Print" style="max-width:90%; max-height:86%; object-fit:contain; display:block;">',
                '  </div>',
                '</div>',
                '<span style="position:absolute; bottom:16px; font-family:JetBrains Mono,monospace; font-size:0.62rem; color:#584C3E; background:rgba(250,245,234,0.92); padding:0.08rem 0.4rem; border-radius:2px;">Archival Matte Fine-Art Paper &middot; ' + esc(activeOptSize || '8x10 in') + '</span>'
            ].join('');
        }
        var digSrc = item.anim_gif || artSrc;
        return '<div style="width:100%; height:100%; background:#1E1914; display:flex; align-items:center; justify-content:center; padding:8%; box-sizing:border-box;"><img src="' + esc(digSrc) + '" alt="' + esc(item.title) + ' Digital 300-DPI Preview" style="max-width:100%; max-height:100%; object-fit:contain; display:block;"></div>';
    }

    async function openProductModal(assetIdOrFolio, preferredMode) {
        ensureDrawerDom();
        var overlay = document.getElementById('mvQuickPickOverlay');
        var card = document.getElementById('mvQuickPickCard');
        overlay.classList.add('open');
        card.innerHTML = '<div style="padding:1.5rem; text-align:center;">Loading Voynich product preview...</div>';
        try {
            var cat = await getCatalog();
            var item = findCatalogItem(cat, assetIdOrFolio);
            if (!item) {
                card.innerHTML = [
                    '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">',
                    '  <strong style="color:#8B261D;">Product Catalog</strong>',
                    '  <button type="button" class="mv-cart-close" id="mvQpClose">&times;</button>',
                    '</div>',
                    '<p style="font-size:0.92rem; margin:0 0 0.85rem;">Browse all 84 painted editions in VIII. Bestiary (tees, 4-frame mugs, stickers, and 300-DPI packs).</p>',
                    '<a href="bestiary.html" class="mv-cart-primary" style="display:block; text-align:center; text-decoration:none;">Open Bestiary &rarr;</a>'
                ].join('');
                document.getElementById('mvQpClose').addEventListener('click', function () { overlay.classList.remove('open'); });
                return;
            }

            var palette = cat.tee_palette || {
                cream: { label: 'Natural Parchment', hex: '#EFE6D4', is_dark: false },
                black: { label: 'Obsidian Black', hex: '#1D1E22', is_dark: true },
                forest: { label: 'Herbal Forest', hex: '#253D31', is_dark: true },
                burgundy: { label: 'Oxblood Rubric', hex: '#5C2024', is_dark: true }
            };
            var sizeGuide = cat.tee_size_guide || [];
            var mks = item.mockups || {};
            var standardModes = ['pod_tee', 'pod_mug', 'pod_sticker', 'digital_single'];
            var contradoModes = [
                'contrado_flax_linen_banner',
                'contrado_silk_scarf',
                'contrado_silk_necktie',
                'contrado_fabric_yardage',
                'contrado_journal_pouch',
                'contrado_fine_art_print'
            ];
            var availableModes = standardModes.concat(contradoModes);
            var mode = (preferredMode && availableModes.indexOf(preferredMode) !== -1) ? preferredMode : 'pod_tee';
            var teeColors = (mks.tee_colors && mks.tee_colors.length)
                ? mks.tee_colors
                : (Object.keys(mks.tee_mockups || {}).length ? Object.keys(mks.tee_mockups || {}) : ['cream', 'black', 'forest', 'burgundy']);
            var activeColor = teeColors[0] || 'cream';
            var activeOptSizeByMode = { pod_tee: 'M' };
            (cat.variant_templates || []).forEach(function (vt) {
                if (vt && vt.sizes && vt.sizes.length) {
                    activeOptSizeByMode[vt.variant_id] = vt.default_size || (vt.variant_id === 'pod_tee' ? 'M' : vt.sizes[0]);
                }
            });

            function renderModal() {
                var tpl = (cat.variant_templates || []).filter(function (v) { return v.variant_id === mode; })[0] || {
                    variant_id: mode,
                    label: mode,
                    short_tab_label: mode,
                    price_cents: 450,
                    fulfillment: 'digital_r2',
                    sizes: [],
                    size_prices_cents: {},
                    spec: ''
                };
                var optSizes = tpl.sizes || [];
                var activeOptSize = activeOptSizeByMode[mode] || tpl.default_size || (optSizes[0] || '');
                var unitPriceCents = (tpl.size_prices_cents && activeOptSize && tpl.size_prices_cents[activeOptSize])
                    ? tpl.size_prices_cents[activeOptSize]
                    : tpl.price_cents;

                var cartThumbSrc = item.idle_image || item.preview_image || item.anim_gif || '';
                if (mode === 'pod_tee' && mks.tee_mockups && mks.tee_mockups[activeColor]) {
                    cartThumbSrc = mks.tee_mockups[activeColor];
                } else if (mode === 'pod_mug' && mks.mug_mockup) {
                    cartThumbSrc = mks.mug_mockup;
                } else if (mode === 'pod_sticker' && mks.sticker_mockup) {
                    cartThumbSrc = mks.sticker_mockup;
                } else if (mode === 'contrado_silk_necktie' && mks.necktie_mockup) {
                    cartThumbSrc = mks.necktie_mockup;
                } else if (mode === 'digital_single') {
                    cartThumbSrc = item.anim_gif || item.idle_image || item.preview_image || '';
                }

                function buildModeBtn(mId) {
                    var mt = (cat.variant_templates || []).filter(function (v) { return v.variant_id === mId; })[0];
                    var lbl = (mt && mt.short_tab_label) || mId;
                    var isContrado = CONTRADO_GLOBAL_MODES[mId];
                    return '<button type="button" class="mv-mode-btn' + (isContrado ? ' mv-mode-btn--contrado' : '') + (mId === mode ? ' active' : '') + '" data-qp-mode="' + esc(mId) + '">' + esc(lbl) + '</button>';
                }
                var standardTabsHtml = standardModes.map(buildModeBtn).join('');
                var contradoTabsHtml = contradoModes.map(buildModeBtn).join('');

                var colorBlock = '';
                var sizeBlock = '';
                if (mode === 'pod_tee' && teeColors.length) {
                    var swatches = teeColors.map(function (ck) {
                        var pInfo = palette[ck] || { label: ck, hex: '#EFE6D4' };
                        return '<button type="button" class="mv-swatch' + (ck === activeColor ? ' active' : '') + '" data-qp-color="' + esc(ck) + '" title="' + esc(pInfo.label) + '" style="background:' + esc(pInfo.hex) + ';"></button>';
                    }).join('');
                    var activeColLabel = (palette[activeColor] && palette[activeColor].label) || activeColor;
                    colorBlock = [
                        '<div style="margin-bottom:0.7rem;">',
                        '  <div style="font-size:0.8rem; font-weight:700; margin-bottom:0.3rem;">Shirt Color: <span style="color:#8B261D;">' + esc(activeColLabel) + '</span></div>',
                        '  <div class="mv-swatch-row">' + swatches + '</div>',
                        '</div>'
                    ].join('');
                }
                if (optSizes.length) {
                    var sizesHtml = optSizes.map(function (sz) {
                        var szPrice = (tpl.size_prices_cents && tpl.size_prices_cents[sz] && tpl.size_prices_cents[sz] !== tpl.price_cents)
                            ? (' (' + fmtMoney(tpl.size_prices_cents[sz]) + ')')
                            : '';
                        return '<button type="button" class="mv-size-pill' + (sz === activeOptSize ? ' active' : '') + '" data-qp-size="' + esc(sz) + '">' + esc(sz + szPrice) + '</button>';
                    }).join('');
                    var guideRows = (mode === 'pod_tee')
                        ? sizeGuide.map(function (g) { return '<span style="margin-right:0.55rem;"><strong>' + esc(g.size) + '</strong>: ' + esc(g.chest_in) + '&Prime;x' + esc(g.length_in) + '&Prime;</span>'; }).join('')
                        : '';
                    var sizeHeading = mode === 'pod_tee' ? 'Unisex Size' : (mode === 'contrado_fabric_yardage' ? 'Textile Substrate &amp; Length' : 'Edition Size / Substrate');
                    sizeBlock = [
                        '<div style="margin-bottom:0.75rem;">',
                        '  <div style="font-size:0.8rem; font-weight:700; margin-bottom:0.3rem;">' + sizeHeading + '</div>',
                        '  <div class="mv-size-row">' + sizesHtml + '</div>',
                        (guideRows ? ('  <div style="font-size:0.72rem; color:#584C3E; margin-top:0.35rem; font-family:JetBrains Mono,monospace;">' + guideRows + '</div>') : ''),
                        '</div>'
                    ].join('');
                }

                var shipCountry = getShipCountry();
                var geo = resolveGeoFulfillment(mode, shipCountry);
                var countryOptsHtml = SHIP_COUNTRIES.map(function (c) {
                    return '<option value="' + esc(c.code) + '"' + (c.code === shipCountry ? ' selected' : '') + '>' + esc(c.label) + '</option>';
                }).join('');

                card.innerHTML = [
                    '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.8rem; border-bottom:1px solid rgba(110,92,69,0.25); padding-bottom:0.5rem;">',
                    '  <div>',
                    '    <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:1.12rem;">' + esc(item.title) + '</div>',
                    '    <div style="font-size:0.8rem; color:#584C3E;">' + esc(mks.tagline || item.folio) + '</div>',
                    '  </div>',
                    '  <button type="button" class="mv-cart-close" id="mvQpClose">&times;</button>',
                    '</div>',
                    '<div class="mv-qp-grid">',
                    '  <div class="mv-qp-stage-box">' + buildModalPreviewHtml(item, mks, mode, activeColor, activeOptSize, palette) + '</div>',
                    '  <div>',
                    '    <div class="mv-mode-group-lbl">Apparel, Mugs, Stickers &amp; 300-DPI Digital</div>',
                    '    <div class="mv-mode-tabs">' + standardTabsHtml + '</div>',
                    '    <div class="mv-mode-group-lbl">Custom Textiles, Real Silk, Wall Hangings &amp; Fine-Art Paper</div>',
                    '    <div class="mv-mode-tabs">' + contradoTabsHtml + '</div>',
                    '    <div style="font-family:Cinzel,serif; font-size:1.35rem; font-weight:700; color:#2B5942; margin-bottom:0.35rem;">' + fmtMoney(unitPriceCents) + ' USD</div>',
                    '    <p style="font-size:0.88rem; color:#584C3E; margin:0 0 0.75rem; line-height:1.45;">' + esc(tpl.spec || '') + '</p>',
                         colorBlock,
                         sizeBlock,
                    '    <button type="button" class="mv-cart-primary" id="mvQpAddBtn">Add to Cart &mdash; ' + fmtMoney(unitPriceCents) + '</button>',
                    '    <div style="margin-top:0.55rem; display:flex; justify-content:space-between; align-items:center; gap:0.4rem; flex-wrap:wrap; font-size:0.76rem; color:#584C3E;">',
                    '      <span style="font-family:JetBrains Mono,monospace; color:' + esc(geo.color) + '; font-weight:700;">' + esc(geo.badge) + '</span>',
                    '      <label style="display:inline-flex; align-items:center; gap:0.3rem;">Ship to: <select id="mvQpCountrySel" class="mv-country-sel">' + countryOptsHtml + '</select></label>',
                    '      <a href="bestiary.html" style="color:#24476B; font-weight:700; text-decoration:none;">All 84 Editions &rarr;</a>',
                    '    </div>',
                    '  </div>',
                    '</div>'
                ].join('');

                document.getElementById('mvQpClose').addEventListener('click', function () { overlay.classList.remove('open'); });
                var qCountrySel = document.getElementById('mvQpCountrySel');
                if (qCountrySel) {
                    qCountrySel.addEventListener('change', function () {
                        setShipCountry(this.value);
                        renderModal();
                    });
                }
                var mBtns = card.querySelectorAll('[data-qp-mode]');
                for (var mi = 0; mi < mBtns.length; mi++) {
                    mBtns[mi].addEventListener('click', function () {
                        mode = this.getAttribute('data-qp-mode');
                        renderModal();
                    });
                }
                var cBtns = card.querySelectorAll('[data-qp-color]');
                for (var ci = 0; ci < cBtns.length; ci++) {
                    cBtns[ci].addEventListener('click', function () {
                        activeColor = this.getAttribute('data-qp-color');
                        renderModal();
                    });
                }
                var sBtns = card.querySelectorAll('[data-qp-size]');
                for (var si = 0; si < sBtns.length; si++) {
                    sBtns[si].addEventListener('click', function () {
                        activeOptSizeByMode[mode] = this.getAttribute('data-qp-size');
                        renderModal();
                    });
                }
                document.getElementById('mvQpAddBtn').addEventListener('click', function () {
                    var colLbl = (mode === 'pod_tee' && palette[activeColor]) ? palette[activeColor].label : '';
                    var chosenColor = mode === 'pod_tee' ? activeColor : '';
                    var chosenSize = optSizes.length ? activeOptSize : '';
                    var sizeSlug = chosenSize ? chosenSize.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : '';
                    var skuParts = [item.sku_prefix, tpl.variant_id];
                    if (chosenColor) skuParts.push(chosenColor);
                    if (sizeSlug) skuParts.push(sizeSlug);
                    var geoNow = resolveGeoFulfillment(tpl.variant_id, getShipCountry());
                    addItem({
                        sku: skuParts.join('-'),
                        asset_id: item.id,
                        folio_key: item.folio_key,
                        title: item.title,
                        variant_id: tpl.variant_id,
                        variant_label: tpl.label,
                        color_key: chosenColor,
                        color_label: colLbl,
                        size: chosenSize,
                        unit_price_cents: unitPriceCents,
                        qty: 1,
                        preview_image: cartThumbSrc,
                        fulfillment: geoNow.provider,
                        product_uid: getProductUidForVariant(item, tpl.variant_id),
                        contrado_sku: CONTRADO_GLOBAL_MODES[tpl.variant_id] ? ((item.contrado_sku_prefix || '') + '-' + tpl.variant_id) : '',
                        stripe_payment_link: (item.stripe_payment_links && item.stripe_payment_links[tpl.variant_id]) || ''
                    });
                    overlay.classList.remove('open');
                    openDrawer();
                });
            }

            renderModal();
        } catch (err) {
            card.innerHTML = '<div style="color:#8B261D;">Unable to load catalog: ' + esc(err && err.message ? err.message : String(err)) + '</div>';
        }
    }

    async function mountShopPage() {
        var root = document.getElementById('mvShopRoot');
        if (!root) return;
        root.innerHTML = '<div style="padding:2rem; text-align:center;">Loading curated merch &amp; 84-asset digital archive...</div>';
        try {
            var cat = await getCatalog();
            var bundles = cat.bundles || [];
            var curated = cat.curated_merch || [];
            var allItems = cat.items || [];
            var palette = cat.tee_palette || {};
            var params = new URLSearchParams(window.location.search);
            var activeProductTab = params.get('tab') || 'tees'; // tees | ties | mugs | stickers | digital
            if (params.get('q') && !params.get('tab')) activeProductTab = 'digital';
            var activeDigitalCat = 'all';
            var searchQuery = params.get('q') || '';
            var statusMsg = params.get('status') === 'success'
                ? '<div style="background:#ECF7F0; border:1px solid #2B5942; color:#2B5942; border-radius:4px; padding:0.8rem 1rem; margin-bottom:1rem; font-weight:600;">Checkout complete. Your Stripe receipt, digital download link, and shipment tracking details will arrive by email.</div>'
                : '';

            function renderShop() {
                var tabsHtml = [
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'tees' ? ' active' : '') + '" data-prod-tab="tees">Unisex T-Shirts (' + curated.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'ties' ? ' active' : '') + '" data-prod-tab="ties">100% Silk Neckties (' + curated.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'mugs' ? ' active' : '') + '" data-prod-tab="mugs">11oz Animated-Wrap Mugs (' + curated.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'stickers' ? ' active' : '') + '" data-prod-tab="stickers">Die-Cut Vinyl Stickers (' + curated.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'digital' ? ' active' : '') + '" data-prod-tab="digital">Digital Bundles &amp; All ' + allItems.length + ' Folios</button>'
                ].join('');

                var bodyHtml = '';
                if (activeProductTab === 'tees') {
                    bodyHtml = '<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(265px, 1fr)); gap:1rem;">' + curated.map(function (m) {
                        var cols = m.tee_colors || ['cream'];
                        var defCol = cols[0];
                        var defImg = (m.tee_mockups && m.tee_mockups[defCol]) || m.preview_image;
                        var swatches = cols.map(function (ck, idx) {
                            var pi = palette[ck] || { label: ck, hex: '#EFE6D4' };
                            return '<button type="button" class="mv-swatch' + (idx === 0 ? ' active' : '') + '" data-card-color="' + esc(ck) + '" title="' + esc(pi.label) + '" style="background:' + esc(pi.hex) + ';"></button>';
                        }).join('');
                        var sizeOpts = ['S', 'M', 'L', 'XL', '2XL'].map(function (sz) {
                            return '<option value="' + sz + '"' + (sz === 'M' ? ' selected' : '') + '>Size ' + sz + '</option>';
                        }).join('');
                        return [
                            '<article data-tee-card="' + esc(m.id) + '" style="background:var(--vellum-plate,#F8F3E8); border:1px solid var(--vellum-border-strong,rgba(110,92,69,0.38)); border-radius:4px; overflow:hidden; display:flex; flex-direction:column;">',
                            '  <div style="background:#EAE2D3; cursor:pointer;" class="mv-tee-img-wrap">',
                            '    <img src="' + esc(defImg) + '" alt="' + esc(m.title) + ' Tee" class="mv-tee-photo" loading="lazy" style="width:100%; aspect-ratio:1/1; object-fit:cover; display:block;">',
                            '  </div>',
                            '  <div style="padding:0.85rem; display:flex; flex-direction:column; flex:1;">',
                            '    <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:0.95rem; margin-bottom:0.15rem;">' + esc(m.title) + '</div>',
                            '    <div style="font-size:0.78rem; color:#584C3E; margin-bottom:0.45rem;">' + esc(m.tagline) + ' &middot; <strong style="color:#2B5942;">' + fmtMoney(m.tee_price_cents) + '</strong></div>',
                            '    <div class="mv-swatch-row" style="margin-bottom:0.55rem;">' + swatches + '</div>',
                            '    <div style="display:flex; gap:0.4rem; margin-top:auto;">',
                            '      <select class="mv-tee-size-sel" style="padding:0.4rem; border:1px solid rgba(110,92,69,0.42); border-radius:3px; background:#FFFDF9; font-family:JetBrains Mono,monospace; font-size:0.76rem; font-weight:700;">' + sizeOpts + '</select>',
                            '      <button type="button" class="mv-cart-primary mv-tee-add" style="padding:0.42rem 0.65rem; font-size:0.78rem;">Add Shirt</button>',
                            '    </div>',
                            '    <button type="button" class="mv-cart-secondary mv-open-detail" style="width:100%; margin-top:0.4rem; font-size:0.76rem;">Size Chart &amp; Options</button>',
                            '  </div>',
                            '</article>'
                        ].join('');
                    }).join('') + '</div>';
                } else if (activeProductTab === 'ties') {
                    bodyHtml = '<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(265px, 1fr)); gap:1rem;">' + curated.map(function (m) {
                        var tiePrice = m.necktie_price_cents || 12800;
                        return [
                            '<article data-tie-card="' + esc(m.id) + '" style="background:var(--vellum-plate,#F8F3E8); border:1px solid var(--vellum-border-strong,rgba(110,92,69,0.38)); border-top:3px solid #7A4B16; border-radius:4px; overflow:hidden; display:flex; flex-direction:column;">',
                            '  <div style="background:#EAE2D3; cursor:pointer;" class="mv-tie-img-wrap">',
                            '    <img src="' + esc(m.necktie_mockup || m.preview_image) + '" alt="' + esc(m.title) + ' 100% Silk Satin Necktie" loading="lazy" style="width:100%; aspect-ratio:1/1; object-fit:cover; display:block;">',
                            '  </div>',
                            '  <div style="padding:0.85rem; display:flex; flex-direction:column; flex:1;">',
                            '    <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:0.95rem; margin-bottom:0.15rem;">' + esc(m.title) + ' Silk Tie</div>',
                            '    <div style="font-size:0.78rem; color:#584C3E; margin-bottom:0.45rem;">100% Real Silk Satin (58.5x3.7 in) &middot; <strong style="color:#2B5942;">' + fmtMoney(tiePrice) + '+</strong></div>',
                            '    <div style="display:flex; gap:0.4rem; margin-top:auto;">',
                            '      <select class="mv-tie-side-sel" style="padding:0.4rem; border:1px solid rgba(110,92,69,0.42); border-radius:3px; background:#FFFDF9; font-family:JetBrains Mono,monospace; font-size:0.72rem; font-weight:700;">',
                            '        <option value="Standard Single-Side (58.5x3.7 in)" data-cents="12800">Single-Side ($128)</option>',
                            '        <option value="Dual-Sided Print (58.5x3.7 in)" data-cents="14800">Dual-Sided ($148)</option>',
                            '      </select>',
                            '      <button type="button" class="mv-cart-primary mv-tie-add" style="background:#7A4B16; border-color:#5A350C; padding:0.42rem 0.65rem; font-size:0.78rem;">Add Silk Tie</button>',
                            '    </div>',
                            '    <button type="button" class="mv-cart-secondary mv-open-detail" style="width:100%; margin-top:0.4rem; font-size:0.76rem;">London UK Dispatch &amp; Options</button>',
                            '  </div>',
                            '</article>'
                        ].join('');
                    }).join('') + '</div>';
                } else if (activeProductTab === 'mugs') {
                    bodyHtml = '<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(265px, 1fr)); gap:1rem;">' + curated.map(function (m) {
                        return [
                            '<article data-mug-card="' + esc(m.id) + '" style="background:var(--vellum-plate,#F8F3E8); border:1px solid var(--vellum-border-strong,rgba(110,92,69,0.38)); border-radius:4px; overflow:hidden; display:flex; flex-direction:column;">',
                            '  <div style="background:#EAE2D3; cursor:pointer;" class="mv-mug-img-wrap">',
                            '    <img src="' + esc(m.mug_mockup || m.preview_image) + '" alt="' + esc(m.title) + ' 11oz Mug" loading="lazy" style="width:100%; aspect-ratio:1/1; object-fit:cover; display:block;">',
                            '  </div>',
                            '  <div style="padding:0.85rem; display:flex; flex-direction:column; flex:1;">',
                            '    <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:0.95rem; margin-bottom:0.15rem;">' + esc(m.title) + ' 11oz Mug</div>',
                            '    <div style="font-size:0.78rem; color:#584C3E; margin-bottom:0.65rem;">4-Frame Continuous Wrap &middot; <strong style="color:#2B5942;">' + fmtMoney(m.mug_price_cents) + '</strong></div>',
                            '    <div style="display:flex; gap:0.4rem; margin-top:auto;">',
                            '      <button type="button" class="mv-cart-primary mv-mug-add" style="padding:0.45rem 0.7rem; font-size:0.8rem;">Add Mug to Cart</button>',
                            '      <button type="button" class="mv-cart-secondary mv-open-detail" style="font-size:0.76rem;">Details</button>',
                            '    </div>',
                            '  </div>',
                            '</article>'
                        ].join('');
                    }).join('') + '</div>';
                } else if (activeProductTab === 'stickers') {
                    bodyHtml = '<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(265px, 1fr)); gap:1rem;">' + curated.map(function (m) {
                        return [
                            '<article data-sticker-card="' + esc(m.id) + '" style="background:var(--vellum-plate,#F8F3E8); border:1px solid var(--vellum-border-strong,rgba(110,92,69,0.38)); border-radius:4px; overflow:hidden; display:flex; flex-direction:column;">',
                            '  <div style="background:#EAE2D3; cursor:pointer;" class="mv-sticker-img-wrap">',
                            '    <img src="' + esc(m.sticker_mockup || m.preview_image) + '" alt="' + esc(m.title) + ' Sticker" loading="lazy" style="width:100%; aspect-ratio:1/1; object-fit:cover; display:block;">',
                            '  </div>',
                            '  <div style="padding:0.85rem; display:flex; flex-direction:column; flex:1;">',
                            '    <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:0.95rem; margin-bottom:0.15rem;">' + esc(m.title) + ' Sticker</div>',
                            '    <div style="font-size:0.78rem; color:#584C3E; margin-bottom:0.65rem;">Die-Cut Matte Vinyl (300 DPI) &middot; <strong style="color:#2B5942;">' + fmtMoney(m.sticker_price_cents) + '</strong></div>',
                            '    <div style="display:flex; gap:0.4rem; margin-top:auto;">',
                            '      <button type="button" class="mv-cart-primary mv-sticker-add" style="padding:0.45rem 0.7rem; font-size:0.8rem;">Add Sticker</button>',
                            '      <button type="button" class="mv-cart-secondary mv-open-detail" style="font-size:0.76rem;">Details</button>',
                            '    </div>',
                            '  </div>',
                            '</article>'
                        ].join('');
                    }).join('') + '</div>';
                } else {
                    var bundlesHtml = bundles.map(function (b, bIdx) {
                        var feats = (b.formats || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
                        return [
                            '<article style="background:var(--vellum-plate,#F8F3E8); border:1px solid var(--vellum-border-strong,rgba(110,92,69,0.4)); border-top:3px solid #8B261D; border-radius:4px; padding:1rem; display:flex; flex-direction:column;">',
                            '  <div style="display:flex; gap:0.75rem; align-items:center; margin-bottom:0.6rem;">',
                            '    <img src="' + esc(b.preview_image) + '" alt="' + esc(b.title) + '" style="width:72px; height:72px; object-fit:contain; background:#1E1914; border-radius:4px; flex-shrink:0;">',
                            '    <div>',
                            '      <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:0.96rem;">' + esc(b.title) + '</div>',
                            '      <div style="font-size:1.05rem; font-weight:700; color:#2B5942; margin-top:0.2rem;">' + fmtMoney(b.price_cents) + '</div>',
                            '    </div>',
                            '  </div>',
                            '  <p style="font-size:0.85rem; color:#584C3E; margin:0 0 0.45rem;">' + esc(b.subtitle) + '</p>',
                            '  <ul style="margin:0 0 0.85rem; padding-left:1.1rem; font-size:0.82rem; flex:1;">' + feats + '</ul>',
                            '  <button type="button" class="mv-cart-primary" data-mv-add-bundle="' + bIdx + '">Add Master Pack &mdash; ' + fmtMoney(b.price_cents) + '</button>',
                            '</article>'
                        ].join('');
                    }).join('');

                    bodyHtml = [
                        '<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:1rem; margin-bottom:1.6rem;">' + bundlesHtml + '</div>',
                        '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:1rem;">',
                        '  <div style="display:flex; gap:0.4rem; flex-wrap:wrap;" id="mvDigCatBar">',
                        '    <button type="button" class="btn-filter' + (activeDigitalCat === 'all' ? ' active' : '') + '" data-dig-cat="all">All 84</button>',
                        '    <button type="button" class="btn-filter' + (activeDigitalCat === 'botanical' ? ' active' : '') + '" data-dig-cat="botanical">Plants (43)</button>',
                        '    <button type="button" class="btn-filter' + (activeDigitalCat === 'beast_devil' ? ' active' : '') + '" data-dig-cat="beast_devil">Beasts &amp; Devils (19)</button>',
                        '    <button type="button" class="btn-filter' + (activeDigitalCat === 'lady' ? ' active' : '') + '" data-dig-cat="lady">Maidens (16)</button>',
                        '    <button type="button" class="btn-filter' + (activeDigitalCat === 'celestial' ? ' active' : '') + '" data-dig-cat="celestial">Sun &amp; Moon (4)</button>',
                        '    <button type="button" class="btn-filter' + (activeDigitalCat === 'figure' ? ' active' : '') + '" data-dig-cat="figure">Figures (2)</button>',
                        '  </div>',
                        '  <input type="text" id="mvDigSearch" value="' + esc(searchQuery) + '" placeholder="Filter 84 folios (e.g. f93r, dragon)..." style="min-width:240px; flex:0 1 320px; padding:0.42rem 0.7rem; border:1px solid rgba(110,92,69,0.45); border-radius:4px; background:#FFFDF9;">',
                        '</div>',
                        '<div id="mvDigGrid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(230px, 1fr)); gap:0.85rem;"></div>'
                    ].join('');
                }

                root.innerHTML = statusMsg + '<div class="mv-shop-tabs" id="mvShopTabs">' + tabsHtml + '</div>' + bodyHtml;

                var tabBtns = document.querySelectorAll('[data-prod-tab]');
                for (var ti = 0; ti < tabBtns.length; ti++) {
                    tabBtns[ti].addEventListener('click', function () {
                        activeProductTab = this.getAttribute('data-prod-tab');
                        renderShop();
                    });
                }

                // Bind Tee cards
                var teeCards = root.querySelectorAll('[data-tee-card]');
                for (var k = 0; k < teeCards.length; k++) {
                    (function (el) {
                        var id = el.getAttribute('data-tee-card');
                        var mObj = curated.filter(function (x) { return x.id === id; })[0];
                        var itemObj = findCatalogItem(cat, id);
                        var selectedCol = (mObj.tee_colors || ['cream'])[0];
                        var photo = el.querySelector('.mv-tee-photo');
                        var swatches = el.querySelectorAll('[data-card-color]');
                        for (var si = 0; si < swatches.length; si++) {
                            swatches[si].addEventListener('click', function () {
                                selectedCol = this.getAttribute('data-card-color');
                                for (var sj = 0; sj < swatches.length; sj++) {
                                    swatches[sj].classList.toggle('active', swatches[sj] === this);
                                }
                                if (photo && mObj.tee_mockups && mObj.tee_mockups[selectedCol]) {
                                    photo.src = mObj.tee_mockups[selectedCol];
                                }
                            });
                        }
                        el.querySelector('.mv-tee-img-wrap').addEventListener('click', function () { openProductModal(id, 'pod_tee'); });
                        el.querySelector('.mv-open-detail').addEventListener('click', function () { openProductModal(id, 'pod_tee'); });
                        el.querySelector('.mv-tee-add').addEventListener('click', function () {
                            var sz = el.querySelector('.mv-tee-size-sel').value;
                            var colLbl = (palette[selectedCol] && palette[selectedCol].label) || selectedCol;
                            addItem({
                                sku: mObj.sku_prefix + '-pod_tee-' + selectedCol + '-' + sz.toLowerCase(),
                                asset_id: mObj.id,
                                folio_key: mObj.folio_key,
                                title: mObj.title,
                                variant_id: 'pod_tee',
                                variant_label: 'Unisex Heavyweight Tee',
                                color_key: selectedCol,
                                color_label: colLbl,
                                size: sz,
                                unit_price_cents: mObj.tee_price_cents,
                                qty: 1,
                                preview_image: (mObj.tee_mockups && mObj.tee_mockups[selectedCol]) || mObj.preview_image,
                                fulfillment: 'gelato_local_hub',
                                product_uid: getProductUidForVariant(itemObj, 'pod_tee')
                            });
                        });
                    })(teeCards[k]);
                }

                // Bind Silk Necktie cards
                var tieCards = root.querySelectorAll('[data-tie-card]');
                for (var tk = 0; tk < tieCards.length; tk++) {
                    (function (el) {
                        var id = el.getAttribute('data-tie-card');
                        var mObj = curated.filter(function (x) { return x.id === id; })[0];
                        var itemObj = findCatalogItem(cat, id);
                        el.querySelector('.mv-tie-img-wrap').addEventListener('click', function () { openProductModal(id, 'contrado_silk_necktie'); });
                        el.querySelector('.mv-open-detail').addEventListener('click', function () { openProductModal(id, 'contrado_silk_necktie'); });
                        el.querySelector('.mv-tie-add').addEventListener('click', function () {
                            var sel = el.querySelector('.mv-tie-side-sel');
                            var opt = sel && sel.options[sel.selectedIndex];
                            var sz = sel ? sel.value : 'Standard Single-Side (58.5x3.7 in)';
                            var cents = (opt && Number(opt.getAttribute('data-cents'))) || 12800;
                            addItem({
                                sku: mObj.sku_prefix + '-contrado_silk_necktie',
                                asset_id: mObj.id,
                                folio_key: mObj.folio_key,
                                title: mObj.title + ' 100% Silk Satin Necktie',
                                variant_id: 'contrado_silk_necktie',
                                variant_label: '100% Real Silk Satin Necktie',
                                size: sz,
                                unit_price_cents: cents,
                                qty: 1,
                                preview_image: mObj.necktie_mockup || mObj.preview_image,
                                fulfillment: 'contrado_helix_uk',
                                contrado_sku: ((itemObj && itemObj.contrado_sku_prefix) || 'MV-CNTR') + '-contrado_silk_necktie'
                            });
                        });
                    })(tieCards[tk]);
                }

                // Bind Mug cards
                var mugCards = root.querySelectorAll('[data-mug-card]');
                for (var mk = 0; mk < mugCards.length; mk++) {
                    (function (el) {
                        var id = el.getAttribute('data-mug-card');
                        var mObj = curated.filter(function (x) { return x.id === id; })[0];
                        var itemObj = findCatalogItem(cat, id);
                        el.querySelector('.mv-mug-img-wrap').addEventListener('click', function () { openProductModal(id, 'pod_mug'); });
                        el.querySelector('.mv-open-detail').addEventListener('click', function () { openProductModal(id, 'pod_mug'); });
                        el.querySelector('.mv-mug-add').addEventListener('click', function () {
                            addItem({
                                sku: mObj.sku_prefix + '-pod_mug',
                                asset_id: mObj.id,
                                folio_key: mObj.folio_key,
                                title: mObj.title + ' 11oz Mug',
                                variant_id: 'pod_mug',
                                variant_label: '4-Frame Ceramic Mug Wrap',
                                unit_price_cents: mObj.mug_price_cents,
                                qty: 1,
                                preview_image: mObj.mug_mockup || mObj.preview_image,
                                fulfillment: 'gelato_local_hub',
                                product_uid: getProductUidForVariant(itemObj, 'pod_mug')
                            });
                        });
                    })(mugCards[mk]);
                }

                // Bind Sticker cards
                var stCards = root.querySelectorAll('[data-sticker-card]');
                for (var sk = 0; sk < stCards.length; sk++) {
                    (function (el) {
                        var id = el.getAttribute('data-sticker-card');
                        var mObj = curated.filter(function (x) { return x.id === id; })[0];
                        var itemObj = findCatalogItem(cat, id);
                        el.querySelector('.mv-sticker-img-wrap').addEventListener('click', function () { openProductModal(id, 'pod_sticker'); });
                        el.querySelector('.mv-open-detail').addEventListener('click', function () { openProductModal(id, 'pod_sticker'); });
                        el.querySelector('.mv-sticker-add').addEventListener('click', function () {
                            addItem({
                                sku: mObj.sku_prefix + '-pod_sticker',
                                asset_id: mObj.id,
                                folio_key: mObj.folio_key,
                                title: mObj.title + ' Vinyl Sticker',
                                variant_id: 'pod_sticker',
                                variant_label: 'Die-Cut Matte Vinyl Sticker',
                                unit_price_cents: mObj.sticker_price_cents,
                                qty: 1,
                                preview_image: mObj.sticker_mockup || mObj.preview_image,
                                fulfillment: 'gelato_local_hub',
                                product_uid: getProductUidForVariant(itemObj, 'pod_sticker')
                            });
                        });
                    })(stCards[sk]);
                }

                // Bind Digital tab bundles & 84-item grid
                var bBtns = root.querySelectorAll('[data-mv-add-bundle]');
                for (var bi = 0; bi < bBtns.length; bi++) {
                    bBtns[bi].addEventListener('click', function () {
                        var b = bundles[Number(this.getAttribute('data-mv-add-bundle'))];
                        if (!b) return;
                        addItem({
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
                    });
                }

                var digGrid = document.getElementById('mvDigGrid');
                if (digGrid) {
                    var digCatBar = document.getElementById('mvDigCatBar');
                    var digSearch = document.getElementById('mvDigSearch');
                    function renderDigitalGrid() {
                        var q = (digSearch.value || '').trim().toLowerCase();
                        var filtered = allItems.filter(function (it) {
                            if (activeDigitalCat === 'beast_devil') {
                                if (it.category !== 'beast' && it.category !== 'devil') return false;
                            } else if (activeDigitalCat !== 'all' && it.category !== activeDigitalCat) {
                                return false;
                            }
                            if (q) {
                                var hay = [it.id, it.folio_key, it.title, it.folio].join(' ').toLowerCase();
                                if (hay.indexOf(q) === -1) return false;
                            }
                            return true;
                        });
                        digGrid.innerHTML = filtered.map(function (it) {
                            return [
                                '<article style="background:var(--vellum-plate,#F8F3E8); border:1px solid rgba(110,92,69,0.36); border-radius:4px; padding:0.75rem; display:flex; flex-direction:column;">',
                                '  <div style="background:#1E1914; border-radius:3px; height:150px; display:flex; align-items:center; justify-content:center; margin-bottom:0.55rem; position:relative;">',
                                '    <img src="' + esc(it.preview_image) + '" alt="' + esc(it.title) + '" loading="lazy" style="max-width:90%; max-height:138px; object-fit:contain;">',
                                '    <span style="position:absolute; top:5px; left:5px; font-family:JetBrains Mono,monospace; font-size:0.66rem; background:rgba(248,243,232,0.92); color:#8B261D; padding:0.08rem 0.32rem; border-radius:3px; font-weight:700;">' + esc(it.folio_key) + '</span>',
                                '  </div>',
                                '  <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:0.88rem; margin-bottom:0.18rem;">' + esc(it.title) + '</div>',
                                '  <div style="font-size:0.75rem; color:#584C3E; margin-bottom:0.5rem; flex:1;">300-DPI Hero + Mug Wrap + GIF + 4 HD Frames</div>',
                                '  <button type="button" class="mv-cart-primary" data-dig-add="' + esc(it.id) + '" style="padding:0.4rem 0.65rem; font-size:0.78rem;">Add Digital Pack &mdash; $4.50</button>',
                                '</article>'
                            ].join('');
                        }).join('') || '<div style="grid-column:1/-1; padding:1.5rem; text-align:center;">No matching digital specimens.</div>';

                        var dBtns = digGrid.querySelectorAll('[data-dig-add]');
                        for (var di = 0; di < dBtns.length; di++) {
                            dBtns[di].addEventListener('click', function () {
                                var it = findCatalogItem(cat, this.getAttribute('data-dig-add'));
                                if (!it) return;
                                addItem({
                                    sku: it.sku_prefix + '-digital_single',
                                    asset_id: it.id,
                                    folio_key: it.folio_key,
                                    title: it.title + ' (Digital Pack)',
                                    variant_id: 'digital_single',
                                    variant_label: '300-DPI + GIF + 4 HD Frames',
                                    unit_price_cents: 450,
                                    qty: 1,
                                    preview_image: it.preview_image,
                                    fulfillment: 'digital_r2'
                                });
                            });
                        }
                    }

                    digCatBar.addEventListener('click', function (ev) {
                        var b = ev.target && ev.target.closest ? ev.target.closest('[data-dig-cat]') : null;
                        if (!b) return;
                        activeDigitalCat = b.getAttribute('data-dig-cat');
                        var allB = digCatBar.querySelectorAll('[data-dig-cat]');
                        for (var x = 0; x < allB.length; x++) allB[x].classList.toggle('active', allB[x] === b);
                        renderDigitalGrid();
                    });
                    digSearch.addEventListener('input', function () {
                        searchQuery = digSearch.value;
                        renderDigitalGrid();
                    });
                    renderDigitalGrid();
                }
            }

            renderShop();
        } catch (err) {
            root.innerHTML = '<div style="padding:2rem; color:#8B261D;">Failed to load storefront catalog: ' + esc(err && err.message ? err.message : String(err)) + '</div>';
        }
    }

    function init() {
        ensureDrawerDom();
        updateBadges();
        var cartBtn = document.getElementById('mvHeaderCartBtn');
        if (cartBtn && !cartBtn._mvBound) {
            cartBtn._mvBound = true;
            cartBtn.addEventListener('click', openDrawer);
        }
        mountShopPage();
    }

    window.MV_CART = {
        addItem: addItem,
        openDrawer: openDrawer,
        closeDrawer: closeDrawer,
        quickPick: openProductModal,
        openProductModal: openProductModal,
        resolveGeoFulfillment: resolveGeoFulfillment,
        getShipCountry: getShipCountry,
        setShipCountry: setShipCountry,
        getCount: function () {
            return loadCartItems().reduce(function (acc, it) { return acc + (Number(it.qty) || 1); }, 0);
        },
        updateBadges: updateBadges,
        getCatalog: getCatalog
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
