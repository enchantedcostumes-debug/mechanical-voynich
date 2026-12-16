/* THE MECHANICAL VOYNICH · HYBRID SPAGYRIC DOSSIER CONTROLLER */
(function () {
    "use strict";
    var API_BASE = "https://ozark-oracle.com";
    var ASSET_VER = "20261215j";
    function withVer(u) {
        if (!u || /^(https?:|data:|blob:)/i.test(u)) return u || "";
        return u.indexOf("?") === -1 ? (u + "?v=" + ASSET_VER) : u;
    }
    var COMPOSITE_SVG_MAP = {
        "88v": "88v_and_89r.svg",
        "89r": "88v_and_89r.svg",
        "89v": "89v_(part).svg",
        "90v": "90v_(part).svg",
        "94v": "94v_and_95r.svg",
        "95r": "94v_and_95r.svg",
        "100v": "100v_and_101r.svg",
        "101r": "100v_and_101r.svg",
        "101v": "101v_(part).svg",
        "102r": "101v_(part)_and_102r.svg",
        "102v": "102v_(part).svg"
    };
    var LOST_FOLIOS = {
        "12r": 1, "12v": 1, "59r": 1, "59v": 1, "60r": 1, "60v": 1,
        "61r": 1, "61v": 1, "62r": 1, "62v": 1, "63r": 1, "63v": 1,
        "64r": 1, "64v": 1, "74r": 1, "74v": 1, "91r": 1, "91v": 1,
        "92r": 1, "92v": 1, "97r": 1, "97v": 1, "98r": 1, "98v": 1,
        "109r": 1, "109v": 1, "110r": 1, "110v": 1
    };
    var ANIM_GIF_FOLIOS = {
        "f1v": 1, "f2r": 1, "f2v": 1, "f3r": 1, "f3v": 1, "f4r": 1, "f4v": 1, "f5r": 1, "f5v": 1,
        "f6r": 1, "f6v": 1, "f7r": 1, "f7v": 1, "f8r": 1, "f8v": 1, "f9r": 1, "f9v": 1, "f10r": 1,
        "f10v": 1, "f11r": 1, "f13r": 1, "f13v": 1, "f14r": 1, "f14v": 1, "f15r": 1, "f15v": 1,
        "f16r": 1, "f16v": 1, "f17v": 1, "f18r": 1, "f18v": 1, "f19r": 1, "f19v": 1, "f20r": 1,
        "f25r": 1, "f25v": 1, "f26v": 1, "f33v": 1, "f38v": 1, "f41v": 1, "f51v": 1, "f65r": 1, "f93r": 1
    };

    function esc(s) {
        var d = document.createElement("div");
        d.textContent = s == null ? "" : String(s);
        return d.innerHTML;
    }

    function isLocalPreviewHost() {
        var h = (window.location && window.location.hostname) ? window.location.hostname.toLowerCase() : "";
        return h === "127.0.0.1" || h === "localhost" || window.location.protocol === "file:";
    }

    async function fetchHybrid(livePath, staticPath) {
        var h = (window.location && window.location.hostname) ? window.location.hostname.toLowerCase() : "";
        var useDirectStatic = isLocalPreviewHost() || h === "voynich.ozark-oracle.com";
        if (API_BASE && !useDirectStatic) {
            var ctrl = new AbortController();
            var timer = setTimeout(function () { ctrl.abort(); }, 2500);
            try {
                var res = await fetch(API_BASE + livePath, { signal: ctrl.signal });
                clearTimeout(timer);
                if (res.ok) {
                    return { source: "Live PostgreSQL API (" + API_BASE + ")", data: await res.json() };
                }
            } catch (e) {
                clearTimeout(timer);
            }
        }
        var snapRes = await fetch(withVer(staticPath));
        if (!snapRes.ok) throw new Error("Failed to load " + staticPath);
        return { source: "PostgreSQL Static Snapshot", data: await snapRes.json() };
    }

    function resolveHerbMedia(d) {
        var folioKey = String(d.folio_key || "").trim().toLowerCase();
        if (!folioKey && d.voynich_folios) {
            var tok = String(d.voynich_folios).split(/[,;\s]+/)[0] || "";
            if (tok) folioKey = "f" + tok.toLowerCase().replace(/^f/, "");
        }
        if (!folioKey && window.BOTANICAL_DATA && d.scientific_name) {
            var targetBin = String(d.scientific_name).toLowerCase().trim().split(/\s+/).slice(0, 2).join(" ");
            var keys = Object.keys(window.BOTANICAL_DATA);
            for (var i = 0; i < keys.length; i++) {
                var e = window.BOTANICAL_DATA[keys[i]];
                if (e && e.binomial && String(e.binomial).toLowerCase().indexOf(targetBin) !== -1) {
                    folioKey = keys[i].toLowerCase();
                    break;
                }
            }
        }
        var clean = folioKey.replace(/^f/, "");
        var svgFile = COMPOSITE_SVG_MAP[clean] || (clean ? clean + ".svg" : "");
        var isLost = Boolean(clean && LOST_FOLIOS[clean]);
        var bEntry = (folioKey && window.BOTANICAL_DATA) ? (window.BOTANICAL_DATA[folioKey] || window.BOTANICAL_DATA[clean] || null) : null;
        var folioSvg = d.folio_svg || (!isLost && svgFile ? "assets/images/" + svgFile : "");
        var folioImg = d.folio_image || folioSvg || (window.FOLIO_IMAGES_DATA && !isLost ? (window.FOLIO_IMAGES_DATA[clean] || window.FOLIO_IMAGES_DATA[folioKey] || "") : "");
        var rawPlant = (bEntry && typeof bEntry.plant_photo === "string") ? bEntry.plant_photo : (d.plant_image || "");
        if (rawPlant.indexOf("botanical_svg") !== -1) rawPlant = "";
        var rawRoot = (bEntry && typeof bEntry.root_photo === "string") ? bEntry.root_photo : (d.root_image || "");
        if (rawRoot.indexOf("botanical_svg") !== -1) rawRoot = "";
        var plantImg = withVer(rawPlant);
        var rootImg = withVer(rawRoot);
        var animGif = (folioKey && !isLost && ANIM_GIF_FOLIOS[folioKey]) ? (d.anim_gif || ("assets/plants_anim/" + folioKey + ".gif")) : "";
        return {
            folioKey: folioKey,
            cleanFolio: clean,
            folioImage: folioImg,
            folioSvg: folioSvg,
            plantImage: plantImg,
            rootImage: rootImg,
            animGif: animGif,
            isLost: isLost
        };
    }

    function inlineMd(raw) {
        var t = esc(raw);
        while (t.indexOf("[") !== -1 && t.indexOf("](") !== -1) {
            var lb = t.indexOf("[");
            var mid = t.indexOf("](", lb);
            if (mid === -1) break;
            var rb = t.indexOf(")", mid + 2);
            if (rb === -1) break;
            var label = t.slice(lb + 1, mid);
            var href = t.slice(mid + 2, rb);
            if (href.indexOf("/static/publications/") === 0 && href.endsWith(".html")) {
                var slug = href.split("/").pop().replace(".html", "").replace("-spagyric-dossier", "").replace("-monograph", "");
                href = "dossier.html?slug=" + encodeURIComponent(slug) + "&v=" + ASSET_VER;
            } else if (href.endsWith(".md") && href.indexOf("://") === -1) {
                var mslug = href.split("/").pop().replace(".md", "").replace("-spagyric-dossier", "").replace("-monograph", "");
                href = "dossier.html?slug=" + encodeURIComponent(mslug) + "&v=" + ASSET_VER;
            }
            var safeLink = (href.indexOf("http://") === 0 || href.indexOf("https://") === 0 || href.indexOf("dossier.html") === 0 || href.indexOf("/") === 0)
                ? '<a href="' + esc(href) + '" style="color:var(--azurite); font-weight:600;">' + label + "</a>"
                : label;
            t = t.slice(0, lb) + safeLink + t.slice(rb + 1);
        }
        while (t.indexOf("**") !== -1) {
            var a = t.indexOf("**");
            var b = t.indexOf("**", a + 2);
            if (b === -1) break;
            t = t.slice(0, a) + "<strong>" + t.slice(a + 2, b) + "</strong>" + t.slice(b + 2);
        }
        while (t.indexOf("`") !== -1) {
            var ca = t.indexOf("`");
            var cb = t.indexOf("`", ca + 1);
            if (cb === -1) break;
            t = t.slice(0, ca) + '<code style="background:var(--vellum-inset); color:var(--rubric); padding:0.1rem 0.3rem; border-radius:3px;">' + t.slice(ca + 1, cb) + "</code>" + t.slice(cb + 1);
        }
        while (t.indexOf("*") !== -1) {
            var ia = t.indexOf("*");
            var ib = t.indexOf("*", ia + 1);
            if (ib === -1) break;
            t = t.slice(0, ia) + "<em>" + t.slice(ia + 1, ib) + "</em>" + t.slice(ib + 1);
        }
        return t;
    }

    function renderPaywallCardHtml() {
        return [
            '<aside style="margin:1.65rem 0; padding:1.35rem 1.45rem; background:linear-gradient(135deg, #F5ECDC 0%, #EADDC5 100%); border:1px solid var(--ochre); border-left:4px solid var(--rubric); border-radius:5px; box-shadow:0 4px 14px rgba(30,25,20,0.08);">',
            '  <div style="font-family:JetBrains Mono,monospace; font-size:0.72rem; letter-spacing:0.08em; text-transform:uppercase; color:var(--rubric); font-weight:700; margin-bottom:0.3rem;">Subscriber Monograph &middot; Sections 5&ndash;8</div>',
            '  <h3 style="font-family:Cinzel,serif; color:var(--rubric); margin:0 0 0.45rem; font-size:1.12rem;">Molecular Alchemy, Receptor Kinetics &amp; Spagyric Lab Protocols</h3>',
            '  <p style="margin:0 0 0.95rem; font-size:0.95rem; color:var(--ink); line-height:1.55;">The deep cellular biochemistry, receptor binding affinity assays, body-weight geometric posology, and step-by-step spagyric Tri Prima extraction protocols for this botanical are reserved for paid subscribers on Substack and Patreon.</p>',
            '  <div style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:center;">',
            '    <a href="https://tammylcasey.substack.com" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:0.35rem; background:var(--rubric); color:#FFFDF9; border:1px solid #6E1C15; border-radius:4px; padding:0.5rem 0.95rem; font-family:Cinzel,serif; font-size:0.82rem; font-weight:700; text-decoration:none;">Read Full Monograph on Substack &#8599;</a>',
            '    <a href="https://www.patreon.com/c/rightinghistory" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:0.35rem; background:var(--azurite); color:#FFFDF9; border:1px solid #1B3755; border-radius:4px; padding:0.5rem 0.95rem; font-family:Cinzel,serif; font-size:0.82rem; font-weight:700; text-decoration:none;">Unlock Patron Dispatches on Patreon &#8599;</a>',
            '  </div>',
            '</aside>'
        ].join("\n");
    }

    function enforceClientPaywallGate(md) {
        var rawLines = String(md || "").split(/\r?\n/);
        var outLines = [];
        var inPaid = false;
        var cardInserted = false;
        for (var i = 0; i < rawLines.length; i++) {
            var line = rawLines[i];
            var s = line.trim();
            var upper = s.toUpperCase();
            if (s.indexOf("<!-- GOAL:") === 0 && s.endsWith("-->")) continue;
            if (s === "> **Substack Standfirst:**" || s === ">**Substack Standfirst:**" || s === ">" || (s.charAt(0) === ">" && s.replace(/[>\s]/g, "") === "")) continue;
            if (s.indexOf("> **Substack Standfirst:**") === 0) {
                line = "> " + s.slice(26).trim();
                s = line.trim();
            }
            if (s === "<!-- MV_SUBSCRIBER_PAYWALL_CARD -->") {
                if (!cardInserted) {
                    outLines.push(line);
                    cardInserted = true;
                }
                continue;
            }
            var isStart = (
                upper.indexOf("PREMIUM MOLECULAR ALCHEMY") !== -1 ||
                upper.indexOf("SUBSTACK PAYWALL") !== -1 ||
                s.indexOf("## 5.") === 0 ||
                s.indexOf("## 5 ") === 0
            );
            var isPost = (
                s.indexOf("### \u26a0\ufe0f STRICT MEDICAL") === 0 ||
                s.indexOf("### STRICT MEDICAL") === 0 ||
                s.indexOf("## 9.") === 0 ||
                s.indexOf("## 9 ") === 0 ||
                s.indexOf("**Medical Disclaimer:**") === 0 ||
                upper.indexOf("THE RABBIT HOLE") !== -1 ||
                s.indexOf("## 10.") === 0 ||
                s.indexOf("## 10 ") === 0 ||
                s.indexOf("**Substack Tags:**") === 0
            );
            if (!inPaid && isStart) {
                while (outLines.length) {
                    var prev = outLines[outLines.length - 1].trim();
                    if (prev === "" || prev === ">" || prev === "---") {
                        outLines.pop();
                    } else {
                        break;
                    }
                }
                if (!cardInserted) {
                    outLines.push("<!-- MV_SUBSCRIBER_PAYWALL_CARD -->");
                    cardInserted = true;
                }
                inPaid = true;
                continue;
            }
            if (inPaid) {
                if (isPost) {
                    inPaid = false;
                } else {
                    continue;
                }
            }
            outLines.push(line);
        }
        return outLines.join("\n");
    }

    function renderMarkdownSafe(md) {
        var gatedMd = enforceClientPaywallGate(md);
        var lines = gatedMd.split(/\r?\n/);
        var out = [];
        var inCode = false;
        var inList = false;
        var inQuote = false;
        for (var i = 0; i < lines.length; i++) {
            var raw = lines[i];
            var s = raw.trim();
            if (s === "<!-- MV_SUBSCRIBER_PAYWALL_CARD -->") {
                if (inList) { out.push("</ul>"); inList = false; }
                if (inQuote) { out.push("</blockquote>"); inQuote = false; }
                out.push(renderPaywallCardHtml());
                continue;
            }
            if (s.indexOf("<!--") === 0 && s.endsWith("-->")) continue;
            if (s.indexOf("```") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                if (inQuote) { out.push("</blockquote>"); inQuote = false; }
                out.push(inCode ? "</pre>" : '<pre style="background:var(--vellum-inset); border:1px solid var(--vellum-border-strong); border-radius:4px; padding:1rem; overflow-x:auto; color:var(--ink); font-size:0.86rem;">');
                inCode = !inCode;
                continue;
            }
            if (inCode) { out.push(esc(raw)); continue; }
            if (!s) {
                if (inList) { out.push("</ul>"); inList = false; }
                if (inQuote) { out.push("</blockquote>"); inQuote = false; }
                continue;
            }
            if (s.indexOf("---") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                if (inQuote) { out.push("</blockquote>"); inQuote = false; }
                out.push('<hr style="border:none; border-top:1px solid var(--vellum-border); margin:1.4rem 0;">');
                continue;
            }
            if (s === ">") {
                if (inList) { out.push("</ul>"); inList = false; }
                continue;
            }
            if (s.indexOf("> ") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                if (!inQuote) { out.push('<blockquote style="border-left:3px solid var(--ochre); background:var(--vellum-inset); padding:0.85rem 1.15rem; margin:1rem 0; color:var(--ink);">'); inQuote = true; }
                var inner = s.slice(2).trim();
                if (inner) {
                    out.push(inner.indexOf("### ") === 0 ? '<h3 style="color:var(--rubric); margin:0 0 0.4rem 0;">' + inlineMd(inner.slice(4)) + "</h3>" : "<p>" + inlineMd(inner) + "</p>");
                }
                continue;
            }
            if (inQuote) { out.push("</blockquote>"); inQuote = false; }
            if (s.indexOf("### ") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                out.push('<h3 style="font-family:Cinzel,serif; color:var(--azurite); margin:1.3rem 0 0.5rem;">' + inlineMd(s.slice(4)) + "</h3>");
            } else if (s.indexOf("## ") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                out.push('<h2 style="font-family:Cinzel,serif; color:var(--rubric); border-bottom:1px solid var(--vellum-border); padding-bottom:0.3rem; margin:1.7rem 0 0.7rem;">' + inlineMd(s.slice(3)) + "</h2>");
            } else if (s.indexOf("# ") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                out.push('<h1 style="display:block; font-family:Cinzel,serif; color:var(--rubric); margin:0 0 0.8rem;">' + inlineMd(s.slice(2)) + "</h1>");
            } else if (s.indexOf("* ") === 0 || s.indexOf("- ") === 0) {
                if (!inList) { out.push('<ul style="padding-left:1.35rem; margin:0.4rem 0 0.9rem;">'); inList = true; }
                out.push('<li style="margin-bottom:0.35rem;">' + inlineMd(s.slice(2).trim()) + "</li>");
            } else {
                if (inList) { out.push("</ul>"); inList = false; }
                out.push('<p style="margin:0.55rem 0;">' + inlineMd(s) + "</p>");
            }
        }
        if (inList) out.push("</ul>");
        if (inQuote) out.push("</blockquote>");
        if (inCode) out.push("</pre>");
        return out.join("\n");
    }

    var indexCache = [];
    var indexSource = "";

    function renderDirectory() {
        var scope = document.getElementById("voyDossierScope").value;
        var safety = document.getElementById("voyDossierSafety").value;
        var q = document.getElementById("voyDossierSearch").value.trim().toLowerCase();
        var root = document.getElementById("voyDossierContent");

        var items = indexCache.filter(function (d) {
            if (scope === "voynich" && !d.voynich_folios) return false;
            if (scope === "ozarks" && String(d.grows_in_arkansas || "").toLowerCase() !== "true") return false;
            if (safety && d.safety_tier !== safety) return false;
            if (q) {
                var hay = [d.common_name, d.scientific_name, d.family, d.voynich_folios, d.active_compounds].join(" ").toLowerCase();
                if (hay.indexOf(q) === -1) return false;
            }
            return true;
        });

        items.sort(function (a, b) {
            var aHas = (a.plant_image || a.folio_svg || a.voynich_folios) ? 1 : 0;
            var bHas = (b.plant_image || b.folio_svg || b.voynich_folios) ? 1 : 0;
            if (bHas !== aHas) return bHas - aHas;
            return String(a.common_name || "").localeCompare(String(b.common_name || ""));
        });

        document.getElementById("voyDossierSourceBadge").textContent = indexSource + " · " + items.length + " / " + indexCache.length + " Dossiers";
        root.innerHTML = '<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(320px, 1fr)); gap:1rem;">' + items.map(function (d) {
            var m = resolveHerbMedia(d);
            var visualHtml = "";
            if (m.folioImage || m.plantImage) {
                var leftTile = m.folioImage
                    ? '<img src="' + esc(m.folioImage) + '" alt="MS 408 Folio ' + esc(m.folioKey) + '" loading="lazy" style="width:100%; height:148px; object-fit:contain; background:#1E1914;"' +
                      (m.folioSvg ? ' onerror="this.onerror=null; this.src=\'' + esc(m.folioSvg) + '\';"' : "") + ">"
                    : '<div style="display:flex; align-items:center; justify-content:center; height:148px; padding:0.5rem; text-align:center; font-size:0.74rem; color:#F3ECE0; background:#1E1914;">Lost Folio (pre-1912)</div>';
                var rightTile = m.plantImage
                    ? '<img src="' + esc(m.plantImage) + '" alt="' + esc(d.common_name) + ' botanical plate" loading="lazy" style="width:100%; height:148px; object-fit:contain; background:#1E1914;" onerror="this.onerror=null; if(this.parentNode){this.style.display=\'none\';}">'
                    : "";
                visualHtml = '<div style="display:grid; grid-template-columns:' + (rightTile ? "1fr 1fr" : "1fr") + '; gap:1px; background:var(--vellum-border); border:1px solid var(--vellum-border-strong); border-radius:4px; overflow:hidden; margin-bottom:0.8rem;">' +
                    leftTile + rightTile + "</div>";
            }
            var gHtml = (d.safety_tier === "STANDARD_MEDICINAL" && window.MV_CART && window.MV_CART.renderGermplasmPanel)
                ? window.MV_CART.renderGermplasmPanel({ folioKey: m.folioKey, slug: d.slug, scientificName: d.scientific_name, safetyTier: d.safety_tier, compact: true })
                : "";
            return '<div style="background:var(--vellum-plate,#FAF6EE); color:var(--ink,#1E1914); border:1px solid var(--vellum-border-strong,#A69170); border-top:3px solid var(--rubric,#8B261D); border-radius:4px; padding:1rem; display:flex; flex-direction:column;">' +
                visualHtml +
                '<div style="font-family:Cinzel,serif; color:var(--rubric,#8B261D); font-size:1.05rem; font-weight:700;">' + esc(d.common_name) + "</div>" +
                '<div style="color:var(--azurite,#24476B); font-style:italic; font-weight:600; font-size:0.88rem; margin-bottom:0.45rem;">' + esc(d.scientific_name) + (d.family ? " &middot; " + esc(d.family) : "") + "</div>" +
                '<div style="font-size:0.8rem; color:var(--ink-muted,#584C3E); margin-bottom:0.75rem; flex:1;">' +
                    (d.voynich_folios ? "Folios: <strong>" + esc(d.voynich_folios) + "</strong> &middot; " : "") +
                    "Tier: <strong>" + esc(d.safety_tier) + "</strong>" +
                "</div>" +
                gHtml +
                '<a href="dossier.html?slug=' + encodeURIComponent(d.slug) + '&v=' + ASSET_VER + '" class="btn-action btn-highlight" style="display:inline-flex; justify-content:center; padding:0.45rem 0.9rem; font-size:0.82rem; text-decoration:none; background:var(--rubric,#8B261D); color:#FFFDF9; border:1px solid #6E1C15; border-radius:4px; font-weight:700;">Open Full Dossier &rarr;</a>' +
            "</div>";
        }).join("") + "</div>";
    }

    async function initDossier() {
        var params = new URLSearchParams(window.location.search);
        var slug = params.get("slug");
        var controls = document.getElementById("voyDossierToolbar");
        var root = document.getElementById("voyDossierContent");

        if (slug) {
            if (controls) controls.style.display = "none";
            try {
                var res = await fetchHybrid("/botanical/api/dossier/" + encodeURIComponent(slug), "data/dossiers/" + encodeURIComponent(slug) + ".json");
                var herb = res.data || {};
                var m = resolveHerbMedia(herb);
                document.getElementById("voyDossierSourceBadge").textContent = res.source;
                var galleryHtml = "";
                if (m.folioImage || m.plantImage || m.rootImage || m.animGif) {
                    var plates = [];
                    if (m.folioImage) {
                        plates.push(
                            '<div style="background:var(--vellum-inset); border:1px solid var(--vellum-border); border-radius:4px; padding:0.6rem;">' +
                            '<div style="font-size:0.74rem; font-weight:700; color:var(--rubric); text-transform:uppercase; margin-bottom:0.35rem;">Beinecke MS 408 (' + esc(m.folioKey) + ")</div>" +
                            '<img src="' + esc(m.folioImage) + '" alt="MS 408 Folio ' + esc(m.folioKey) + '" style="width:100%; height:220px; object-fit:contain; background:#1E1914; border-radius:3px;"' +
                            (m.folioSvg ? ' onerror="this.onerror=null; this.src=\'' + esc(m.folioSvg) + '\';"' : "") + "></div>"
                        );
                    }
                    if (m.plantImage) {
                        plates.push(
                            '<div style="background:var(--vellum-inset); border:1px solid var(--vellum-border); border-radius:4px; padding:0.6rem;">' +
                            '<div style="font-size:0.74rem; font-weight:700; color:var(--azurite); text-transform:uppercase; margin-bottom:0.35rem;">Reference Botanical Plate</div>' +
                            '<img src="' + esc(m.plantImage) + '" alt="' + esc(herb.common_name) + '" style="width:100%; height:220px; object-fit:contain; background:#1E1914; border-radius:3px;" onerror="this.onerror=null; var p=this.parentNode; if(p){p.style.display=\'none\';}"></div>'
                        );
                    }
                    if (m.rootImage) {
                        plates.push(
                            '<div style="background:var(--vellum-inset); border:1px solid var(--vellum-border); border-radius:4px; padding:0.6rem;">' +
                            '<div style="font-size:0.74rem; font-weight:700; color:var(--verdigris); text-transform:uppercase; margin-bottom:0.35rem;">Root &amp; Specimen Morphology</div>' +
                            '<img src="' + esc(m.rootImage) + '" alt="' + esc(herb.common_name) + ' Root" style="width:100%; height:220px; object-fit:contain; background:#1E1914; border-radius:3px;" onerror="this.onerror=null; var p=this.parentNode; if(p){p.style.display=\'none\';}"></div>'
                        );
                    }
                    if (m.animGif) {
                        plates.push(
                            '<div style="background:var(--vellum-inset); border:1px solid var(--vellum-border); border-radius:4px; padding:0.6rem;">' +
                            '<div style="font-size:0.74rem; font-weight:700; color:var(--ochre); text-transform:uppercase; margin-bottom:0.35rem;">Living Animated Cel</div>' +
                            '<img src="' + esc(m.animGif) + '" alt="' + esc(herb.common_name) + ' Animated Cel" style="width:100%; height:220px; object-fit:contain; background:#1E1914; border-radius:3px;" onerror="this.onerror=null; var p=this.parentNode; if(p){p.style.display=\'none\';}"></div>'
                        );
                    }
                    if (plates.length) {
                        galleryHtml = '<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:0.85rem; margin-bottom:1.35rem;">' + plates.join("") + "</div>";
                    }
                }
                var cornerMedallionHtml = m.animGif
                    ? '<img src="' + esc(m.animGif) + '" alt="' + esc(herb.common_name) + ' Living Cel" style="position:absolute; top:1rem; right:1.25rem; width:96px; height:96px; object-fit:contain; pointer-events:none; filter:drop-shadow(0 3px 6px rgba(30,25,20,0.28));" onerror="this.onerror=null; this.style.display=\'none\';">'
                    : "";
                var orderBtnHtml = m.folioKey
                    ? ' <button type="button" id="mvDossierOrderBtn" data-folio-key="' + esc(m.folioKey) + '" style="margin-left:0.75rem; background:#8B261D; color:#FFFDF9; border:1px solid #6E1C15; border-radius:3px; padding:0.25rem 0.65rem; font-size:0.78rem; font-weight:700; cursor:pointer;">Order Print / 2D Cel</button>'
                    : "";
                var detailGermplasmHtml = (herb.safety_tier === "STANDARD_MEDICINAL" && window.MV_CART && window.MV_CART.renderGermplasmPanel)
                    ? window.MV_CART.renderGermplasmPanel({ folioKey: m.folioKey, slug: slug, scientificName: herb.scientific_name, safetyTier: herb.safety_tier, compact: false })
                    : "";
                root.innerHTML =
                    '<div style="margin-bottom:1rem; font-size:0.9rem; display:flex; flex-wrap:wrap; align-items:center; gap:0.45rem;"><a href="dossier.html?v=' + ASSET_VER + '" style="color:var(--rubric); text-decoration:none; font-weight:700;">&larr; All Spagyric Dossiers</a> &middot; <a href="recipes.html?v=' + ASSET_VER + '" style="color:var(--azurite); text-decoration:none; font-weight:600;">223 Recipes &amp; Efficacy</a>' + orderBtnHtml + "</div>" +
                    detailGermplasmHtml +
                    '<div style="position:relative; background:var(--vellum-plate); border:1px solid var(--vellum-border-strong); border-radius:4px; padding:2rem; line-height:1.7; color:var(--ink);">' +
                    cornerMedallionHtml +
                    galleryHtml +
                    renderMarkdownSafe(herb.full_dossier_md || ("No markdown body stored for " + slug)) +
                    "</div>";
                var ordBtn = document.getElementById("mvDossierOrderBtn");
                if (ordBtn) {
                    ordBtn.addEventListener("click", function () {
                        var fk = this.getAttribute("data-folio-key") || "";
                        if (window.MV_CART && window.MV_CART.quickPick) {
                            window.MV_CART.quickPick(fk);
                        } else {
                            window.location.href = "bestiary.html?q=" + encodeURIComponent(fk) + "&v=" + ASSET_VER;
                        }
                    });
                }
            } catch (err) {
                root.innerHTML = '<div style="padding:2rem; color:var(--rubric); font-weight:700;">Dossier not found for slug: ' + esc(slug) + "</div>";
            }
            window.addEventListener("mvCartUpdated", function () {
                initDossier();
            }, { once: true });
            return;
        }

        try {
            if (controls && !document.getElementById("voyCuratedKitsBar")) {
                var kits = (window.VOYNICH_GERMPLASM_DATA && window.VOYNICH_GERMPLASM_DATA.curated_kits) || [];
                if (kits.length) {
                    var bar = document.createElement("div");
                    bar.id = "voyCuratedKitsBar";
                    bar.style.cssText = "display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center; background:var(--vellum-inset); border:1px solid var(--vellum-border-strong); border-left:3px solid var(--verdigris); border-radius:4px; padding:0.55rem 0.85rem; margin-bottom:1.1rem;";
                    bar.innerHTML = '<span style="font-family:JetBrains Mono,monospace; font-size:0.72rem; font-weight:700; color:var(--verdigris); text-transform:uppercase;">Partner Herb &amp; Seed Kits (External Affiliate Checkout):</span>' +
                        kits.map(function (kt) {
                            return '<button type="button" data-mv-add-kit="' + esc(kt.key) + '" class="btn-action" style="padding:0.28rem 0.65rem; font-size:0.76rem; border-color:var(--verdigris); color:var(--verdigris); font-weight:700;" title="' + esc(kt.subtitle || "") + '">+ ' + esc(kt.title) + "</button>";
                        }).join("");
                    controls.parentNode.insertBefore(bar, controls.nextSibling);
                }
            }
            var listRes = await fetchHybrid("/botanical/api/dossiers?limit=500", "data/voynich_dossiers_index.json");
            indexSource = listRes.source;
            indexCache = (listRes.data && listRes.data.dossiers) || [];
            document.getElementById("voyDossierScope").addEventListener("change", renderDirectory);
            document.getElementById("voyDossierSafety").addEventListener("change", renderDirectory);
            document.getElementById("voyDossierSearch").addEventListener("input", renderDirectory);
            window.addEventListener("mvCartUpdated", renderDirectory);
            renderDirectory();
        } catch (err) {
            root.innerHTML = '<div style="padding:2rem; color:var(--rubric); font-weight:700;">Failed to load dossier catalog.</div>';
        }
    }

    document.addEventListener("DOMContentLoaded", initDossier);
})();
