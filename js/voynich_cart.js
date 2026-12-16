/* THE MECHANICAL VOYNICH · OPTION A PRODUCT-FIRST STOREFRONT & CART CONTROLLER */
(function () {
    'use strict';
    if (window.MV_CART) return;

    var MV_BASE_PREFIX = (typeof window !== 'undefined' && window.location && String(window.location.pathname || '').indexOf('/p/') !== -1) ? '../' : '';
    var STORAGE_KEY = 'mv_shop_cart_v1';
    var SHIP_COUNTRY_KEY = 'mv_ship_country_v1';
    var CATALOG_URL = MV_BASE_PREFIX + 'data/shop_catalog.json' + '?v=20261215l';
    var GERMPLASM_URL = MV_BASE_PREFIX + 'data/voynich_germplasm_links.json' + '?v=20261215l';
    var catalogPromise = null;
    var catalogCache = null;
    var germplasmPromise = null;
    var germplasmCache = (typeof window !== 'undefined' && window.VOYNICH_GERMPLASM_DATA) ? window.VOYNICH_GERMPLASM_DATA : null;

    var GERMPLASM_FORMAT_LABELS = {
        seed: 'Seeds',
        plant: 'Live Plant',
        dried: 'Dried Herb / Root',
        tincture: 'Liquid Extract'
    };

    var EU_UK_COUNTRIES = {
        GB: 1, UK: 1, IE: 1, FR: 1, DE: 1, IT: 1, ES: 1, NL: 1, BE: 1, PT: 1,
        AT: 1, PL: 1, SE: 1, DK: 1, FI: 1, NO: 1, CH: 1, CZ: 1, GR: 1, HU: 1, RO: 1, BG: 1
    };
    var NORTH_AMERICA_COUNTRIES = { US: 1, CA: 1, MX: 1 };
    var CONTRADO_GLOBAL_MODES = {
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
        contrado_fine_art_print: 1,
        physical_sample_swatch: 1
    };
    var SWATCH_ELIGIBLE_MODES = {
        jacquard_woven_throw: 1,
        woven_area_rug: 1,
        contrado_flax_linen_banner: 1,
        custom_wallpaper: 1,
        contrado_fabric_yardage: 1
    };
    var FEED_CODE_BY_VARIANT = {
        contrado_fine_art_print: 'prt',
        contrado_silk_necktie: 'tie',
        contrado_silk_scarf: 'scf',
        contrado_silk_pocket_square: 'psq',
        contrado_flax_linen_banner: 'hng',
        jacquard_woven_throw: 'thr',
        woven_area_rug: 'rug',
        custom_wallpaper: 'wlp',
        contrado_fabric_yardage: 'fab',
        contrado_journal_pouch: 'jrn',
        contrado_desk_mat: 'dsk'
    };
    var SWATCH_CODE_KEY = 'mv_swatch_credit_code_v1';
    var DUAL_LAYOUT_MODES = {
        contrado_flax_linen_banner: 1,
        jacquard_woven_throw: 1,
        woven_area_rug: 1,
        custom_wallpaper: 1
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
        if (vid === 'physical_sample_swatch') {
            return {
                provider: 'contrado_helix_uk',
                badge: 'Sample Swatch (Free Ship + $18 Credit)',
                color: '#2B5942',
                note: 'Dispatched free with automatic $18 credit toward full-size throw, rug, bolt, or wallpaper.'
            };
        }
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

    function resolveRelAsset(src) {
        var s = String(src || '').trim();
        if (!s) return '';
        if (/^https?:\/\/|^\//i.test(s) || s.indexOf('../') === 0 || s.indexOf('data:') === 0) return s;
        return MV_BASE_PREFIX + s;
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

    function getGermplasmCatalog() {
        if (typeof window !== 'undefined' && window.VOYNICH_GERMPLASM_DATA) {
            germplasmCache = window.VOYNICH_GERMPLASM_DATA;
            return Promise.resolve(germplasmCache);
        }
        if (germplasmCache) return Promise.resolve(germplasmCache);
        if (!germplasmPromise) {
            germplasmPromise = fetch(GERMPLASM_URL)
                .then(function (r) {
                    if (!r.ok) throw new Error('Failed to load ' + GERMPLASM_URL);
                    return r.json();
                })
                .then(function (data) {
                    germplasmCache = data;
                    if (typeof window !== 'undefined') window.VOYNICH_GERMPLASM_DATA = data;
                    return data;
                })
                .catch(function () { return null; });
        }
        return germplasmPromise;
    }

    function getGermplasmSync() {
        if (typeof window !== 'undefined' && window.VOYNICH_GERMPLASM_DATA) {
            germplasmCache = window.VOYNICH_GERMPLASM_DATA;
        }
        return germplasmCache;
    }

    function resolveGermplasmTaxonSync(opts) {
        var cat = getGermplasmSync();
        if (!cat || !cat.taxa) return null;
        var taxa = cat.taxa;
        var aliases = cat.aliases || {};
        var o = opts || {};
        var candidates = [];
        if (o.taxonKey) candidates.push(String(o.taxonKey).toLowerCase().trim());
        if (o.folioKey) {
            var fk = String(o.folioKey).toLowerCase().trim();
            candidates.push(fk);
            candidates.push('f' + fk.replace(/^f/, ''));
        }
        if (o.slug) candidates.push(String(o.slug).toLowerCase().trim());
        if (o.scientificName) {
            var bn = String(o.scientificName).toLowerCase().replace(/[^a-z\s]/g, ' ').trim().split(/\s+/).slice(0, 2).join(' ');
            if (bn) candidates.push(bn);
        }
        for (var i = 0; i < candidates.length; i++) {
            var k = candidates[i];
            if (!k) continue;
            var hit = taxa[k] || (aliases[k] ? taxa[aliases[k]] : null);
            if (hit && hit.safety_tier === 'STANDARD_MEDICINAL') {
                return hit;
            }
        }
        return null;
    }

    function wrapAffiliateUrl(destUrl, partnerMeta, cfg, folioRef) {
        if (!destUrl) return '';
        if (!partnerMeta || partnerMeta.is_affiliate === false) return destUrl;
        var c = cfg || {};
        var pk = String(partnerMeta.key || '');
        if (partnerMeta.network === 'awin' && c.awin_publisher_id && partnerMeta.awinmid) {
            return 'https://www.awin1.com/cread.php?awinmid=' + encodeURIComponent(String(partnerMeta.awinmid)) +
                '&awinaffid=' + encodeURIComponent(String(c.awin_publisher_id)) +
                '&clickref=' + encodeURIComponent('voynich_' + (folioRef || 'cart')) +
                '&ued=' + encodeURIComponent(destUrl);
        }
        var sep = destUrl.indexOf('?') === -1 ? '?' : '&';
        if (pk === 'mountain_rose' && c.mrh_referral_code) {
            return destUrl + sep + 'rfsn=' + encodeURIComponent(String(c.mrh_referral_code));
        }
        if (pk === 'grow_organic' && c.grow_organic_pap_id) {
            return destUrl + sep + 'a_aid=' + encodeURIComponent(String(c.grow_organic_pap_id));
        }
        if (pk === 'seeds_now' && c.seeds_now_ref_code) {
            return destUrl + sep + 'rfsn=' + encodeURIComponent(String(c.seeds_now_ref_code));
        }
        if (pk === 'eden_brothers' && c.eden_brothers_partnerize_id) {
            return destUrl + sep + 'camref=' + encodeURIComponent(String(c.eden_brothers_partnerize_id));
        }
        if (pk === 'herb_pharm' && c.herb_pharm_ref_code) {
            return destUrl + sep + 'rfsn=' + encodeURIComponent(String(c.herb_pharm_ref_code));
        }
        return destUrl;
    }

    function buildPartnerItemUrl(it, gcat) {
        var partners = (gcat && gcat.partners) || {};
        var cfg = (gcat && gcat.affiliate_config) || {};
        var pm = partners[it.partner_key] || { key: it.partner_key, is_affiliate: it.is_affiliate !== false };
        return wrapAffiliateUrl(String(it.external_url || ''), pm, cfg, it.folio_key || it.taxon_key || 'item');
    }

    function buildPartnerMultiCartUrl(groupItems, partnerMeta, shipCountry, gcat) {
        if (!partnerMeta || partnerMeta.platform !== 'shopify' || !partnerMeta.domain) return '';
        var pairs = [];
        var refs = [];
        for (var i = 0; i < groupItems.length; i++) {
            var it = groupItems[i];
            var vid = Number(it.shopify_variant_id) || 0;
            var qty = Math.max(1, Number(it.qty) || 1);
            if (vid > 0) {
                pairs.push(String(vid) + ':' + String(qty));
                refs.push(it.folio_key || it.taxon_key || 'item');
            }
        }
        if (!pairs.length) return '';
        var cc = String(shipCountry || 'US').trim().toUpperCase() || 'US';
        var rawCart = 'https://' + partnerMeta.domain + '/cart/' + pairs.join(',') +
            '?storefront=true&checkout[shipping_address][country]=' + encodeURIComponent(cc);
        var cfg = (gcat && gcat.affiliate_config) || {};
        return wrapAffiliateUrl(rawCart, partnerMeta, cfg, refs.slice(0, 4).join('_'));
    }

    function notifyCartChange() {
        try {
            window.dispatchEvent(new CustomEvent('mvCartUpdated'));
        } catch (e) {}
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
            '.mv-cntr-yard { width:86%; height:78%; background:#EFE5D0; border:1px dashed rgba(110,92,69,0.62); box-shadow:0 10px 22px rgba(20,16,12,0.22); display:grid; grid-template-columns:repeat(3, 1fr); grid-template-rows:repeat(2, 1fr); gap:6px; padding:12px; box-sizing:border-box; position:relative; }',
            '.mv-cntr-book { width:62%; height:80%; background:linear-gradient(90deg, #5F1A14 0 14%, #8B261D 14% 17%, #DFD2B8 17% 100%); border:2px solid #6E1C15; border-radius:3px 7px 7px 3px; box-shadow:8px 14px 24px rgba(20,16,12,0.32); display:flex; align-items:center; justify-content:center; padding:10% 8% 10% 20%; box-sizing:border-box; position:relative; }',
            '.mv-cntr-pouch { width:76%; height:58%; background:linear-gradient(160deg, #4B1D24, #2E1015); border:2px solid #C69B49; border-radius:8px; box-shadow:0 12px 24px rgba(20,16,12,0.34); display:flex; align-items:center; justify-content:center; padding:8%; box-sizing:border-box; position:relative; }',
            '.mv-cntr-frame { width:78%; height:86%; background:#2C2017; padding:12px; box-sizing:border-box; box-shadow:0 14px 28px rgba(20,16,12,0.36); display:flex; }',
            '.mv-cntr-mat { flex:1; background:#FAF5EA; border:1px solid #CBB99B; padding:12%; box-sizing:border-box; display:flex; align-items:center; justify-content:center; }',
            '.mv-germplasm-box { background:#EFE6D4; border:1px solid rgba(43,89,66,0.42); border-left:3px solid #2B5942; border-radius:4px; padding:0.55rem 0.65rem; margin-bottom:0.65rem; }',
            '.mv-germplasm-hdr { display:flex; justify-content:space-between; align-items:center; gap:0.35rem; flex-wrap:wrap; margin-bottom:0.38rem; }',
            '.mv-germplasm-tag { font-family:"JetBrains Mono", monospace; font-size:0.64rem; font-weight:700; text-transform:uppercase; letter-spacing:0.04em; color:#2B5942; }',
            '.mv-germplasm-sub { font-size:0.71rem; color:#584C3E; }',
            '.mv-germplasm-btns { display:flex; gap:0.35rem; flex-wrap:wrap; }',
            '.mv-germplasm-btn { background:#FFFDF9; color:#2B5942; border:1px solid rgba(43,89,66,0.52); border-radius:3px; padding:0.28rem 0.52rem; font-size:0.74rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:0.25rem; }',
            '.mv-germplasm-btn:hover { background:rgba(43,89,66,0.12); }',
            '.mv-germplasm-btn.in-list { background:#2B5942; color:#FFFDF9; border-color:#1F4431; }',
            '.mv-partner-sec-hdr { font-family:"Cinzel", Georgia, serif; font-size:0.86rem; font-weight:700; color:#2B5942; border-bottom:1px solid rgba(43,89,66,0.3); padding-bottom:0.28rem; margin:0.45rem 0 0.25rem; display:flex; justify-content:space-between; align-items:center; }',
            '.mv-studio-sec-hdr { font-family:"Cinzel", Georgia, serif; font-size:0.86rem; font-weight:700; color:#8B261D; border-bottom:1px solid rgba(139,38,29,0.28); padding-bottom:0.28rem; margin:0.15rem 0 0.25rem; display:flex; justify-content:space-between; align-items:center; }',
            '.mv-partner-group { background:#F5EFE2; border:1px solid rgba(43,89,66,0.34); border-radius:4px; padding:0.65rem; display:flex; flex-direction:column; gap:0.45rem; }',
            '.mv-partner-handoff-btn { display:block; text-align:center; text-decoration:none; background:#2B5942; color:#FFFDF9; border:1px solid #1E4230; border-radius:4px; padding:0.5rem 0.7rem; font-family:"Cinzel", Georgia, serif; font-size:0.76rem; font-weight:700; cursor:pointer; }',
            '.mv-partner-handoff-btn:hover { background:#214834; }'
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
                '  <div style="font-family:Cinzel,serif; font-size:1.05rem; color:#8B261D; margin-bottom:0.45rem;">Your Cart &amp; Specimen List Is Empty</div>',
                '  <p style="font-size:0.94rem; line-height:1.5; margin:0 0 1rem;">Add Bestiary prints, silk ties, or 2D cels for Stripe checkout — or save verified seeds, live plants &amp; organic herbs from the Botanical Index to hand off to partner nurseries.</p>',
                '  <div style="display:flex; gap:0.5rem; justify-content:center; flex-wrap:wrap;">',
                '    <a href="bestiary.html" class="mv-cart-primary" style="display:inline-block; text-decoration:none; width:auto; padding:0.55rem 1rem;">Browse 84 Prints &rarr;</a>',
                '    <a href="dossier.html" class="mv-cart-secondary" style="display:inline-block; text-decoration:none; padding:0.55rem 1rem; border-color:#2B5942; color:#2B5942; font-weight:700;">Browse Herbs &amp; Seeds &rarr;</a>',
                '  </div>',
                '</div>'
            ].join('');
            foot.innerHTML = '<div style="font-size:0.8rem; color:#584C3E; text-align:center;">Studio prints ship via Stripe &middot; Botanical specimens route directly to partner nurseries</div>';
            updateBadges();
            return;
        }

        var shipCountry = getShipCountry();
        var countryOptsHtml = SHIP_COUNTRIES.map(function (c) {
            return '<option value="' + esc(c.code) + '"' + (c.code === shipCountry ? ' selected' : '') + '>' + esc(c.label) + '</option>';
        }).join('');

        var studioItems = [];
        var partnerItems = [];
        for (var k = 0; k < items.length; k++) {
            var rawIt = Object.assign({}, items[k], { _drawerIdx: k });
            if (rawIt.fulfillment === 'external_partner') partnerItems.push(rawIt);
            else studioItems.push(rawIt);
        }

        var subtotalCents = 0;
        var hasContrado = false;
        var hasRegionalPod = false;
        var hasDigital = false;
        var studioRowsHtml = studioItems.map(function (it) {
            var idx = it._drawerIdx;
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
                '  <img class="mv-cart-thumb" src="' + esc(resolveRelAsset(it.preview_image || 'assets/cels/f93r_sunflower_idle.png')) + '" alt="' + esc(it.title) + '">',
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

        var gcat = getGermplasmSync() || {};
        var partnersMeta = gcat.partners || {};
        var cfgAff = gcat.affiliate_config || {};
        var partnerHtml = '';
        if (partnerItems.length) {
            var groupsOrder = [];
            var groupsMap = {};
            for (var p = 0; p < partnerItems.length; p++) {
                var pit = partnerItems[p];
                var pk = String(pit.partner_key || 'partner');
                if (!groupsMap[pk]) {
                    groupsMap[pk] = [];
                    groupsOrder.push(pk);
                }
                groupsMap[pk].push(pit);
            }

            var groupsHtml = groupsOrder.map(function (pk) {
                var grp = groupsMap[pk];
                var pm = partnersMeta[pk] || { key: pk, name: grp[0].partner_name || pk, platform: 'external', is_affiliate: grp[0].is_affiliate !== false, us_only_shipping: true };
                var isAff = pm.is_affiliate !== false;
                var relAttr = isAff ? 'sponsored noopener' : 'noopener';
                var pBadgeText = isAff ? ('Affiliate Partner · ' + (pm.commission_label ? 'External Checkout' : 'External Checkout')) : 'Verified Seed Bank · Direct Link';
                var pBadgeCol = isAff ? '#7A4B16' : '#2B5942';

                var customsHtml = '';
                if (shipCountry !== 'US' && pm.us_only_shipping) {
                    customsHtml = [
                        '<div style="background:#FFF8E7; border:1px solid #C69B49; border-radius:3px; padding:0.42rem 0.55rem; font-size:0.73rem; color:#584C3E; line-height:1.35;">',
                        '  <strong>' + esc(shipCountry) + ' Customs Notice:</strong> US seed and live-plant nurseries ship primarily within the United States; verify phytosanitary import rules in ' + esc(shipCountry) + ' before ordering.',
                        '</div>'
                    ].join('');
                }

                var itemRows = grp.map(function (it) {
                    var idx = it._drawerIdx;
                    var q = Math.max(1, Number(it.qty) || 1);
                    var pUrl = buildPartnerItemUrl(it, gcat);
                    var refPrice = (Number(it.unit_price_cents) || 0) > 0
                        ? (fmtMoney(it.unit_price_cents) + (it.sku_label ? (' / ' + esc(it.sku_label)) : ' ref'))
                        : 'Choose packet/wt at partner';
                    var openStatus = it.opened ? '<span style="color:#2B5942; font-weight:700; font-size:0.72rem;">&#10003; Opened</span>' : '';
                    return [
                        '<div class="mv-cart-row" style="padding:0.5rem;">',
                        '  <img class="mv-cart-thumb" style="width:52px; height:52px;" src="' + esc(it.preview_image || 'assets/images/25v.svg') + '" alt="' + esc(it.title) + '" onerror="this.onerror=null; this.src=\'assets/images/25v.svg\';">',
                        '  <div style="min-width:0;">',
                        '    <div style="font-family:Cinzel,serif; font-size:0.84rem; font-weight:700; color:#261F18; line-height:1.2;">' + esc(it.title) + '</div>',
                        '    <div style="font-size:0.74rem; color:#584C3E; font-style:italic;">' + esc(it.scientific_name || '') + '</div>',
                        '    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.3rem; margin-top:0.2rem; flex-wrap:wrap;">',
                        '      <span style="font-family:JetBrains Mono,monospace; font-size:0.68rem; color:#2B5942; border:1px solid rgba(43,89,66,0.45); border-radius:3px; padding:0.06rem 0.3rem;">' + esc(it.variant_label || GERMPLASM_FORMAT_LABELS[it.format] || 'Specimen') + '</span>',
                        '      <span style="font-size:0.74rem; color:#584C3E;">' + refPrice + '</span>',
                        '    </div>',
                        '    <div style="display:flex; align-items:center; gap:0.32rem; margin-top:0.32rem; flex-wrap:wrap;">',
                        '      <button type="button" class="mv-cart-qty-btn" data-mv-qty="-1" data-mv-idx="' + idx + '" aria-label="Decrease quantity">&minus;</button>',
                        '      <span style="font-family:JetBrains Mono,monospace; font-size:0.78rem; min-width:18px; text-align:center;">' + q + '</span>',
                        '      <button type="button" class="mv-cart-qty-btn" data-mv-qty="1" data-mv-idx="' + idx + '" aria-label="Increase quantity">+</button>',
                        '      <a href="' + esc(pUrl) + '" target="_blank" rel="' + relAttr + '" data-mv-mark-open="' + idx + '" style="margin-left:auto; font-size:0.74rem; font-weight:700; color:#24476B; text-decoration:none; border:1px solid rgba(36,71,107,0.4); border-radius:3px; padding:0.12rem 0.42rem;">Open &#8599;</a>',
                               openStatus,
                        '      <button type="button" class="mv-cart-secondary" data-mv-remove="' + idx + '" style="padding:0.12rem 0.38rem; font-size:0.7rem;">&times;</button>',
                        '    </div>',
                        '  </div>',
                        '</div>'
                    ].join('');
                }).join('');

                var multiUrl = buildPartnerMultiCartUrl(grp, pm, shipCountry, gcat);
                var multiIdxs = grp.filter(function (x) { return Number(x.shopify_variant_id) > 0; }).map(function (x) { return x._drawerIdx; });
                var handoffBtnHtml = '';
                if (multiUrl && multiIdxs.length) {
                    handoffBtnHtml = '<a href="' + esc(multiUrl) + '" target="_blank" rel="' + relAttr + '" class="mv-partner-handoff-btn" data-mv-mark-group="' + esc(multiIdxs.join(',')) + '">Pass ' + multiIdxs.length + ' Item' + (multiIdxs.length > 1 ? 's' : '') + ' Directly to ' + esc(pm.name) + ' Cart &#8599;</a>';
                }

                return [
                    '<div class="mv-partner-group">',
                    '  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.35rem; flex-wrap:wrap;">',
                    '    <strong style="font-family:Cinzel,serif; font-size:0.84rem; color:#261F18;">' + esc(pm.name) + '</strong>',
                    '    <span style="font-family:JetBrains Mono,monospace; font-size:0.63rem; color:' + pBadgeCol + '; border:1px solid ' + pBadgeCol + '; border-radius:3px; padding:0.06rem 0.32rem;">' + esc(pBadgeText) + '</span>',
                    '  </div>',
                         customsHtml,
                         itemRows,
                         handoffBtnHtml,
                    '</div>'
                ].join('');
            }).join('');

            partnerHtml = [
                '<div class="mv-partner-sec-hdr">',
                '  <span>Partner Herb &amp; Seed List (' + partnerItems.length + ')</span>',
                '  <span style="font-family:JetBrains Mono,monospace; font-size:0.65rem; color:#584C3E;">External Checkout</span>',
                '</div>',
                '<div style="background:#FAF5EA; border:1px solid rgba(110,92,69,0.28); border-radius:3px; padding:0.45rem 0.6rem; font-size:0.74rem; color:#584C3E; line-height:1.38;">',
                '  <strong>Affiliate &amp; Nursery Notice:</strong> Fulfilled directly by independent nurseries &amp; apothecaries — not billed or shipped by Voynich Studio. Affiliate links may earn a research commission at no extra cost.',
                '</div>',
                groupsHtml,
                '<div style="display:flex; gap:0.35rem; flex-wrap:wrap; margin-top:0.2rem;">',
                '  <button type="button" class="mv-cart-secondary" id="mvCartPrintListBtn" style="flex:1; font-size:0.74rem; border-color:#2B5942; color:#2B5942; font-weight:700;">Print / Save Sheet</button>',
                '  <button type="button" class="mv-cart-secondary" id="mvCartShareListBtn" style="flex:1; font-size:0.74rem; border-color:#24476B; color:#24476B; font-weight:700;">Copy Share Link</button>',
                '  <button type="button" class="mv-cart-secondary" id="mvCartClearPartnerBtn" style="font-size:0.74rem;">Clear List</button>',
                '</div>'
            ].join('');
        }

        var studioSectionHtml = '';
        if (studioItems.length) {
            studioSectionHtml = [
                '<div class="mv-studio-sec-hdr">',
                '  <span>Voynich Studio Order (' + studioItems.length + ')</span>',
                '  <span style="font-family:JetBrains Mono,monospace; font-size:0.65rem; color:#8B261D;">Direct Stripe</span>',
                '</div>',
                studioRowsHtml
            ].join('');
        }

        body.innerHTML = [
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; background:#EFE6D4; border:1px solid rgba(110,92,69,0.28); border-radius:4px; padding:0.45rem 0.65rem;">',
            '  <label for="mvDrawerCountrySel" style="font-size:0.78rem; font-weight:700; color:#584C3E;">Ship To:</label>',
            '  <select id="mvDrawerCountrySel" class="mv-country-sel">' + countryOptsHtml + '</select>',
            '</div>',
            studioSectionHtml,
            partnerHtml,
            '<div id="mvCartCheckoutNotice" style="margin-top:0.4rem;"></div>'
        ].join('');

        var routeSummaryParts = [];
        if (hasContrado) routeSummaryParts.push('London, UK Specialty Textile Dispatch');
        if (hasRegionalPod) routeSummaryParts.push('Regional Print Fulfillment');
        if (hasDigital) routeSummaryParts.push('Digital Download');

        var hasSwatchInCart = studioItems.some(function (it) { return it.variant_id === 'physical_sample_swatch'; });
        var hasEligibleFullInCart = studioItems.some(function (it) {
            return it.variant_id !== 'physical_sample_swatch' && (Number(it.unit_price_cents) || 0) >= 5400;
        });
        var savedSwatchCode = '';
        try { savedSwatchCode = String(window.localStorage.getItem(SWATCH_CODE_KEY) || '').trim(); } catch (e) {}
        var swatchBundleDiscountCents = (hasSwatchInCart && hasEligibleFullInCart) ? 1800 : 0;
        var netSubtotalCents = Math.max(0, subtotalCents - swatchBundleDiscountCents);

        if (studioItems.length > 0) {
            var shipNote = 'Studio Dispatch (' + shipCountry + '): ' + routeSummaryParts.join(' + ') + (netSubtotalCents >= 18000 ? ' · Qualifies for FREE tracked shipping ($180+).' : ' · Consolidated tracked courier calculated at Stripe checkout.') + (partnerItems.length ? ' External herb/seed items are checked out directly at the partner links above.' : '');
            var discountHtml = swatchBundleDiscountCents
                ? '<div style="display:flex; justify-content:space-between; font-size:0.82rem; color:#2B5942; font-weight:700; margin-bottom:0.25rem;"><span>$18 Sample Swatch Bundle Credit</span><span>&minus;$18.00 USD</span></div>'
                : '';
            var swatchCodeHtml = hasEligibleFullInCart && !hasSwatchInCart
                ? ('<div style="margin-bottom:0.5rem; display:flex; gap:0.35rem; align-items:center;"><input type="text" id="mvCartSwatchCodeInp" value="' + esc(savedSwatchCode) + '" placeholder="Have a Swatch Credit Code (SW18-...)? " style="flex:1; padding:0.3rem 0.45rem; font-size:0.75rem; border:1px solid rgba(110,92,69,0.42); border-radius:3px; background:#FFFDF9;"></div>')
                : '';
            foot.innerHTML = [
                discountHtml,
                '<div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:0.35rem;">',
                '  <span style="font-size:0.95rem;">Studio Subtotal</span>',
                '  <strong style="font-family:Cinzel,serif; font-size:1.15rem; color:#8B261D;">' + fmtMoney(netSubtotalCents) + ' USD</strong>',
                '</div>',
                swatchCodeHtml,
                '<div style="font-size:0.78rem; color:#584C3E; margin-bottom:0.65rem; line-height:1.35;">' + esc(shipNote) + '</div>',
                '<button type="button" class="mv-cart-primary" id="mvCartCheckoutBtn">Checkout Studio Items with Stripe &rarr;</button>',
                '<div style="display:flex; justify-content:space-between; margin-top:0.5rem;">',
                '  <a href="' + MV_BASE_PREFIX + 'bestiary.html" style="font-size:0.82rem; color:#24476B; text-decoration:none; font-weight:600;">Continue Browsing</a>',
                '  <button type="button" class="mv-cart-secondary" id="mvCartClearBtn">Clear All</button>',
                '</div>'
            ].join('');
        } else {
            foot.innerHTML = [
                '<div style="font-size:0.82rem; color:#2B5942; font-weight:700; margin-bottom:0.35rem;">Partner Apothecary List Ready &mdash; Studio Cart: $0.00</div>',
                '<div style="font-size:0.76rem; color:#584C3E; margin-bottom:0.55rem; line-height:1.35;">Use the green Cart Handoff or Open buttons above to complete your herb/seed order directly on each partner nursery.</div>',
                '<div style="display:flex; justify-content:space-between; align-items:center;">',
                '  <a href="dossier.html" style="font-size:0.82rem; color:#2B5942; text-decoration:none; font-weight:700;">+ Add More Herbs/Seeds</a>',
                '  <a href="bestiary.html" style="font-size:0.82rem; color:#8B261D; text-decoration:none; font-weight:700;">Browse Prints &amp; Ties &rarr;</a>',
                '</div>'
            ].join('');
        }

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
        var openLinks = body.querySelectorAll('[data-mv-mark-open]');
        for (var ol = 0; ol < openLinks.length; ol++) {
            openLinks[ol].addEventListener('click', function () {
                var oIdx = Number(this.getAttribute('data-mv-mark-open'));
                var cur = loadCartItems();
                if (cur[oIdx]) {
                    cur[oIdx].opened = true;
                    saveCartItems(cur);
                    window.setTimeout(renderDrawer, 150);
                }
            });
        }
        var grpLinks = body.querySelectorAll('[data-mv-mark-group]');
        for (var gl = 0; gl < grpLinks.length; gl++) {
            grpLinks[gl].addEventListener('click', function () {
                var idxs = String(this.getAttribute('data-mv-mark-group') || '').split(',');
                var cur = loadCartItems();
                for (var g = 0; g < idxs.length; g++) {
                    var gi = Number(idxs[g]);
                    if (!isNaN(gi) && cur[gi]) cur[gi].opened = true;
                }
                saveCartItems(cur);
                window.setTimeout(renderDrawer, 150);
            });
        }
        var printBtn = document.getElementById('mvCartPrintListBtn');
        if (printBtn) printBtn.addEventListener('click', openPrintablePartnerSheet);
        var shareBtn = document.getElementById('mvCartShareListBtn');
        if (shareBtn) shareBtn.addEventListener('click', copyPartnerShareUrl);
        var clrPartnerBtn = document.getElementById('mvCartClearPartnerBtn');
        if (clrPartnerBtn) clrPartnerBtn.addEventListener('click', clearPartnerList);

        var clearAllBtn = document.getElementById('mvCartClearBtn');
        if (clearAllBtn) clearAllBtn.addEventListener('click', clearCart);
        var swCodeInp = document.getElementById('mvCartSwatchCodeInp');
        if (swCodeInp) {
            swCodeInp.addEventListener('input', function () {
                try { window.localStorage.setItem(SWATCH_CODE_KEY, String(this.value || '').trim()); } catch (e) {}
            });
        }
        var checkoutBtn = document.getElementById('mvCartCheckoutBtn');
        if (checkoutBtn) checkoutBtn.addEventListener('click', runCheckout);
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
        var layoutMode = String(entry.layout_mode || 'repeat');
        var variantId = String(entry.variant_id || 'default');
        var matched = false;
        for (var i = 0; i < items.length; i++) {
            if (items[i].sku === entry.sku && String(items[i].variant_id || 'default') === variantId && String(items[i].color_key || '') === colorKey && String(items[i].size || '') === sizeStr && String(items[i].layout_mode || 'repeat') === layoutMode) {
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
                taxon_key: String(entry.taxon_key || ''),
                title: String(entry.title || entry.sku),
                scientific_name: String(entry.scientific_name || ''),
                format: String(entry.format || ''),
                variant_id: variantId,
                variant_label: String(entry.variant_label || ''),
                layout_mode: layoutMode,
                ground_color: String(entry.ground_color || 'venetian_crimson'),
                color_key: colorKey,
                color_label: String(entry.color_label || ''),
                size: sizeStr,
                unit_price_cents: Math.max(0, Math.round(Number(entry.unit_price_cents) || 0)),
                qty: Math.max(1, Number(entry.qty) || 1),
                preview_image: String(entry.preview_image || ''),
                fulfillment: String(entry.fulfillment || 'digital_r2'),
                partner_key: String(entry.partner_key || ''),
                partner_name: String(entry.partner_name || ''),
                is_affiliate: entry.is_affiliate !== false,
                external_url: String(entry.external_url || ''),
                shopify_variant_id: Number(entry.shopify_variant_id) || 0,
                sku_label: String(entry.sku_label || ''),
                opened: Boolean(entry.opened),
                product_uid: String(entry.product_uid || ''),
                contrado_sku: String(entry.contrado_sku || ''),
                stripe_payment_link: String(entry.stripe_payment_link || '')
            });
        }
        saveCartItems(items);
        updateBadges();
        notifyCartChange();
        if (!entry.silent) {
            showToast('Added: ' + entry.title + (entry.variant_label ? ' · ' + entry.variant_label : (entry.color_label ? ' · ' + entry.color_label : '')) + (sizeStr ? ' (' + sizeStr + ')' : ''));
        }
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
        notifyCartChange();
        renderDrawer();
    }

    function removeItem(index) {
        var items = loadCartItems();
        if (index < 0 || index >= items.length) return;
        items.splice(index, 1);
        saveCartItems(items);
        notifyCartChange();
        renderDrawer();
    }

    function clearCart() {
        saveCartItems([]);
        notifyCartChange();
        renderDrawer();
    }

    function clearPartnerList() {
        var kept = loadCartItems().filter(function (it) { return it.fulfillment !== 'external_partner'; });
        saveCartItems(kept);
        notifyCartChange();
        renderDrawer();
    }

    function copyPartnerShareUrl() {
        var partnerItems = loadCartItems().filter(function (it) { return it.fulfillment === 'external_partner'; });
        if (!partnerItems.length) return;
        var toks = partnerItems.map(function (it) {
            return encodeURIComponent(it.taxon_key || it.folio_key || 'taxon') + ':' + encodeURIComponent(it.format || 'seed') + ':' + Math.max(1, Number(it.qty) || 1);
        });
        var base = window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + 'dossier.html?list=' + toks.join(',');
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(base).then(function () {
                showToast('Copied shareable herb/seed link (' + partnerItems.length + ' items)');
            }).catch(function () {
                window.prompt('Copy shareable Voynich herb/seed list URL:', base);
            });
        } else {
            window.prompt('Copy shareable Voynich herb/seed list URL:', base);
        }
    }

    function openPrintablePartnerSheet() {
        var partnerItems = loadCartItems().filter(function (it) { return it.fulfillment === 'external_partner'; });
        if (!partnerItems.length) return;
        var gcat = getGermplasmSync() || {};
        var partnersMeta = gcat.partners || {};
        var win = window.open('', '_blank', 'noopener,width=820,height=780');
        if (!win) {
            showToast('Pop-up blocked — allow pop-ups or use Copy Share Link.');
            return;
        }
        var rows = partnerItems.map(function (it) {
            var pm = partnersMeta[it.partner_key] || {};
            var href = buildPartnerItemUrl(it, gcat);
            var isAff = pm.is_affiliate !== false;
            return '<tr>' +
                '<td style="padding:8px;border-bottom:1px solid #CEBFA4;"><strong>' + esc(it.folio_key || 'Ref') + '</strong></td>' +
                '<td style="padding:8px;border-bottom:1px solid #CEBFA4;"><strong>' + esc(it.title) + '</strong><br><em style="color:#24476B;">' + esc(it.scientific_name || '') + '</em></td>' +
                '<td style="padding:8px;border-bottom:1px solid #CEBFA4;">' + esc(it.variant_label || it.format) + ' (&times;' + Math.max(1, Number(it.qty) || 1) + ')</td>' +
                '<td style="padding:8px;border-bottom:1px solid #CEBFA4;">' + esc(pm.name || it.partner_name || it.partner_key) + '</td>' +
                '<td style="padding:8px;border-bottom:1px solid #CEBFA4;"><a href="' + esc(href) + '" target="_blank" rel="' + (isAff ? 'sponsored noopener' : 'noopener') + '" style="color:#8B261D;font-weight:700;">Open Partner Page &#8599;</a></td>' +
            '</tr>';
        }).join('');
        var docHtml = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>The Mechanical Voynich · Botanical Specimen List</title></head>' +
            '<body style="font-family:Georgia,serif;background:#F3ECE0;color:#1E1914;max-width:780px;margin:24px auto;padding:20px;">' +
            '<h1 style="color:#8B261D;margin-bottom:4px;">The Mechanical Voynich &middot; Apothecary &amp; Seed List</h1>' +
            '<p style="color:#584C3E;font-size:14px;margin-top:0;">Generated from <strong>voynich.ozark-oracle.com</strong> (Beinecke MS 408 · STANDARD_MEDICINAL taxa only). External partner links below may earn a small affiliate commission at no extra cost.</p>' +
            '<p><button onclick="window.print()" style="background:#8B261D;color:#fff;border:none;padding:8px 14px;border-radius:4px;cursor:pointer;font-weight:700;">Print / Save as PDF</button></p>' +
            '<table style="width:100%;border-collapse:collapse;background:#FAF6EE;border:1px solid #A69170;">' +
            '<thead><tr style="background:#E8DEC9;text-align:left;"><th style="padding:8px;">Folio</th><th style="padding:8px;">Species</th><th style="padding:8px;">Format</th><th style="padding:8px;">Supplier</th><th style="padding:8px;">Order Link</th></tr></thead>' +
            '<tbody>' + rows + '</tbody></table></body></html>';
        win.document.open();
        win.document.write(docHtml);
        win.document.close();
    }

    async function runCheckout() {
        var notice = document.getElementById('mvCartCheckoutNotice');
        var btn = document.getElementById('mvCartCheckoutBtn');
        var items = loadCartItems().filter(function (it) { return it.fulfillment !== 'external_partner'; });
        if (!items.length) return;

        var subtotalCents = items.reduce(function (acc, it) {
            return acc + (Number(it.unit_price_cents) || 0) * Math.max(1, Number(it.qty) || 1);
        }, 0);
        var shipCountry = getShipCountry();

        try {
            var cat = await getCatalog();
            var cfg = (cat && cat.checkout_config) || {};
            var apiOrigin = String(cfg.api_origin || 'https://ozark-oracle.com').replace(/\/+$/, '');
            var endpoint = String(cfg.stripe_checkout_endpoint || '/api/checkout').trim();
            var waitlistEndpoint = String(cfg.waitlist_endpoint || '/api/checkout/voynich/waitlist').trim();
            var endpointList = buildApiEndpointCandidates(endpoint, apiOrigin);
            var waitlistList = buildApiEndpointCandidates(waitlistEndpoint, apiOrigin);
            var routedItems = items.map(function (it) {
                var geo = resolveGeoFulfillment(it.variant_id, shipCountry);
                return Object.assign({}, it, {
                    layout_mode: it.layout_mode || 'repeat',
                    ground_color: it.ground_color || it.color_key || 'venetian_crimson',
                    resolved_provider: geo.provider,
                    shipping_country: shipCountry
                });
            });

            if (items.length === 1 && items[0].stripe_payment_link) {
                window.open(items[0].stripe_payment_link, '_blank', 'noopener');
                return;
            }

            var errDetail = '';
            if (endpointList.length) {
                btn.disabled = true;
                btn.textContent = 'Preparing Checkout...';
                var swatchCodeVal = '';
                try { swatchCodeVal = String(window.localStorage.getItem(SWATCH_CODE_KEY) || '').trim(); } catch (e) {}
                var ckRes = await postJsonWithFallback(endpointList, {
                    items: routedItems,
                    shipping_country: shipCountry,
                    swatch_credit_code: swatchCodeVal,
                    currency: cfg.currency || 'USD',
                    success_url: window.location.origin + window.location.pathname.replace(/\/p\/[^/]*$/, '/').replace(/[^/]*$/, '') + 'bestiary.html?status=success',
                    cancel_url: window.location.href
                });
                if (ckRes.ok && ckRes.payload && ckRes.payload.checkout_url) {
                    window.location.href = ckRes.payload.checkout_url;
                    return;
                }
                errDetail = ckRes.error || 'Checkout API unreachable from this origin.';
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
                        var wOut = await postJsonWithFallback(waitlistList, { email: emailVal, source_page: 'cart_drawer' });
                        if (wOut.ok && wOut.payload && wOut.payload.ok) {
                            stEl.style.color = '#2B5942';
                            stEl.textContent = 'Saved ' + emailVal + ' for direct checkout launch notice.';
                        } else {
                            stEl.style.color = '#8B261D';
                            stEl.textContent = wOut.error || 'Notification endpoint offline right now.';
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
                btn.innerHTML = 'Checkout Studio Items with Stripe &rarr;';
            }
        }
    }

    function addPartnerFormat(taxonKey, formatKey, qty, opts) {
        var o = opts || {};
        return getGermplasmCatalog().then(function (gcat) {
            if (!gcat || !gcat.taxa) return false;
            var t = gcat.taxa[taxonKey] || resolveGermplasmTaxonSync({ taxonKey: taxonKey, folioKey: taxonKey });
            if (!t || t.safety_tier !== 'STANDARD_MEDICINAL') return false;
            var offers = t.offers || {};
            var offer = offers[formatKey] || null;
            if (!offer) return false;
            var pm = (gcat.partners && gcat.partners[offer.partner_key]) || {};
            var fk = String(t.folio_key || '').toLowerCase();
            var cleanF = fk.replace(/^f/, '');
            var thumb = fk ? ('assets/botanical/' + fk + '_plant.jpg') : (cleanF ? ('assets/images/' + cleanF + '.svg') : 'assets/images/85v_and_86r_(foldout).svg');
            var fmtLbl = GERMPLASM_FORMAT_LABELS[formatKey] || formatKey;
            addItem({
                sku: 'partner-' + t.key + '-' + formatKey + '-' + offer.partner_key,
                asset_id: t.key,
                folio_key: fk,
                taxon_key: t.key,
                title: t.common_name,
                scientific_name: t.scientific_name,
                format: formatKey,
                variant_id: 'partner_' + formatKey,
                variant_label: fmtLbl,
                unit_price_cents: Number(offer.price_cents) || 0,
                qty: Math.max(1, Number(qty) || 1),
                preview_image: thumb,
                fulfillment: 'external_partner',
                partner_key: offer.partner_key,
                partner_name: pm.name || offer.partner_key,
                is_affiliate: pm.is_affiliate !== false,
                external_url: offer.external_url,
                shopify_variant_id: Number(offer.shopify_variant_id) || 0,
                sku_label: String(offer.sku_label || ''),
                silent: Boolean(o.silent)
            });
            return true;
        });
    }

    function addCuratedKit(kitKey) {
        return getGermplasmCatalog().then(function (gcat) {
            if (!gcat || !gcat.curated_kits) return 0;
            var kit = null;
            for (var i = 0; i < gcat.curated_kits.length; i++) {
                if (gcat.curated_kits[i].key === kitKey) {
                    kit = gcat.curated_kits[i];
                    break;
                }
            }
            if (!kit || !kit.items || !kit.items.length) return 0;
            var chain = Promise.resolve();
            var added = 0;
            kit.items.forEach(function (ki) {
                chain = chain.then(function () {
                    return addPartnerFormat(ki.taxon_key, ki.format, 1, { silent: true }).then(function (ok) {
                        if (ok) added += 1;
                    });
                });
            });
            return chain.then(function () {
                showToast('Added ' + added + ' specimens from "' + kit.title + '" to Partner List');
                openDrawer();
                return added;
            });
        });
    }

    function renderGermplasmPanel(opts) {
        var o = opts || {};
        if (o.safetyTier && String(o.safetyTier).trim() !== 'STANDARD_MEDICINAL') {
            return '';
        }
        var t = resolveGermplasmTaxonSync(o);
        if (!t || !t.offers) return '';
        var offers = t.offers;
        var gcat = getGermplasmSync() || {};
        var partners = gcat.partners || {};
        var cart = loadCartItems();
        var inCartSet = {};
        for (var ci = 0; ci < cart.length; ci++) {
            inCartSet[cart[ci].sku] = 1;
        }
        var fmtOrder = ['seed', 'plant', 'dried', 'tincture'];
        var btns = [];
        var hasAffiliate = false;
        for (var i = 0; i < fmtOrder.length; i++) {
            var fk = fmtOrder[i];
            var off = offers[fk];
            if (!off) continue;
            var pm = partners[off.partner_key] || {};
            if (pm.is_affiliate !== false) hasAffiliate = true;
            var skuKey = 'partner-' + t.key + '-' + fk + '-' + off.partner_key;
            var already = Boolean(inCartSet[skuKey]);
            var lbl = (already ? '&#10003; ' : '+ ') + (GERMPLASM_FORMAT_LABELS[fk] || fk);
            var priceHint = (!o.compact && Number(off.price_cents) > 0) ? (' (' + fmtMoney(off.price_cents) + ')') : '';
            btns.push(
                '<button type="button" class="mv-germplasm-btn' + (already ? ' in-list' : '') + '" ' +
                'data-mv-add-germplasm="' + esc(t.key + '|' + fk) + '" ' +
                'title="' + esc((pm.name || off.partner_key) + (off.shopify_variant_id ? ' · 1-Click Cart Handoff' : ' · External Partner Link')) + '">' +
                lbl + esc(priceHint) + '</button>'
            );
        }
        if (!btns.length) return '';
        var badgeTxt = hasAffiliate
            ? 'Partner Nurseries &amp; Apothecaries &middot; External Checkout (Affiliate)'
            : 'Verified Conservation Seed Bank &middot; Direct Link';
        var subNote = o.compact
            ? ''
            : '<div class="mv-germplasm-sub" style="margin-top:0.35rem;">Saves to your Cart Partner List for 1-click multi-item nursery handoff (never billed by Voynich Studio; affiliate links may earn a research commission).</div>';
        return [
            '<div class="mv-germplasm-box">',
            '  <div class="mv-germplasm-hdr">',
            '    <span class="mv-germplasm-tag">' + badgeTxt + '</span>',
            '  </div>',
            '  <div class="mv-germplasm-btns">' + btns.join('') + '</div>',
               subNote,
            '</div>'
        ].join('');
    }

    function hydratePartnerListFromUrl() {
        try {
            var params = new URLSearchParams(window.location.search || '');
            var rawList = params.get('list');
            if (!rawList) return;
            var entries = rawList.split(',').slice(0, 25);
            if (!entries.length) return;
            getGermplasmCatalog().then(function (gcat) {
                if (!gcat || !gcat.taxa) return;
                var current = loadCartItems();
                var existingSkus = {};
                for (var c = 0; c < current.length; c++) existingSkus[current[c].sku] = 1;
                var chain = Promise.resolve();
                var addedCount = 0;
                entries.forEach(function (tok) {
                    var parts = String(tok || '').trim().split(':');
                    if (parts.length < 2) return;
                    var tKey = decodeURIComponent(parts[0]).toLowerCase().trim();
                    var fKey = decodeURIComponent(parts[1]).toLowerCase().trim();
                    var qtyVal = Math.max(1, Number(parts[2]) || 1);
                    var resolved = gcat.taxa[tKey] || (gcat.aliases && gcat.aliases[tKey] ? gcat.taxa[gcat.aliases[tKey]] : null);
                    if (!resolved || !resolved.offers || !resolved.offers[fKey]) return;
                    var sku = 'partner-' + resolved.key + '-' + fKey + '-' + resolved.offers[fKey].partner_key;
                    if (existingSkus[sku]) return;
                    existingSkus[sku] = 1;
                    chain = chain.then(function () {
                        return addPartnerFormat(resolved.key, fKey, qtyVal, { silent: true }).then(function (ok) {
                            if (ok) addedCount += 1;
                        });
                    });
                });
                chain.then(function () {
                    if (addedCount > 0) showToast('Loaded ' + addedCount + ' botanical specimens into Partner List');
                    openDrawer();
                });
            });
        } catch (e) {}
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

    function resolveAtelierModalImage(item, mode, activeOptSize, activeAtelierCwIdx) {
        var cws = item.atelier_colorways || [];
        var cw = (cws.length && cws[activeAtelierCwIdx]) ? cws[activeAtelierCwIdx] : (cws[0] || null);
        var lookupMode = mode;
        if (mode === 'contrado_journal_pouch') {
            var lowSz = String(activeOptSize || '').toLowerCase();
            lookupMode = (lowSz.indexOf('pouch') !== -1 && lowSz.indexOf('set') === -1)
                ? 'contrado_journal_pouch_pouch'
                : 'contrado_journal_pouch_journal';
        }
        var cwMap = (cw && cw.product_images) || {};
        var skuMap = item.atelier_product_images || {};
        return cwMap[lookupMode] || cwMap[mode] || skuMap[lookupMode] || skuMap[mode] || '';
    }

    function buildModalPreviewHtml(item, mks, mode, activeColor, activeOptSize, palette, activeAtelierCwIdx, activeLayoutMode) {
        var artSrc = item.idle_image || item.preview_image || item.anim_gif || '';
        var layMode = activeLayoutMode === 'single' ? 'single' : 'repeat';
        if (DUAL_LAYOUT_MODES[mode] && layMode === 'single') {
            var singleStaticFallback = {
                jacquard_woven_throw: 'assets/fabrics/single_devil_throw.webp',
                woven_area_rug: 'assets/fabrics/single_devil_rug.webp',
                contrado_flax_linen_banner: 'assets/fabrics/single_devil_hanging.webp',
                custom_wallpaper: 'assets/fabrics/single_rosettes_f85v_wallpaper.webp'
            }[mode] || '';
            var livePlateUrl = 'https://ozark-oracle.com/api/checkout/interior/print-plate?site=voynich&art_id=' + encodeURIComponent(item.id) + '&format=' + encodeURIComponent(mode) + '&layout=single&ground=venetian_crimson&preview=1';
            var dispSingle = artSrc;
            if (mode === 'contrado_flax_linen_banner') {
                return '<div class="mv-cntr-linen" style="background:#111318;"><div class="mv-cntr-dowel"></div><img src="' + esc(dispSingle) + '" alt="' + esc(item.title) + ' Single Hero Plate" style="max-width:86%; max-height:84%; object-fit:contain; display:block;" onerror="this.onerror=null; this.src=\'' + esc(singleStaticFallback) + '\';"></div>';
            }
            if (singleStaticFallback) {
                return '<img src="' + esc(singleStaticFallback) + '" data-live-plate="' + esc(livePlateUrl) + '" alt="' + esc(item.title) + ' Single Hero Image" style="width:100%; height:100%; object-fit:contain; display:block; background:#111318;">';
            }
        }
        if (CONTRADO_GLOBAL_MODES[mode]) {
            var studioUrl = resolveAtelierModalImage(item, mode, activeOptSize, activeAtelierCwIdx || 0);
            if (studioUrl) {
                var fitCss = mode === 'contrado_fabric_yardage' ? 'cover' : 'contain';
                return '<img src="' + esc(studioUrl) + '" alt="' + esc(item.atelier_title || item.title) + '" style="width:100%; height:100%; object-fit:' + fitCss + '; display:block; background:#111318;">';
            }
        }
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
                '</div>'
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
                '  <img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Woven Wall Hanging" style="max-width:88%; max-height:86%; object-fit:contain; display:block;">',
                '</div>'
            ].join('');
        }
        if (mode === 'contrado_silk_scarf') {
            return [
                '<div class="mv-cntr-silk">',
                '  <img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Silk Scarf" style="max-width:84%; max-height:84%; object-fit:contain; display:block;">',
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
                '</div>'
            ].join('');
        }
        if (mode === 'contrado_journal_pouch') {
            var isPouchOnly = String(activeOptSize || '').toLowerCase().indexOf('pouch') !== -1 && String(activeOptSize || '').toLowerCase().indexOf('set') === -1;
            if (isPouchOnly) {
                return [
                    '<div class="mv-cntr-pouch">',
                    '  <img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Soft Velvet Zip Pouch" style="max-width:74%; max-height:84%; object-fit:contain; filter:drop-shadow(0 2px 4px rgba(0,0,0,0.45));">',
                    '</div>'
                ].join('');
            }
            return [
                '<div class="mv-cntr-book">',
                '  <img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Satin A5 Journal" style="max-width:86%; max-height:76%; object-fit:contain; background:#FFFDF9; border:1px solid #C69B49; padding:4px; border-radius:2px;">',
                '</div>'
            ].join('');
        }
        if (mode === 'contrado_fine_art_print') {
            return [
                '<div class="mv-cntr-frame">',
                '  <div class="mv-cntr-mat">',
                '    <img src="' + esc(artSrc) + '" alt="' + esc(item.title) + ' Archival Matte Paper Print" style="max-width:90%; max-height:86%; object-fit:contain; display:block;">',
                '  </div>',
                '</div>'
            ].join('');
        }
        var digSrc = artSrc;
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
                var sharePageUrl = (typeof window !== 'undefined' && window.location) ? String(window.location.href || '') : 'https://voynich.ozark-oracle.com/shop.html';
                var pinImgAbs = toAbsoluteAssetUrl(cartThumbSrc, cat);
                var pinShareUrl = 'https://www.pinterest.com/pin/create/button/?url=' + encodeURIComponent(sharePageUrl) + '&media=' + encodeURIComponent(pinImgAbs) + '&description=' + encodeURIComponent(item.title + ' — ' + (tpl.label || 'Atelier Edition'));
                var fbShareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(sharePageUrl);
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
                'contrado_fine_art_print',
                'contrado_silk_necktie',
                'contrado_silk_scarf',
                'contrado_silk_pocket_square',
                'jacquard_woven_throw',
                'contrado_flax_linen_banner',
                'woven_area_rug',
                'custom_wallpaper',
                'contrado_journal_pouch',
                'contrado_desk_mat',
                'contrado_fabric_yardage'
            ];
            var availableModes = standardModes.concat(contradoModes);
            var mode = (preferredMode && availableModes.indexOf(preferredMode) !== -1) ? preferredMode : 'pod_tee';
            var activeLayoutMode = 'repeat';
            var teeColors = (mks.tee_colors && mks.tee_colors.length)
                ? mks.tee_colors
                : (Object.keys(mks.tee_mockups || {}).length ? Object.keys(mks.tee_mockups || {}) : ['cream', 'black', 'forest', 'burgundy']);
            var activeColor = teeColors[0] || 'cream';
            var activeAtelierCwIdx = 0;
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
                if (CONTRADO_GLOBAL_MODES[mode]) {
                    var atImg = resolveAtelierModalImage(item, mode, activeOptSize, activeAtelierCwIdx);
                    if (atImg) cartThumbSrc = atImg;
                } else if (mode === 'pod_tee' && mks.tee_mockups && mks.tee_mockups[activeColor]) {
                    cartThumbSrc = mks.tee_mockups[activeColor];
                } else if (mode === 'pod_mug' && mks.mug_mockup) {
                    cartThumbSrc = mks.mug_mockup;
                } else if (mode === 'pod_sticker' && mks.sticker_mockup) {
                    cartThumbSrc = mks.sticker_mockup;
                } else if (mode === 'digital_single') {
                    cartThumbSrc = item.idle_image || item.preview_image || '';
                }

                function buildModeBtn(mId) {
                    var mt = (cat.variant_templates || []).filter(function (v) { return v.variant_id === mId; })[0];
                    var lbl = (mt && mt.short_tab_label) || mId;
                    var isContrado = CONTRADO_GLOBAL_MODES[mId];
                    return '<button type="button" class="mv-mode-btn' + (isContrado ? ' mv-mode-btn--contrado' : '') + (mId === mode ? ' active' : '') + '" data-qp-mode="' + esc(mId) + '">' + esc(lbl) + '</button>';
                }
                var standardTabsHtml = standardModes.map(buildModeBtn).join('');
                var contradoTabsHtml = contradoModes.map(buildModeBtn).join('');

                var atelierCws = item.atelier_colorways || [];
                var colorBlock = '';
                var layoutBlock = '';
                var sizeBlock = '';
                if (DUAL_LAYOUT_MODES[mode]) {
                    layoutBlock = [
                        '<div style="margin-bottom:0.7rem;">',
                        '  <div style="font-size:0.8rem; font-weight:700; margin-bottom:0.3rem;">Artwork Layout: <span style="color:#8B261D;">' + esc(activeLayoutMode === 'single' ? 'Single Hero Image / Plate' : 'Seamless Pattern Repeat') + '</span></div>',
                        '  <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">',
                        '    <button type="button" class="mv-mode-btn' + (activeLayoutMode === 'repeat' ? ' active' : '') + '" data-qp-layout="repeat">Seamless Pattern Repeat</button>',
                        '    <button type="button" class="mv-mode-btn' + (activeLayoutMode === 'single' ? ' active' : '') + '" data-qp-layout="single">Single Hero Image / Plate</button>',
                        '  </div>',
                        '</div>'
                    ].join('');
                }
                if (CONTRADO_GLOBAL_MODES[mode] && atelierCws.length > 1) {
                    var activeCwObj = atelierCws[activeAtelierCwIdx] || atelierCws[0];
                    var cwSwatches = atelierCws.map(function (cw, cwi) {
                        return '<button type="button" class="mv-swatch' + (cwi === activeAtelierCwIdx ? ' active' : '') + '" data-qp-atelier-cw="' + cwi + '" title="' + esc(cw.label) + '" style="background:' + esc(cw.hex) + ';"></button>';
                    }).join('');
                    colorBlock = [
                        '<div style="margin-bottom:0.7rem;">',
                        '  <div style="font-size:0.8rem; font-weight:700; margin-bottom:0.3rem;">Ground Colorway: <span style="color:#8B261D;">' + esc(activeCwObj.label) + '</span></div>',
                        '  <div class="mv-swatch-row">' + cwSwatches + '</div>',
                        '</div>'
                    ].join('');
                } else if (mode === 'pod_tee' && teeColors.length) {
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

                var sharePageUrl = (typeof window !== 'undefined' && window.location) ? String(window.location.href || '') : 'https://voynich.ozark-oracle.com/shop.html';
                var pinImgAbs = toAbsoluteAssetUrl(cartThumbSrc, cat);
                var pinShareUrl = 'https://www.pinterest.com/pin/create/button/?url=' + encodeURIComponent(sharePageUrl) + '&media=' + encodeURIComponent(pinImgAbs) + '&description=' + encodeURIComponent(item.title + ' — ' + (tpl.label || 'Atelier Edition'));
                var fbShareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(sharePageUrl);
                card.innerHTML = [
                    '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.8rem; border-bottom:1px solid rgba(110,92,69,0.25); padding-bottom:0.5rem;">',
                    '  <div>',
                    '    <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:1.12rem;">' + esc(item.title) + '</div>',
                    '    <div style="font-size:0.8rem; color:#584C3E;">' + esc(mks.tagline || item.folio) + '</div>',
                    '  </div>',
                    '  <button type="button" class="mv-cart-close" id="mvQpClose">&times;</button>',
                    '</div>',
                    '<div class="mv-qp-grid">',
                    '  <div class="mv-qp-stage-box">' + buildModalPreviewHtml(item, mks, mode, activeColor, activeOptSize, palette, activeAtelierCwIdx, activeLayoutMode) + '</div>',
                    '  <div>',
                    '    <div class="mv-mode-group-lbl">Apparel, Mugs, Stickers &amp; 300-DPI Digital</div>',
                    '    <div class="mv-mode-tabs">' + standardTabsHtml + '</div>',
                    '    <div class="mv-mode-group-lbl">Loom Throws, Rugs, Wallpaper, Hangings &amp; Silk Atelier</div>',
                    '    <div class="mv-mode-tabs">' + contradoTabsHtml + '</div>',
                    '    <div style="font-family:Cinzel,serif; font-size:1.35rem; font-weight:700; color:#2B5942; margin-bottom:0.35rem;">' + fmtMoney(unitPriceCents) + ' USD</div>',
                    '    <p style="font-size:0.88rem; color:#584C3E; margin:0 0 0.75rem; line-height:1.45;">' + esc(tpl.spec || '') + '</p>',
                         layoutBlock,
                         colorBlock,
                         sizeBlock,
                    '    <button type="button" class="mv-cart-primary" id="mvQpAddBtn">Add to Cart &mdash; ' + fmtMoney(unitPriceCents) + '</button>',
                    '    <div style="margin-top:0.55rem; display:flex; justify-content:space-between; align-items:center; gap:0.4rem; flex-wrap:wrap; font-size:0.76rem; color:#584C3E;">',
                    '      <span style="font-family:JetBrains Mono,monospace; color:' + esc(geo.color) + '; font-weight:700;">' + esc(geo.badge) + '</span>',
                    '      <label style="display:inline-flex; align-items:center; gap:0.3rem;">Ship to: <select id="mvQpCountrySel" class="mv-country-sel">' + countryOptsHtml + '</select></label>',
                    '      <a href="' + esc(pinShareUrl) + '" target="_blank" rel="noopener" style="color:#8B261D; font-weight:700; text-decoration:none;">Pin It &#8599;</a>',
                    '      <a href="' + esc(fbShareUrl) + '" target="_blank" rel="noopener" style="color:#24476B; font-weight:700; text-decoration:none;">Share on Facebook &#8599;</a>',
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
                var acwBtns = card.querySelectorAll('[data-qp-atelier-cw]');
                for (var aci = 0; aci < acwBtns.length; aci++) {
                    acwBtns[aci].addEventListener('click', function () {
                        activeAtelierCwIdx = Number(this.getAttribute('data-qp-atelier-cw')) || 0;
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
                var lBtns = card.querySelectorAll('[data-qp-layout]');
                for (var li2 = 0; li2 < lBtns.length; li2++) {
                    lBtns[li2].addEventListener('click', function () {
                        activeLayoutMode = this.getAttribute('data-qp-layout') || 'repeat';
                        renderModal();
                    });
                }
                document.getElementById('mvQpAddBtn').addEventListener('click', function () {
                    var atCw = (CONTRADO_GLOBAL_MODES[mode] && atelierCws.length) ? (atelierCws[activeAtelierCwIdx] || atelierCws[0]) : null;
                    var colLbl = (mode === 'pod_tee' && palette[activeColor]) ? palette[activeColor].label : (atCw ? atCw.label : '');
                    var chosenColor = mode === 'pod_tee' ? activeColor : (atCw ? atCw.key : '');
                    var chosenSize = optSizes.length ? activeOptSize : '';
                    var sizeSlug = chosenSize ? chosenSize.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : '';
                    var baseUseSku = (CONTRADO_GLOBAL_MODES[mode] && item.atelier_sku) ? item.atelier_sku : item.sku_prefix;
                    var skuParts = [baseUseSku, tpl.variant_id];
                    if (chosenColor) skuParts.push(chosenColor);
                    if (sizeSlug && !CONTRADO_GLOBAL_MODES[mode]) skuParts.push(sizeSlug);
                    var geoNow = resolveGeoFulfillment(tpl.variant_id, getShipCountry());
                    addItem({
                        sku: skuParts.join('-'),
                        asset_id: item.id,
                        folio_key: item.folio_key,
                        title: (CONTRADO_GLOBAL_MODES[mode] && item.atelier_title) ? item.atelier_title : item.title,
                        variant_id: tpl.variant_id,
                        variant_label: tpl.label + (DUAL_LAYOUT_MODES[tpl.variant_id] ? (' · ' + (activeLayoutMode === 'single' ? 'Single Hero' : 'Repeat')) : ''),
                        layout_mode: DUAL_LAYOUT_MODES[tpl.variant_id] ? activeLayoutMode : 'repeat',
                        ground_color: chosenColor || 'venetian_crimson',
                        color_key: chosenColor,
                        color_label: colLbl,
                        size: chosenSize,
                        unit_price_cents: unitPriceCents,
                        qty: 1,
                        preview_image: cartThumbSrc,
                        fulfillment: geoNow.provider,
                        product_uid: getProductUidForVariant(item, tpl.variant_id),
                        contrado_sku: CONTRADO_GLOBAL_MODES[tpl.variant_id] ? skuParts.join('-') : '',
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

    function buildApiEndpointCandidates(rawPath, apiOrigin) {
        var cleanPath = String(rawPath || '').trim();
        if (!cleanPath) return [];
        if (/^https?:\/\//i.test(cleanPath)) return [cleanPath];
        var originClean = String(apiOrigin || 'https://ozark-oracle.com').replace(/\/+$/, '');
        var host = String((typeof window !== 'undefined' && window.location && window.location.hostname) || '').toLowerCase();
        var proto = String((typeof window !== 'undefined' && window.location && window.location.protocol) || '').toLowerCase();
        var isStaticRemote = proto === 'file:' || host === 'voynich.ozark-oracle.com' || host.indexOf('github.io') !== -1;
        var primary = isStaticRemote ? (originClean + cleanPath) : cleanPath;
        var secondary = isStaticRemote ? cleanPath : (originClean + cleanPath);
        return primary === secondary ? [primary] : [primary, secondary];
    }

    async function postJsonWithFallback(urls, bodyObj) {
        var lastErr = '';
        for (var i = 0; i < urls.length; i++) {
            try {
                var res = await fetch(urls[i], {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(bodyObj || {})
                });
                var ct = (res.headers && res.headers.get && res.headers.get('content-type')) || '';
                if (ct.indexOf('application/json') !== -1) {
                    var payload = await res.json();
                    if (res.ok && payload) return { ok: true, payload: payload, error: '' };
                    if (payload && payload.error) lastErr = String(payload.error);
                    else if (!res.ok) lastErr = 'HTTP ' + res.status;
                } else if (!res.ok) {
                    lastErr = 'HTTP ' + res.status;
                }
            } catch (_e) {
                lastErr = 'API endpoint unreachable from this origin.';
            }
        }
        return { ok: false, payload: null, error: lastErr };
    }

    function toAbsoluteAssetUrl(relOrAbs, cat) {
        var s = String(relOrAbs || '').trim();
        if (!s) return '';
        if (/^https?:\/\//i.test(s)) return s;
        var cfg = (cat && cat.checkout_config) || {};
        var origin = String(cfg.public_origin || ((typeof window !== 'undefined' && window.location && window.location.protocol && window.location.protocol.indexOf('http') === 0) ? window.location.origin : 'https://voynich.ozark-oracle.com')).replace(/\/+$/, '');
        return origin + '/' + s.replace(/^\/+/, '');
    }

    function formatPriceDollars(cents) {
        var n = Math.max(0, Math.round(Number(cents) || 0));
        return Math.floor(n / 100) + '.' + String(n % 100).padStart(2, '0');
    }

    function updateGoogleMerchantJsonLd(cat, focusSku, focusFeed) {
        try {
            var oldTag = document.getElementById('mvGoogleMerchantJsonLd');
            if (oldTag && oldTag.parentNode) oldTag.parentNode.removeChild(oldTag);
            var tag = document.createElement('script');
            tag.type = 'application/ld+json';
            tag.id = 'mvGoogleMerchantJsonLd';
            var payload = null;
            if (focusFeed && focusFeed.title) {
                payload = {
                    '@context': 'https://schema.org',
                    '@type': 'Product',
                    sku: String(focusSku || focusFeed.catalog_sku || ''),
                    name: String(focusFeed.title),
                    image: toAbsoluteAssetUrl(focusFeed.image_link, cat),
                    brand: { '@type': 'Brand', name: 'The Mechanical Voynich' },
                    offers: {
                        '@type': 'Offer',
                        priceCurrency: 'USD',
                        price: formatPriceDollars(focusFeed.price_cents || 3900),
                        availability: 'https://schema.org/InStock',
                        url: String(window.location.href || '')
                    }
                };
            } else {
                var feats = (cat && cat.featured_products) || [];
                var listEls = feats.map(function (fp, idx) {
                    var cws = fp.colorways || [];
                    var defCw = cws.length ? cws[0] : null;
                    var imgRel = (defCw && defCw.product_images && defCw.product_images[fp.variant_id]) || fp.preview_image;
                    return {
                        '@type': 'ListItem',
                        position: idx + 1,
                        item: {
                            '@type': 'Product',
                            sku: String(fp.sku || fp.featured_id || ''),
                            name: String(fp.title + ' — ' + (fp.variant_label || 'Atelier Edition')),
                            image: toAbsoluteAssetUrl(imgRel, cat),
                            brand: { '@type': 'Brand', name: 'The Mechanical Voynich' },
                            offers: {
                                '@type': 'Offer',
                                priceCurrency: 'USD',
                                price: formatPriceDollars(fp.price_cents || 4400),
                                availability: 'https://schema.org/InStock',
                                url: toAbsoluteAssetUrl('shop.html?tab=' + encodeURIComponent(fp.tab_key || 'prints') + '&sku=' + encodeURIComponent(fp.sku || ''), cat)
                            }
                        }
                    };
                });
                payload = {
                    '@context': 'https://schema.org',
                    '@type': 'ItemList',
                    name: 'The Mechanical Voynich Flagship Editions',
                    numberOfItems: listEls.length,
                    itemListElement: listEls
                };
            }
            tag.textContent = JSON.stringify(payload);
            (document.head || document.documentElement).appendChild(tag);
        } catch (_err) {}
    }

    function resolveFeaturedImg(fp, cw) {
        var vid = fp.variant_id || 'contrado_fine_art_print';
        var cwImgs = (cw && cw.product_images) || {};
        var fpImgs = fp.product_images || {};
        return cwImgs[vid] || fpImgs[vid] || (cw && cw.preview_image) || fp.preview_image || '';
    }

    function buildFeaturedShowcaseHtml(cat, opts) {
        var o = opts || {};
        var featured = (cat && cat.featured_products) || [];
        if (!featured.length) return '';
        var inlineMode = Boolean(o.inlineShop);
        var cardsHtml = featured.map(function (fp, idx) {
            var cws = fp.colorways || [];
            var defCw = cws.length ? cws[0] : null;
            var defImg = resolveFeaturedImg(fp, defCw);
            var cwRow = cws.length > 1
                ? ('<div class="mv-swatch-row" style="margin-bottom:0.45rem;">' + cws.map(function (cw, cwi) {
                    return '<button type="button" class="mv-swatch' + (cwi === 0 ? ' active' : '') + '" data-feat-cw="' + cwi + '" title="' + esc(cw.label) + '" style="background:' + esc(cw.hex) + ';"></button>';
                }).join('') + '</div>')
                : '';
            var browseAction = inlineMode
                ? '<button type="button" class="mv-cart-secondary" data-feat-tab="' + esc(fp.tab_key || 'prints') + '" style="font-size:0.74rem; white-space:nowrap;">Collection &rarr;</button>'
                : '<a href="shop.html?tab=' + encodeURIComponent(fp.tab_key || 'prints') + '&amp;sku=' + encodeURIComponent(fp.sku || '') + '&amp;v=20261215l" class="mv-cart-secondary" style="font-size:0.74rem; text-decoration:none; display:inline-flex; align-items:center; white-space:nowrap;">Options &rarr;</a>';
            return [
                '<article data-featured-card="' + idx + '" style="background:var(--vellum-plate,#F8F3E8); border:1px solid rgba(110,92,69,0.42); border-top:3px solid #8B261D; border-radius:4px; overflow:hidden; display:flex; flex-direction:column;">',
                '  <div style="background:#111318; position:relative; border-bottom:1px solid rgba(110,92,69,0.22);">',
                '    <img src="' + esc(defImg) + '" alt="' + esc(fp.title) + '" class="mv-feat-photo" loading="lazy" style="width:100%; aspect-ratio:1/1; object-fit:contain; display:block; background:#111318;">',
                '    <span style="position:absolute; top:7px; left:7px; font-family:JetBrains Mono,monospace; font-size:0.65rem; background:rgba(139,38,29,0.92); color:#FFF8EC; padding:0.12rem 0.42rem; border-radius:3px; font-weight:700; text-transform:uppercase;">' + esc(fp.badge || 'Flagship') + '</span>',
                '    <span style="position:absolute; top:7px; right:7px; font-family:JetBrains Mono,monospace; font-size:0.65rem; background:rgba(248,243,232,0.92); color:#24476B; padding:0.12rem 0.38rem; border-radius:3px; font-weight:700;">' + esc(fp.folio_key || 'MS 408') + '</span>',
                '  </div>',
                '  <div style="padding:0.82rem; display:flex; flex-direction:column; flex:1;">',
                '    <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:0.92rem; line-height:1.28; margin-bottom:0.2rem;">' + esc(fp.title) + '</div>',
                '    <div style="font-family:JetBrains Mono,monospace; font-size:0.71rem; color:#2B5942; font-weight:700; margin-bottom:0.42rem;">' + esc(fp.variant_label || '') + ' &middot; ' + fmtMoney(fp.price_cents || 4400) + '</div>',
                     cwRow,
                '    <p style="font-size:0.78rem; color:#584C3E; margin:0 0 0.65rem; line-height:1.38; flex:1;">' + esc(fp.subtitle || '') + '</p>',
                '    <div style="display:flex; gap:0.4rem; margin-top:auto;">',
                '      <button type="button" class="mv-cart-primary mv-feat-add" style="flex:1; padding:0.42rem 0.55rem; font-size:0.77rem;">Add to Cart &mdash; ' + fmtMoney(fp.price_cents || 4400) + '</button>',
                       browseAction,
                '    </div>',
                '  </div>',
                '</article>'
            ].join('');
        }).join('');
        if (!inlineMode) return cardsHtml;
        return [
            '<section id="mvFeaturedProductsSection" style="background:linear-gradient(180deg, rgba(248,243,232,0.96), rgba(239,230,212,0.85)); border:1px solid rgba(110,92,69,0.4); border-left:4px solid #8B261D; border-radius:4px; padding:1.15rem 1.2rem; margin-bottom:1.45rem;">',
            '  <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.85rem;">',
            '    <div>',
            '      <div style="font-family:JetBrains Mono,monospace; font-size:0.7rem; color:#7A4B16; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">Curated Collector Editions &middot; Flagship Selection (' + featured.length + ')</div>',
            '      <h2 style="font-family:Cinzel,serif; color:#8B261D; font-size:1.24rem; margin:0.15rem 0 0;">Featured Flagship Editions</h2>',
            '    </div>',
            '    <div style="font-size:0.79rem; color:#584C3E; display:flex; gap:0.65rem; flex-wrap:wrap; align-items:center;"><span>Ready-to-ship archival silks, brocade throws, rugs, wall hangings, and framed MS 408 gallery prints</span><a href="feed/google-merchant.xml" target="_blank" rel="noopener" style="color:#24476B; font-weight:700; text-decoration:none;">Google &#8599;</a><a href="feed/meta-catalog.xml" target="_blank" rel="noopener" style="color:#24476B; font-weight:700; text-decoration:none;">Meta Shop &#8599;</a><a href="feed/pinterest-catalog.xml" target="_blank" rel="noopener" style="color:#8B261D; font-weight:700; text-decoration:none;">Pinterest &#8599;</a></div>',
            '  </div>',
            '  <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:0.9rem;">' + cardsHtml + '</div>',
            '</section>'
        ].join('');
    }

    function bindFeaturedContainer(containerEl, cat, onSwitchTab) {
        if (!containerEl) return;
        var featured = (cat && cat.featured_products) || [];
        var cards = containerEl.querySelectorAll('[data-featured-card]');
        for (var i = 0; i < cards.length; i++) {
            (function (el) {
                var idx = Number(el.getAttribute('data-featured-card'));
                var fp = featured[idx];
                if (!fp) return;
                var cws = fp.colorways || [];
                var selCwIdx = 0;
                var photo = el.querySelector('.mv-feat-photo');
                var cwBtns = el.querySelectorAll('[data-feat-cw]');
                for (var ci = 0; ci < cwBtns.length; ci++) {
                    cwBtns[ci].addEventListener('click', function () {
                        selCwIdx = Number(this.getAttribute('data-feat-cw')) || 0;
                        for (var cj = 0; cj < cwBtns.length; cj++) {
                            cwBtns[cj].classList.toggle('active', cwBtns[cj] === this);
                        }
                        if (photo) photo.src = resolveFeaturedImg(fp, cws[selCwIdx] || null);
                    });
                }
                var addBtn = el.querySelector('.mv-feat-add');
                if (addBtn) {
                    addBtn.addEventListener('click', function () {
                        var cw = cws.length ? (cws[selCwIdx] || cws[0]) : null;
                        var lay = fp.layout_mode || 'repeat';
                        var skuOut = fp.sku + '-' + fp.variant_id + (cw && cw.key ? ('-' + cw.key) : '') + (DUAL_LAYOUT_MODES[fp.variant_id] ? ('-' + lay) : '');
                        addItem({
                            sku: skuOut,
                            asset_id: fp.stem || fp.sku,
                            folio_key: fp.folio_key || 'MS 408',
                            title: fp.title,
                            variant_id: fp.variant_id,
                            variant_label: fp.variant_label || 'Atelier Flagship',
                            layout_mode: lay,
                            ground_color: (cw && cw.key) || 'venetian_crimson',
                            color_key: (cw && cw.key) || '',
                            color_label: (cw && cw.label) || '',
                            size: fp.default_size || '',
                            unit_price_cents: fp.price_cents || 4400,
                            qty: 1,
                            preview_image: resolveFeaturedImg(fp, cw),
                            fulfillment: fp.fulfillment || 'contrado_helix_uk',
                            contrado_sku: skuOut
                        });
                    });
                }
                var tabBtn = el.querySelector('[data-feat-tab]');
                if (tabBtn && typeof onSwitchTab === 'function') {
                    tabBtn.addEventListener('click', function () {
                        onSwitchTab(this.getAttribute('data-feat-tab') || 'prints');
                    });
                }
            })(cards[i]);
        }
    }

    async function mountHomeFeaturedSection() {
        var grid = document.getElementById('mvHomeFeaturedGrid');
        if (!grid) return;
        try {
            var cat = await getCatalog();
            var html = buildFeaturedShowcaseHtml(cat, { inlineShop: false });
            if (html) {
                grid.innerHTML = html;
                bindFeaturedContainer(grid, cat, null);
            }
        } catch (_err) {}
    }

    async function mountShopPage() {
        var root = document.getElementById('mvShopRoot');
        if (!root) return;
        root.innerHTML = '<div style="padding:2rem; text-align:center;">Loading curated merch &amp; 84-asset digital archive...</div>';
        try {
            var loaded = await Promise.all([
                getCatalog(),
                getGermplasmCatalog().catch(function () { return null; })
            ]);
            var cat = loaded[0];
            var gcat = loaded[1];
            var bundles = cat.bundles || [];
            var curated = cat.curated_merch || [];
            var atelierAll = cat.contrado_atelier_skus || [];
            var atelierFabrics = atelierAll.filter(function (x) { return Boolean(x.is_atelier_fabric); });
            var specialtyBySku = {};
            for (var asIdx = 0; asIdx < atelierAll.length; asIdx++) {
                if (!atelierAll[asIdx].is_atelier_fabric && atelierAll[asIdx].sku) {
                    specialtyBySku[atelierAll[asIdx].sku] = atelierAll[asIdx];
                }
            }
            var giftGuides = cat.academic_gift_guides || {};
            var tplById = {};
            var tplList = cat.variant_templates || [];
            for (var tIdx = 0; tIdx < tplList.length; tIdx++) {
                if (tplList[tIdx] && tplList[tIdx].variant_id) {
                    tplById[tplList[tIdx].variant_id] = tplList[tIdx];
                }
            }
            var safeTaxaList = [];
            if (gcat && gcat.taxa) {
                var tKeys = Object.keys(gcat.taxa);
                for (var tk = 0; tk < tKeys.length; tk++) {
                    var tx = gcat.taxa[tKeys[tk]];
                    if (tx && tx.safety_tier === 'STANDARD_MEDICINAL') safeTaxaList.push(tx);
                }
                safeTaxaList.sort(function (a, b) {
                    return String(a.common_name || '').localeCompare(String(b.common_name || ''));
                });
            }
            var kitByKey = {};
            if (gcat && gcat.curated_kits) {
                for (var cki = 0; cki < gcat.curated_kits.length; cki++) {
                    kitByKey[gcat.curated_kits[cki].key] = gcat.curated_kits[cki];
                }
            }
            var allItems = cat.items || [];
            var palette = cat.tee_palette || {};
            var params = new URLSearchParams(window.location.search);
            var activeProductTab = params.get('tab') || 'prints';
            if (params.get('q') && !params.get('tab')) activeProductTab = 'digital';
            var focusSku = String(params.get('sku') || '').trim();
            var feedBySku = (cat && cat.google_feed_index) || {};
            var focusFeed = focusSku ? (feedBySku[focusSku] || null) : null;
            if (!params.get('tab') && focusFeed && focusFeed.tab) {
                activeProductTab = String(focusFeed.tab);
            }
            var activeDigitalCat = 'all';
            var activeAtelierLayout = 'repeat';
            var activeHerbFormat = 'all';
            var herbsSearchQuery = '';
            var searchQuery = params.get('q') || '';
            updateGoogleMerchantJsonLd(cat, focusSku, focusFeed);
            var statusMsg = params.get('status') === 'success'
                ? '<div style="background:#ECF7F0; border:1px solid #2B5942; color:#2B5942; border-radius:4px; padding:0.8rem 1rem; margin-bottom:1rem; font-weight:600;">Checkout complete. Your Stripe receipt, digital download link, and shipment tracking details will arrive by email.</div>'
                : '';

            var ATELIER_TAB_CONFIG = {
                prints: { variantId: 'contrado_fine_art_print', addLabel: 'Add Framed Print', extraSkus: [] },
                ties: { variantId: 'contrado_silk_necktie', addLabel: 'Add Silk Tie', extraSkus: [] },
                scarves: { variantId: 'contrado_silk_scarf', addLabel: 'Add Silk Scarf', extraSkus: ['mv-gift-f25v-silk-pocket-square'] },
                throws: { variantId: 'jacquard_woven_throw', addLabel: 'Add Jacquard Throw', extraSkus: [] },
                hangings: { variantId: 'contrado_flax_linen_banner', addLabel: 'Add Wall Hanging', extraSkus: ['mv-banner-rosettes-gatefold-linen'] },
                rugs: { variantId: 'woven_area_rug', addLabel: 'Add Area Rug', extraSkus: [] },
                wallpaper: { variantId: 'custom_wallpaper', addLabel: 'Add Wallpaper', extraSkus: [] },
                pouches: { variantId: 'contrado_journal_pouch', addLabel: 'Add Edition', extraSkus: ['mv-gift-f49v-cipher-journal'] },
                fabrics: { variantId: 'contrado_fabric_yardage', addLabel: 'Add Fabric Bolt', extraSkus: [] },
                deskmats: { variantId: 'contrado_desk_mat', addLabel: 'Add Desk Blotter', extraSkus: ['mv-gift-f85v-rosette-desk-mat', 'mv-gift-f67r-solar-desk-mat'] }
            };

            var SINGLE_SHOP_FALLBACK = {
                jacquard_woven_throw: 'assets/fabrics/single_devil_throw.webp',
                woven_area_rug: 'assets/fabrics/single_devil_rug.webp',
                contrado_flax_linen_banner: 'assets/fabrics/single_devil_hanging.webp',
                custom_wallpaper: 'assets/fabrics/single_rosettes_f85v_wallpaper.webp'
            };

            function resolveAtelierCardImage(rec, vid, cw, chosenSize, layMode) {
                var lookupKey = vid;
                if (vid === 'contrado_journal_pouch') {
                    var lowSz = String(chosenSize || '').toLowerCase();
                    lookupKey = (lowSz.indexOf('pouch') !== -1 && lowSz.indexOf('set') === -1)
                        ? 'contrado_journal_pouch_pouch'
                        : 'contrado_journal_pouch_journal';
                }
                var cwMap = (cw && cw.product_images) || {};
                var recMap = rec.product_images || {};
                if (DUAL_LAYOUT_MODES[vid] && layMode === 'single') {
                    return cwMap[vid + '_single'] || recMap[vid + '_single'] || SINGLE_SHOP_FALLBACK[vid] || cwMap[vid] || rec.preview_image;
                }
                var fallback = (vid === 'contrado_silk_necktie' && ((cw && cw.tie_preview_image) || rec.tie_preview_image))
                    ? ((cw && cw.tie_preview_image) || rec.tie_preview_image)
                    : ((cw && cw.preview_image) || rec.preview_image);
                return cwMap[lookupKey] || cwMap[vid] || recMap[lookupKey] || recMap[vid] || fallback;
            }

            function resolveAtelierSceneImage(rec, vid, cw) {
                var pCode = String(rec.pattern_code || '00').toLowerCase().replace(/[^a-z0-9]+/g, '');
                var code = FEED_CODE_BY_VARIANT[vid] || 'FRM';
                var cwKey = (cw && cw.key) ? String(cw.key).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 18).replace(/-$/, '') : 'std';
                if (!rec.is_atelier_fabric) {
                    var spSlug = String(rec.sku || '').replace(/^mv-/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
                    return 'assets/scenes/mv-sp-' + spSlug + '.webp';
                }
                return 'assets/scenes/mv-' + pCode + '-' + code.toLowerCase() + '-' + cwKey + '.webp';
            }

            function openPatternRulerModal(tileUrl, titleText, vid) {
                var old = document.getElementById('mvRulerZoomModal');
                if (old && old.parentNode) old.parentNode.removeChild(old);
                var wrap = document.createElement('div');
                wrap.id = 'mvRulerZoomModal';
                wrap.style.cssText = 'position:fixed;inset:0;background:rgba(17,19,24,0.85);z-index:99999;display:flex;align-items:center;justify-content:center;padding:1rem;';
                var nTiles = 3;
                var unitIn = vid === 'custom_wallpaper' ? 24 : 4.2;
                function paintRuler() {
                    var spanIn = unitIn * nTiles;
                    var spanCm = (spanIn * 2.54).toFixed(2);
                    var ticks = [];
                    for (var tk = 0; tk <= nTiles; tk++) {
                        ticks.push('<span>' + (unitIn * tk).toFixed(1) + ' in (' + (unitIn * tk * 2.54).toFixed(1) + ' cm)</span>');
                    }
                    wrap.innerHTML = [
                        '<div style="background:#F8F3E8;color:#261F18;border:2px solid #8B261D;border-radius:6px;max-width:640px;width:100%;padding:1rem;">',
                        '  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.6rem;">',
                        '    <div><div style="font-family:JetBrains Mono,monospace;font-size:0.72rem;color:#7A4B16;font-weight:700;">300-DPI SCALE &amp; TILE REPEAT RULER</div><div style="font-family:Cinzel,serif;font-weight:700;color:#8B261D;font-size:1.05rem;">' + esc(titleText) + '</div></div>',
                        '    <button type="button" id="mvRulerCloseBtn" class="mv-cart-secondary">Close</button>',
                        '  </div>',
                        '  <div style="display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;margin-bottom:0.55rem;">',
                        '    <button type="button" class="btn-filter' + (nTiles === 1 ? ' active' : '') + '" data-mv-rgrid="1">1x1 Single Tile</button>',
                        '    <button type="button" class="btn-filter' + (nTiles === 2 ? ' active' : '') + '" data-mv-rgrid="2">2x2 Repeat</button>',
                        '    <button type="button" class="btn-filter' + (nTiles === 3 ? ' active' : '') + '" data-mv-rgrid="3">3x3 Scale Grid</button>',
                        '    <span style="margin-left:auto;font-family:JetBrains Mono,monospace;font-size:0.76rem;color:#24476B;font-weight:700;">' + spanIn.toFixed(1) + ' in &times; ' + spanIn.toFixed(1) + ' in (' + spanCm + ' cm)</span>',
                        '  </div>',
                        '  <div style="display:flex;justify-content:space-between;font-family:JetBrains Mono,monospace;font-size:0.69rem;color:#7A4B16;border-bottom:2px solid #8B261D;padding-bottom:0.2rem;margin-bottom:0.35rem;">' + ticks.join('') + '</div>',
                        '  <div style="width:100%;aspect-ratio:1/1;max-height:400px;border:1px solid rgba(110,92,69,0.5);background-color:#111318;background-image:url(' + JSON.stringify(tileUrl) + ');background-repeat:repeat;background-size:' + (100 / nTiles).toFixed(2) + '% ' + (100 / nTiles).toFixed(2) + '%;"></div>',
                        '</div>'
                    ].join('');
                    wrap.querySelector('#mvRulerCloseBtn').addEventListener('click', function () {
                        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
                    });
                    var gBtns = wrap.querySelectorAll('[data-mv-rgrid]');
                    for (var gi = 0; gi < gBtns.length; gi++) {
                        gBtns[gi].addEventListener('click', function () {
                            nTiles = Number(this.getAttribute('data-mv-rgrid')) || 3;
                            paintRuler();
                        });
                    }
                }
                wrap.addEventListener('click', function (ev) {
                    if (ev.target === wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
                });
                paintRuler();
                document.body.appendChild(wrap);
            }

            function buildAtelierProductCardsHtml(tabCfg) {
                var vid = tabCfg.variantId;
                var tpl = tplById[vid] || {};
                var cardsList = atelierFabrics.slice();
                for (var ei = 0; ei < tabCfg.extraSkus.length; ei++) {
                    if (specialtyBySku[tabCfg.extraSkus[ei]]) {
                        cardsList.push(specialtyBySku[tabCfg.extraSkus[ei]]);
                    }
                }
                window._mvActiveAtelierCards = cardsList;
                var szList = tpl.sizes || [];
                var szPrices = tpl.size_prices_cents || {};
                var dualBarHtml = DUAL_LAYOUT_MODES[vid]
                    ? ('<div id="mvShopLayoutWrap" style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center; background:var(--vellum-inset,#EFE6D4); border:1px solid rgba(110,92,69,0.28); border-radius:4px; padding:0.55rem 0.75rem; margin-bottom:1rem;">' +
                        '<span style="font-size:0.78rem; font-weight:700; color:#7A4B16;">Composition Mode:</span>' +
                        '<button type="button" class="mv-shop-tab' + (activeAtelierLayout === 'repeat' ? ' active' : '') + '" data-shop-layout="repeat" style="padding:0.28rem 0.65rem; font-size:0.75rem;">Seamless Pattern Repeat</button>' +
                        '<button type="button" class="mv-shop-tab' + (activeAtelierLayout === 'single' ? ' active' : '') + '" data-shop-layout="single" style="padding:0.28rem 0.65rem; font-size:0.75rem;">Single Hero Image / Plate</button>' +
                        '<span style="font-family:JetBrains Mono,monospace; font-size:0.72rem; color:#584C3E;">Switch between edge-to-edge repeating tile &amp; centerpiece hero placement</span>' +
                        '</div>')
                    : '';
                return dualBarHtml + '<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(275px, 1fr)); gap:1rem;">' + cardsList.map(function (f, cIdx) {
                    var isFab = Boolean(f.is_atelier_fabric);
                    var cardVid = isFab ? vid : f.variant_id;
                    var cardTpl = tplById[cardVid] || tpl;
                    var cardSizes = isFab ? szList : (cardTpl.sizes || []);
                    var cardSzPrices = cardTpl.size_prices_cents || szPrices;
                    var defSize = isFab ? (cardVid === 'contrado_fabric_yardage' ? (f.size || cardTpl.default_size || '') : (cardTpl.default_size || cardSizes[0] || '')) : (f.size || cardTpl.default_size || '');
                    var defPrice = isFab ? (cardSzPrices[defSize] || cardTpl.price_cents || f.price_cents || 4400) : (f.price_cents || cardTpl.price_cents || 4400);
                    var cws = f.colorways || [];
                    var defCw = cws.length ? cws[0] : null;
                    var defImg = resolveAtelierCardImage(f, cardVid, defCw, defSize, activeAtelierLayout);
                    var cwBlock = cws.length > 1
                        ? ('<div style="margin-bottom:0.5rem;"><div style="font-size:0.74rem; font-weight:700; margin-bottom:0.25rem;">Ground: <span class="mv-fab-cw-lbl" style="color:#8B261D;">' + esc(defCw.label) + '</span></div><div class="mv-swatch-row">' +
                            cws.map(function (cw, cwi) {
                                return '<button type="button" class="mv-swatch' + (cwi === 0 ? ' active' : '') + '" data-fab-cw="' + cwi + '" title="' + esc(cw.label) + '" style="background:' + esc(cw.hex) + ';"></button>';
                            }).join('') + '</div></div>')
                        : '';
                    var sizeOptsHtml = cardSizes.length
                        ? ('<select class="mv-fab-fmt-sel" style="width:100%; padding:0.4rem; margin-bottom:0.45rem; border:1px solid rgba(110,92,69,0.42); border-radius:3px; background:#FFFDF9; font-family:JetBrains Mono,monospace; font-size:0.73rem; font-weight:700;">' +
                            cardSizes.map(function (sz) {
                                var cents = cardSzPrices[sz] || cardTpl.price_cents || f.price_cents || 4400;
                                return '<option value="' + esc(cardVid + '|' + sz + '|' + cents) + '"' + (sz === defSize ? ' selected' : '') + '>' + esc(sz) + ' (' + fmtMoney(cents) + ')</option>';
                            }).join('') + '</select>')
                        : '';
                    var fitMode = cardVid === 'contrado_fabric_yardage' ? 'cover' : 'contain';
                    var swBtnHtml = SWATCH_ELIGIBLE_MODES[cardVid]
                        ? '<button type="button" class="mv-cart-secondary mv-fab-swatch" style="margin-top:0.35rem; width:100%; font-size:0.75rem; border-color:#2B5942; color:#2B5942; font-weight:700;">Order $18 Sample Swatch (Free Ship + $18 Credit)</button>'
                        : '';
                    return [
                        '<article data-atelier-card="' + cIdx + '" style="background:var(--vellum-plate,#F8F3E8); border:1px solid var(--vellum-border-strong,rgba(110,92,69,0.38)); border-top:3px solid #7A4B16; border-radius:4px; overflow:hidden; display:flex; flex-direction:column;">',
                        '  <div style="background:#111318; border-bottom:1px solid rgba(110,92,69,0.2); position:relative;">',
                        '    <img src="' + esc(defImg) + '" alt="' + esc(f.title) + ' — ' + esc(cardTpl.label || '') + '" class="mv-fab-photo" loading="lazy" style="width:100%; aspect-ratio:1/1; object-fit:' + fitMode + '; display:block; background:#111318;">',
                        '    <div style="display:flex; gap:0.25rem; position:absolute; bottom:6px; right:6px;">',
                        '      <button type="button" class="mv-fab-scene" data-scene-active="0" style="padding:0.15rem 0.4rem; font-size:0.68rem; font-weight:700; border-radius:3px; border:1px solid #C69B49; background:rgba(17,19,24,0.88); color:#F8F3E8; cursor:pointer;">Room View</button>',
                        '      <button type="button" class="mv-fab-ruler" style="padding:0.15rem 0.4rem; font-size:0.68rem; font-weight:700; border-radius:3px; border:1px solid #C69B49; background:rgba(17,19,24,0.88); color:#D4AF63; cursor:pointer;">3x3 Ruler</button>',
                        '    </div>',
                        '  </div>',
                        '  <div style="padding:0.85rem; display:flex; flex-direction:column; flex:1;">',
                        '    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.2rem;">',
                        '      <span style="font-family:JetBrains Mono,monospace; font-size:0.67rem; color:#7A4B16; font-weight:700; text-transform:uppercase;">' + esc(cardTpl.short_tab_label || cardTpl.label || 'Atelier Edition') + '</span>',
                        '      <span style="font-family:JetBrains Mono,monospace; font-size:0.66rem; background:#EFE6D4; color:#24476B; border:1px solid rgba(36,71,107,0.3); padding:0.06rem 0.34rem; border-radius:3px; font-weight:700;">' + esc(f.folio_key) + '</span>',
                        '    </div>',
                        '    <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:0.95rem; margin-bottom:0.25rem;">' + esc(f.title) + '</div>',
                        cwBlock,
                        '    <div style="font-family:JetBrains Mono,monospace; font-size:0.71rem; color:#24476B; margin-bottom:0.3rem;">' + esc(f.repeat_note || f.substrates || '') + '</div>',
                        '    <p style="font-size:0.8rem; color:#584C3E; margin:0 0 0.6rem; flex:1; line-height:1.4;">' + esc(cardTpl.spec || f.spec || '') + '</p>',
                        sizeOptsHtml,
                        '    <button type="button" class="mv-cart-primary mv-fab-add" style="background:#7A4B16; border-color:#5A350C; padding:0.45rem 0.65rem; font-size:0.8rem;">' + esc(tabCfg.addLabel) + ' &mdash; ' + fmtMoney(defPrice) + '</button>',
                             swBtnHtml,
                        '  </div>',
                        '</article>'
                    ].join('');
                }).join('') + '</div>';
            }

            function renderShop() {
                var guideKeys = Object.keys(giftGuides);
                var tabsHtml = [
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'prints' ? ' active' : '') + '" data-prod-tab="prints">Framed Fine-Art Prints (' + atelierFabrics.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'ties' ? ' active' : '') + '" data-prod-tab="ties">100% Silk Neckties (' + atelierFabrics.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'scarves' ? ' active' : '') + '" data-prod-tab="scarves">100% Silk Scarves (' + (atelierFabrics.length + 1) + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'throws' ? ' active' : '') + '" data-prod-tab="throws">Yarn-Dyed Throws (' + atelierFabrics.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'hangings' ? ' active' : '') + '" data-prod-tab="hangings">Woven Wall Hangings (' + (atelierFabrics.length + 1) + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'rugs' ? ' active' : '') + '" data-prod-tab="rugs">Woven Area Rugs (' + atelierFabrics.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'wallpaper' ? ' active' : '') + '" data-prod-tab="wallpaper">Wallpaper &amp; Murals (' + atelierFabrics.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'pouches' ? ' active' : '') + '" data-prod-tab="pouches">Velvet Pouches &amp; Journals (' + (atelierFabrics.length + 1) + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'fabrics' ? ' active' : '') + '" data-prod-tab="fabrics">Printed Fabric Bolts (' + atelierFabrics.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'deskmats' ? ' active' : '') + '" data-prod-tab="deskmats">Study Desk Blotters (' + (atelierFabrics.length + 2) + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'gifts' ? ' active' : '') + '" data-prod-tab="gifts">Academic Gifts (' + guideKeys.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'herbs' ? ' active' : '') + '" data-prod-tab="herbs">Herbs &amp; Seeds (' + safeTaxaList.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'tees' ? ' active' : '') + '" data-prod-tab="tees">Unisex T-Shirts (' + curated.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'mugs' ? ' active' : '') + '" data-prod-tab="mugs">11oz Ceramic Mugs (' + curated.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'stickers' ? ' active' : '') + '" data-prod-tab="stickers">Vinyl Stickers (' + curated.length + ')</button>',
                    '<button type="button" class="mv-shop-tab' + (activeProductTab === 'digital' ? ' active' : '') + '" data-prod-tab="digital">300-DPI Archive (' + allItems.length + ')</button>'
                ].join('');

                var bodyHtml = '';
                var activeAtelierTabCfg = ATELIER_TAB_CONFIG[activeProductTab] || null;
                if (activeAtelierTabCfg) {
                    bodyHtml = buildAtelierProductCardsHtml(activeAtelierTabCfg);
                } else if (activeProductTab === 'gifts') {
                    var skuLookup = {};
                    for (var sbi = 0; sbi < atelierAll.length; sbi++) skuLookup[atelierAll[sbi].sku] = atelierAll[sbi];
                    for (var bi2 = 0; bi2 < bundles.length; bi2++) skuLookup[bundles[bi2].sku] = bundles[bi2];
                    bodyHtml = guideKeys.map(function (gk) {
                        var g = giftGuides[gk];
                        var gCards = (g.recommended_skus || []).map(function (rk) {
                            var rec = skuLookup[rk];
                            if (!rec) return '';
                            var gImg = (rec.product_images && rec.product_images[rec.variant_id || 'contrado_fine_art_print']) || rec.preview_image;
                            var gPrice = rec.price_cents || 3900;
                            var gVid = rec.variant_id || (rec.asset_count ? 'bundle' : 'contrado_fine_art_print');
                            return [
                                '<article style="background:var(--vellum-plate,#F8F3E8); border:1px solid rgba(110,92,69,0.38); border-radius:4px; overflow:hidden; display:flex; flex-direction:column;">',
                                '  <img src="' + esc(gImg) + '" alt="' + esc(rec.title) + '" loading="lazy" style="width:100%; aspect-ratio:1/1; object-fit:contain; background:#111318; display:block;">',
                                '  <div style="padding:0.8rem; display:flex; flex-direction:column; flex:1;">',
                                '    <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:0.9rem; margin-bottom:0.2rem;">' + esc(rec.title) + '</div>',
                                '    <div style="font-size:0.78rem; color:#2B5942; font-weight:700; margin-bottom:0.55rem;">' + fmtMoney(gPrice) + '</div>',
                                '    <button type="button" class="mv-cart-primary mv-gift-rec-add" data-gift-sku="' + esc(rec.sku) + '" data-gift-vid="' + esc(gVid) + '" style="margin-top:auto; padding:0.42rem 0.65rem; font-size:0.78rem;">Add to Cart &mdash; ' + fmtMoney(gPrice) + '</button>',
                                '  </div>',
                                '</article>'
                            ].join('');
                        }).join('');
                        var gSeedBtns = (g.seed_kits || []).map(function (skKey) {
                            var ko = kitByKey[skKey];
                            if (!ko) return '';
                            return '<button type="button" class="mv-cart-secondary" data-mv-add-kit="' + esc(ko.key) + '" style="font-size:0.76rem; border-color:#2B5942; color:#2B5942; font-weight:700;">+ Nursery Kit: ' + esc(ko.title) + ' (' + ((ko.items && ko.items.length) || 0) + ' taxa)</button>';
                        }).join('');
                        var gKitBar = gSeedBtns
                            ? '<div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-top:0.7rem;">' + gSeedBtns + '</div>'
                            : '';
                        return [
                            '<section style="margin-bottom:1.5rem;">',
                            '  <h2 style="font-family:Cinzel,serif; color:#8B261D; font-size:1.08rem; margin:0 0 0.25rem;">' + esc(g.label) + '</h2>',
                            '  <p style="font-size:0.86rem; color:#584C3E; margin:0 0 0.75rem;">' + esc(g.tagline) + '</p>',
                            '  <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(235px, 1fr)); gap:0.9rem;">' + gCards + '</div>',
                               gKitBar,
                            '</section>'
                        ].join('');
                    }).join('');
                } else if (activeProductTab === 'herbs') {
                    var kitsList = (gcat && gcat.curated_kits) || [];
                    var kitsHtml = kitsList.map(function (ko) {
                        var estCents = Number(ko.estimated_total_cents) || 0;
                        return [
                            '<article style="background:var(--vellum-plate,#F8F3E8); border:1px solid rgba(43,89,66,0.38); border-top:3px solid #2B5942; border-radius:4px; padding:0.9rem; display:flex; flex-direction:column;">',
                            '  <div style="font-family:Cinzel,serif; font-weight:700; color:#2B5942; font-size:0.96rem; margin-bottom:0.2rem;">' + esc(ko.title) + '</div>',
                            '  <p style="font-size:0.8rem; color:#584C3E; margin:0 0 0.6rem; flex:1; line-height:1.4;">' + esc(ko.subtitle || '') + '</p>',
                            '  <button type="button" class="mv-cart-primary" data-mv-add-kit="' + esc(ko.key) + '" style="background:#2B5942; border-color:#1E4230; padding:0.42rem 0.65rem; font-size:0.78rem;">Add Kit to Partner List &mdash; ' + ((ko.items && ko.items.length) || 0) + ' Taxa' + (estCents ? (' (~' + fmtMoney(estCents) + ')') : '') + '</button>',
                            '</article>'
                        ].join('');
                    }).join('');
                    bodyHtml = [
                        '<div style="background:#ECF7F0; border:1px solid #2B5942; border-left:4px solid #2B5942; border-radius:4px; padding:0.85rem 1rem; margin-bottom:1.1rem; font-size:0.84rem; color:#1E2A22; line-height:1.45;">',
                        '  <strong>Live Botanical Seed &amp; Medicinal Apothecary Split-Cart (' + safeTaxaList.length + ' Safe Standard-Medicinal Taxa):</strong> ',
                        '  Curated partner nursery &amp; seed-bank selections excluded from toxic/restricted folios. Items below save directly into your <strong>Partner Nurseries List</strong> in the drawer for 1-click nursery handoff (never billed by Voynich Studio; partner affiliate links may earn a small research commission).',
                        '</div>',
                        (kitsHtml ? '<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:0.9rem; margin-bottom:1.2rem;">' + kitsHtml + '</div>' : ''),
                        '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:1rem;">',
                        '  <div style="display:flex; gap:0.4rem; flex-wrap:wrap;" id="mvHerbFmtBar">',
                        '    <button type="button" class="btn-filter' + (activeHerbFormat === 'all' ? ' active' : '') + '" data-herb-fmt="all">All Formats (' + safeTaxaList.length + ')</button>',
                        '    <button type="button" class="btn-filter' + (activeHerbFormat === 'seed' ? ' active' : '') + '" data-herb-fmt="seed">Seeds</button>',
                        '    <button type="button" class="btn-filter' + (activeHerbFormat === 'plant' ? ' active' : '') + '" data-herb-fmt="plant">Live Plants</button>',
                        '    <button type="button" class="btn-filter' + (activeHerbFormat === 'dried' ? ' active' : '') + '" data-herb-fmt="dried">Dried Herb / Root</button>',
                        '    <button type="button" class="btn-filter' + (activeHerbFormat === 'tincture' ? ' active' : '') + '" data-herb-fmt="tincture">Liquid Extracts</button>',
                        '  </div>',
                        '  <div style="display:flex; gap:0.45rem; align-items:center; flex-wrap:wrap;">',
                        '    <input type="text" id="mvHerbsSearch" value="' + esc(herbsSearchQuery) + '" placeholder="Search binomial, common name, or folio..." style="min-width:225px; padding:0.42rem 0.7rem; border:1px solid rgba(110,92,69,0.45); border-radius:4px; background:#FFFDF9;">',
                        '    <button type="button" class="mv-cart-secondary" id="mvOpenPartnerDrawerBtn" style="font-size:0.78rem; border-color:#2B5942; color:#2B5942; font-weight:700;">Open Partner Drawer</button>',
                        '  </div>',
                        '</div>',
                        '<div id="mvHerbsGrid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(275px, 1fr)); gap:1rem;"></div>'
                    ].join('');
                } else if (activeProductTab === 'tees') {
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

                var featuredSectionHtml = buildFeaturedShowcaseHtml(cat, { inlineShop: true });
                root.innerHTML = statusMsg + featuredSectionHtml + '<div class="mv-shop-tabs" id="mvShopTabs">' + tabsHtml + '</div>' + bodyHtml;

                var featSectionEl = document.getElementById('mvFeaturedProductsSection');
                if (featSectionEl) {
                    bindFeaturedContainer(featSectionEl, cat, function (nextTab) {
                        activeProductTab = nextTab;
                        renderShop();
                        var tabsEl = document.getElementById('mvShopTabs');
                        if (tabsEl && tabsEl.scrollIntoView) tabsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    });
                }

                var herbsGrid = document.getElementById('mvHerbsGrid');
                if (herbsGrid) {
                    var herbFmtBar = document.getElementById('mvHerbFmtBar');
                    var herbSearchEl = document.getElementById('mvHerbsSearch');
                    var openPartnerBtn = document.getElementById('mvOpenPartnerDrawerBtn');
                    if (openPartnerBtn) {
                        openPartnerBtn.addEventListener('click', openDrawer);
                    }
                    function renderHerbsGrid() {
                        var hq = (herbSearchEl && herbSearchEl.value ? herbSearchEl.value : herbsSearchQuery).trim().toLowerCase();
                        var filteredHerbs = safeTaxaList.filter(function (tx) {
                            var offs = tx.offers || {};
                            if (activeHerbFormat !== 'all' && !offs[activeHerbFormat]) return false;
                            if (hq) {
                                var hay = [tx.key, tx.common_name, tx.scientific_name, tx.folio_key].join(' ').toLowerCase();
                                if (hay.indexOf(hq) === -1) return false;
                            }
                            return true;
                        });
                        herbsGrid.innerHTML = filteredHerbs.map(function (tx) {
                            var fk = String(tx.folio_key || '').toLowerCase();
                            var cleanF = fk.replace(/^f/, '');
                            var thumb = fk ? ('assets/botanical/' + fk + '_plant.jpg') : (cleanF ? ('assets/images/' + cleanF + '.svg') : 'assets/images/85v_and_86r_(foldout).svg');
                            var panel = renderGermplasmPanel({
                                folioKey: fk,
                                taxonKey: tx.key,
                                commonName: tx.common_name,
                                scientificName: tx.scientific_name,
                                safetyTier: tx.safety_tier
                            });
                            return [
                                '<article style="background:var(--vellum-plate,#F8F3E8); border:1px solid rgba(110,92,69,0.38); border-top:3px solid #2B5942; border-radius:4px; overflow:hidden; display:flex; flex-direction:column;">',
                                '  <div style="background:#111318; height:175px; display:flex; align-items:center; justify-content:center; position:relative; border-bottom:1px solid rgba(110,92,69,0.2);">',
                                '    <img src="' + esc(thumb) + '" alt="' + esc(tx.common_name) + '" loading="lazy" style="max-width:94%; max-height:165px; object-fit:contain;">',
                                (fk ? '    <span style="position:absolute; top:6px; left:6px; font-family:JetBrains Mono,monospace; font-size:0.66rem; background:rgba(248,243,232,0.92); color:#24476B; padding:0.08rem 0.34rem; border-radius:3px; font-weight:700;">' + esc(fk) + '</span>' : ''),
                                '    <span style="position:absolute; top:6px; right:6px; font-family:JetBrains Mono,monospace; font-size:0.64rem; background:rgba(43,89,66,0.92); color:#FFF; padding:0.08rem 0.34rem; border-radius:3px; font-weight:700;">STANDARD MEDICINAL</span>',
                                '  </div>',
                                '  <div style="padding:0.8rem; display:flex; flex-direction:column; flex:1;">',
                                '    <div style="font-family:Cinzel,serif; font-weight:700; color:#8B261D; font-size:0.92rem; margin-bottom:0.15rem;">' + esc(tx.common_name) + '</div>',
                                '    <div style="font-style:italic; font-size:0.78rem; color:#584C3E; margin-bottom:0.45rem;">' + esc(tx.scientific_name) + '</div>',
                                     panel,
                                '  </div>',
                                '</article>'
                            ].join('');
                        }).join('') || '<div style="grid-column:1/-1; padding:1.5rem; text-align:center;">No matching medicinal herb specimens.</div>';
                    }
                    if (herbFmtBar) {
                        herbFmtBar.addEventListener('click', function (ev) {
                            var hb = ev.target && ev.target.closest ? ev.target.closest('[data-herb-fmt]') : null;
                            if (!hb) return;
                            activeHerbFormat = hb.getAttribute('data-herb-fmt') || 'all';
                            var allHb = herbFmtBar.querySelectorAll('[data-herb-fmt]');
                            for (var x = 0; x < allHb.length; x++) allHb[x].classList.toggle('active', allHb[x] === hb);
                            renderHerbsGrid();
                        });
                    }
                    if (herbSearchEl) {
                        herbSearchEl.addEventListener('input', function () {
                            herbsSearchQuery = herbSearchEl.value;
                            renderHerbsGrid();
                        });
                    }
                    renderHerbsGrid();
                }

                var tabBtns = document.querySelectorAll('[data-prod-tab]');
                for (var ti = 0; ti < tabBtns.length; ti++) {
                    tabBtns[ti].addEventListener('click', function () {
                        activeProductTab = this.getAttribute('data-prod-tab');
                        renderShop();
                    });
                }
                var shopLayoutWrap = document.getElementById('mvShopLayoutWrap');
                if (shopLayoutWrap) {
                    shopLayoutWrap.addEventListener('click', function (ev) {
                        var lb = ev.target && ev.target.closest ? ev.target.closest('[data-shop-layout]') : null;
                        if (!lb) return;
                        activeAtelierLayout = lb.getAttribute('data-shop-layout') === 'single' ? 'single' : 'repeat';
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

                // Bind Studio Atelier Product Cards across prints, ties, scarves, hangings, pouches, fabrics, deskmats
                var atCards = root.querySelectorAll('[data-atelier-card]');
                var activeCardsArr = window._mvActiveAtelierCards || atelierFabrics;
                var tabAddLbl = (activeAtelierTabCfg && activeAtelierTabCfg.addLabel) || 'Add Edition';
                for (var fk = 0; fk < atCards.length; fk++) {
                    (function (el) {
                        var fObj = activeCardsArr[Number(el.getAttribute('data-atelier-card'))];
                        if (!fObj) return;
                        var baseVid = (activeAtelierTabCfg && fObj.is_atelier_fabric) ? activeAtelierTabCfg.variantId : fObj.variant_id;
                        var sel = el.querySelector('.mv-fab-fmt-sel');
                        var img = el.querySelector('.mv-fab-photo');
                        var btn = el.querySelector('.mv-fab-add');
                        var cwLbl = el.querySelector('.mv-fab-cw-lbl');
                        var cws = fObj.colorways || [];
                        var selectedCwIdx = 0;
                        function currentCw() {
                            return cws.length ? (cws[selectedCwIdx] || cws[0]) : null;
                        }
                        function readChoice() {
                            if (sel && sel.value) {
                                var parts = String(sel.value).split('|');
                                return {
                                    vid: parts[0] || baseVid,
                                    size: parts[1] || fObj.size || '',
                                    cents: Number(parts[2]) || fObj.price_cents || 4400
                                };
                            }
                            return { vid: baseVid, size: fObj.size || '', cents: fObj.price_cents || 4400 };
                        }
                        function refreshCard() {
                            var ch = readChoice();
                            var cw = currentCw();
                            if (img) {
                                img.src = resolveAtelierCardImage(fObj, ch.vid, cw, ch.size, activeAtelierLayout);
                                img.style.objectFit = ch.vid === 'contrado_fabric_yardage' ? 'cover' : 'contain';
                            }
                            if (cwLbl && cw) cwLbl.textContent = cw.label;
                            if (btn) btn.textContent = tabAddLbl + ' \u2014 ' + fmtMoney(ch.cents);
                        }
                        var cwBtns = el.querySelectorAll('[data-fab-cw]');
                        for (var cwi = 0; cwi < cwBtns.length; cwi++) {
                            cwBtns[cwi].addEventListener('click', function () {
                                selectedCwIdx = Number(this.getAttribute('data-fab-cw')) || 0;
                                for (var k2 = 0; k2 < cwBtns.length; k2++) {
                                    cwBtns[k2].classList.toggle('active', cwBtns[k2] === this);
                                }
                                refreshCard();
                            });
                        }
                        if (focusFeed && fObj.sku === focusFeed.catalog_sku) {
                            if (focusFeed.color_key && cws.length) {
                                for (var fci = 0; fci < cws.length; fci++) {
                                    if (cws[fci].key === focusFeed.color_key) {
                                        selectedCwIdx = fci;
                                        break;
                                    }
                                }
                                for (var k3 = 0; k3 < cwBtns.length; k3++) {
                                    cwBtns[k3].classList.toggle('active', k3 === selectedCwIdx);
                                }
                                refreshCard();
                            }
                            el.style.boxShadow = '0 0 0 3px #C69B49';
                            setTimeout(function () {
                                if (el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }, 80);
                        }
                        var sceneBtn = el.querySelector('.mv-fab-scene');
                        var rulerBtn = el.querySelector('.mv-fab-ruler');
                        var swatchBtn = el.querySelector('.mv-fab-swatch');
                        if (sceneBtn && img) {
                            sceneBtn.addEventListener('click', function () {
                                var ch = readChoice();
                                var cw = currentCw();
                                var isSc = this.getAttribute('data-scene-active') === '1';
                                if (isSc) {
                                    this.setAttribute('data-scene-active', '0');
                                    this.textContent = 'Room View';
                                    img.src = resolveAtelierCardImage(fObj, ch.vid, cw, ch.size, activeAtelierLayout);
                                } else {
                                    this.setAttribute('data-scene-active', '1');
                                    this.textContent = 'Studio View';
                                    img.src = resolveAtelierSceneImage(fObj, ch.vid, cw);
                                }
                            });
                        }
                        if (rulerBtn) {
                            rulerBtn.addEventListener('click', function () {
                                var ch = readChoice();
                                var cw = currentCw();
                                var tileImg = (cw && cw.preview_image) || fObj.preview_image || resolveAtelierCardImage(fObj, ch.vid, cw, ch.size, 'repeat');
                                openPatternRulerModal(tileImg, fObj.title, ch.vid);
                            });
                        }
                        if (swatchBtn) {
                            swatchBtn.addEventListener('click', function () {
                                var ch = readChoice();
                                var cw = currentCw();
                                var swSku = fObj.sku + '-physical_sample_swatch' + (cw && cw.key ? ('-' + cw.key) : '');
                                addItem({
                                    sku: swSku,
                                    asset_id: fObj.id || fObj.sku,
                                    folio_key: fObj.folio_key,
                                    title: fObj.title + ' — $18 Sample Swatch',
                                    variant_id: 'physical_sample_swatch',
                                    variant_label: '8x8 in Physical Sample Swatch (Free Ship + $18 Credit)',
                                    layout_mode: 'repeat',
                                    ground_color: cw ? cw.key : 'venetian_crimson',
                                    color_key: cw ? cw.key : '',
                                    color_label: cw ? cw.label : '',
                                    size: '8x8 in Archival Sample Swatch (Free Ship + $18 Credit)',
                                    unit_price_cents: 1800,
                                    qty: 1,
                                    preview_image: (cw && cw.preview_image) || fObj.preview_image,
                                    fulfillment: 'contrado_helix_uk',
                                    contrado_sku: swSku
                                });
                            });
                        }
                        if (sel) sel.addEventListener('change', refreshCard);
                        if (btn) {
                            btn.addEventListener('click', function () {
                                var ch = readChoice();
                                var cw = currentCw();
                                var layUse = DUAL_LAYOUT_MODES[ch.vid] ? activeAtelierLayout : 'repeat';
                                var chosenImg = resolveAtelierCardImage(fObj, ch.vid, cw, ch.size, layUse);
                                var skuKey = ch.vid === fObj.variant_id ? fObj.sku : (fObj.sku + '-' + ch.vid);
                                if (cw && cw.key) skuKey = skuKey + '-' + cw.key;
                                if (DUAL_LAYOUT_MODES[ch.vid]) skuKey = skuKey + '-' + layUse;
                                var tplUse = tplById[ch.vid] || {};
                                addItem({
                                    sku: skuKey,
                                    asset_id: fObj.id || fObj.sku,
                                    folio_key: fObj.folio_key,
                                    title: fObj.title,
                                    variant_id: ch.vid,
                                    variant_label: (tplUse.label || 'Atelier Edition') + (DUAL_LAYOUT_MODES[ch.vid] ? (' · ' + (layUse === 'single' ? 'Single Hero Image' : 'Seamless Pattern Repeat')) : ''),
                                    layout_mode: layUse,
                                    ground_color: cw ? cw.key : 'venetian_crimson',
                                    color_key: cw ? cw.key : '',
                                    color_label: cw ? cw.label : '',
                                    size: ch.size,
                                    unit_price_cents: ch.cents,
                                    qty: 1,
                                    preview_image: chosenImg,
                                    fulfillment: 'contrado_helix_uk',
                                    contrado_sku: skuKey
                                });
                            });
                        }
                    })(atCards[fk]);
                }

                // Bind Academic Gift guide buttons
                var giftBtns = root.querySelectorAll('.mv-gift-rec-add');
                for (var gi = 0; gi < giftBtns.length; gi++) {
                    giftBtns[gi].addEventListener('click', function () {
                        var gSku = this.getAttribute('data-gift-sku');
                        var gVid = this.getAttribute('data-gift-vid');
                        var rec = null;
                        for (var ai = 0; ai < atelierAll.length; ai++) if (atelierAll[ai].sku === gSku) { rec = atelierAll[ai]; break; }
                        if (!rec) for (var bi3 = 0; bi3 < bundles.length; bi3++) if (bundles[bi3].sku === gSku) { rec = bundles[bi3]; break; }
                        if (!rec) return;
                        var gImg = (rec.product_images && rec.product_images[rec.variant_id || gVid]) || rec.preview_image;
                        addItem({
                            sku: rec.sku,
                            folio_key: rec.folio_key || '',
                            title: rec.title,
                            variant_id: gVid,
                            variant_label: (tplById[gVid] && tplById[gVid].label) || 'Academic Gift Edition',
                            unit_price_cents: rec.price_cents || 3900,
                            qty: 1,
                            preview_image: gImg,
                            fulfillment: rec.fulfillment || 'contrado_helix_uk',
                            contrado_sku: rec.asset_count ? '' : rec.sku
                        });
                    });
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
        var shopHeroBtn = document.getElementById('mvShopHeroCartBtn');
        if (shopHeroBtn && !shopHeroBtn._mvBound) {
            shopHeroBtn._mvBound = true;
            shopHeroBtn.addEventListener('click', openDrawer);
        }
        if (!document._mvGermplasmDelegated) {
            document._mvGermplasmDelegated = true;
            document.addEventListener('click', function (ev) {
                var gpBtn = ev.target && ev.target.closest ? ev.target.closest('[data-mv-add-germplasm]') : null;
                if (gpBtn) {
                    ev.preventDefault();
                    ev.stopPropagation();
                    var spec = String(gpBtn.getAttribute('data-mv-add-germplasm') || '');
                    var pair = spec.split('|');
                    if (pair.length >= 2 && pair[0] && pair[1]) {
                        addPartnerFormat(pair[0], pair[1], 1);
                    }
                    return;
                }
                var kitBtn = ev.target && ev.target.closest ? ev.target.closest('[data-mv-add-kit]') : null;
                if (kitBtn) {
                    ev.preventDefault();
                    ev.stopPropagation();
                    var kitKey = String(kitBtn.getAttribute('data-mv-add-kit') || '');
                    if (kitKey) addCuratedKit(kitKey);
                    return;
                }
                var pdpAdd = ev.target && ev.target.closest ? ev.target.closest('[data-mv-pdp-add]') : null;
                if (pdpAdd) {
                    ev.preventDefault();
                    var pdpVid = String(pdpAdd.getAttribute('data-mv-pdp-vid') || 'contrado_fine_art_print');
                    var pdpGeo = resolveGeoFulfillment(pdpVid, getShipCountry());
                    addItem({
                        sku: String(pdpAdd.getAttribute('data-mv-pdp-sku') || ''),
                        asset_id: String(pdpAdd.getAttribute('data-mv-pdp-asset') || ''),
                        folio_key: String(pdpAdd.getAttribute('data-mv-pdp-folio') || 'MS 408'),
                        title: String(pdpAdd.getAttribute('data-mv-pdp-title') || 'Voynich Edition'),
                        variant_id: pdpVid,
                        variant_label: String(pdpAdd.getAttribute('data-mv-pdp-label') || 'Atelier Edition'),
                        layout_mode: 'repeat',
                        ground_color: String(pdpAdd.getAttribute('data-mv-pdp-color-key') || 'venetian_crimson'),
                        color_key: String(pdpAdd.getAttribute('data-mv-pdp-color-key') || ''),
                        color_label: String(pdpAdd.getAttribute('data-mv-pdp-color-label') || ''),
                        size: String(pdpAdd.getAttribute('data-mv-pdp-size') || ''),
                        unit_price_cents: Number(pdpAdd.getAttribute('data-mv-pdp-cents')) || 4400,
                        qty: 1,
                        preview_image: String(pdpAdd.getAttribute('data-mv-pdp-img') || ''),
                        fulfillment: pdpGeo.provider
                    });
                    openDrawer();
                    return;
                }
                var pdpSw = ev.target && ev.target.closest ? ev.target.closest('[data-mv-pdp-swatch]') : null;
                if (pdpSw) {
                    ev.preventDefault();
                    addItem({
                        sku: String(pdpSw.getAttribute('data-mv-pdp-sku') || '') + '-swatch',
                        asset_id: String(pdpSw.getAttribute('data-mv-pdp-asset') || ''),
                        folio_key: String(pdpSw.getAttribute('data-mv-pdp-folio') || 'MS 408'),
                        title: String(pdpSw.getAttribute('data-mv-pdp-title') || 'Voynich Edition') + ' — $18 Sample Swatch',
                        variant_id: 'physical_sample_swatch',
                        variant_label: '8x8 in Physical Sample Swatch (Free Ship + $18 Credit)',
                        layout_mode: 'repeat',
                        ground_color: String(pdpSw.getAttribute('data-mv-pdp-color-key') || 'venetian_crimson'),
                        color_key: String(pdpSw.getAttribute('data-mv-pdp-color-key') || ''),
                        color_label: String(pdpSw.getAttribute('data-mv-pdp-color-label') || ''),
                        size: '8x8 in Archival Sample Swatch (Free Ship + $18 Credit)',
                        unit_price_cents: 1800,
                        qty: 1,
                        preview_image: String(pdpSw.getAttribute('data-mv-pdp-img') || ''),
                        fulfillment: 'contrado_helix_uk'
                    });
                    openDrawer();
                }
            });
        }
        hydratePartnerListFromUrl();
        mountHomeFeaturedSection();
        mountShopPage();
    }

    window.MV_CART = {
        addItem: addItem,
        addPartnerFormat: addPartnerFormat,
        addCuratedKit: addCuratedKit,
        renderGermplasmPanel: renderGermplasmPanel,
        getGermplasmCatalog: getGermplasmCatalog,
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
