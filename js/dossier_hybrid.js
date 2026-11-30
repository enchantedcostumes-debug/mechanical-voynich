/* THE MECHANICAL VOYNICH · HYBRID SPAGYRIC DOSSIER CONTROLLER */
(function () {
    "use strict";
    var API_BASE = "https://ozark-oracle.com";

    function esc(s) {
        var d = document.createElement("div");
        d.textContent = s == null ? "" : String(s);
        return d.innerHTML;
    }

    async function fetchHybrid(livePath, staticPath) {
        if (API_BASE) {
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
        var snapRes = await fetch(staticPath);
        if (!snapRes.ok) throw new Error("Failed to load " + staticPath);
        return { source: "PostgreSQL Static Snapshot", data: await snapRes.json() };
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
                href = "dossier.html?slug=" + encodeURIComponent(slug);
            } else if (href.endsWith(".md") && href.indexOf("://") === -1) {
                var mslug = href.split("/").pop().replace(".md", "").replace("-spagyric-dossier", "").replace("-monograph", "");
                href = "dossier.html?slug=" + encodeURIComponent(mslug);
            }
            var safeLink = (href.indexOf("http://") === 0 || href.indexOf("https://") === 0 || href.indexOf("dossier.html") === 0 || href.indexOf("/") === 0)
                ? '<a href="' + esc(href) + '" style="color:#38bdf8;">' + label + "</a>"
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
            t = t.slice(0, ca) + '<code style="background:rgba(255,255,255,0.08); padding:0.1rem 0.3rem; border-radius:3px;">' + t.slice(ca + 1, cb) + "</code>" + t.slice(cb + 1);
        }
        while (t.indexOf("*") !== -1) {
            var ia = t.indexOf("*");
            var ib = t.indexOf("*", ia + 1);
            if (ib === -1) break;
            t = t.slice(0, ia) + "<em>" + t.slice(ia + 1, ib) + "</em>" + t.slice(ib + 1);
        }
        return t;
    }

    function renderMarkdownSafe(md) {
        var lines = String(md || "").split(/\r?\n/);
        var out = [];
        var inCode = false;
        var inList = false;
        var inQuote = false;
        for (var i = 0; i < lines.length; i++) {
            var raw = lines[i];
            var s = raw.trim();
            if (s.indexOf("<!--") === 0 && s.endsWith("-->")) continue;
            if (s.indexOf("```") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                if (inQuote) { out.push("</blockquote>"); inQuote = false; }
                out.push(inCode ? "</pre>" : '<pre style="background:#05070b; border:1px solid #232a36; border-radius:6px; padding:1rem; overflow-x:auto; color:#93c5fd; font-size:0.84rem;">');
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
                out.push('<hr style="border:none; border-top:1px solid rgba(255,255,255,0.1); margin:1.4rem 0;">');
                continue;
            }
            if (s.indexOf("> ") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                if (!inQuote) { out.push('<blockquote style="border-left:3px solid #d4af37; background:rgba(212,175,55,0.08); padding:0.85rem 1.15rem; margin:1rem 0;">'); inQuote = true; }
                var inner = s.slice(2).trim();
                out.push(inner.indexOf("### ") === 0 ? '<h3 style="color:#fef08a; margin:0 0 0.4rem 0;">' + inlineMd(inner.slice(4)) + "</h3>" : "<p>" + inlineMd(inner) + "</p>");
                continue;
            }
            if (inQuote) { out.push("</blockquote>"); inQuote = false; }
            if (s.indexOf("### ") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                out.push('<h3 style="font-family:Cinzel,serif; color:#fef08a; margin:1.3rem 0 0.5rem;">' + inlineMd(s.slice(4)) + "</h3>");
            } else if (s.indexOf("## ") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                out.push('<h2 style="font-family:Cinzel,serif; color:#d4af37; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:0.3rem; margin:1.7rem 0 0.7rem;">' + inlineMd(s.slice(3)) + "</h2>");
            } else if (s.indexOf("# ") === 0) {
                if (inList) { out.push("</ul>"); inList = false; }
                out.push('<h1 style="font-family:Cinzel,serif; color:#fef08a; margin:0 0 0.8rem;">' + inlineMd(s.slice(2)) + "</h1>");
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

        document.getElementById("voyDossierSourceBadge").textContent = indexSource + " · " + items.length + " / " + indexCache.length + " Dossiers";
        root.innerHTML = '<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(320px, 1fr)); gap:1rem;">' + items.map(function (d) {
            return '<div style="background:rgba(15,20,30,0.92); border:1px solid rgba(212,175,55,0.25); border-radius:10px; padding:1.15rem;">' +
                '<div style="font-family:Cinzel,serif; color:#fef08a; font-size:1.05rem; font-weight:700;">' + esc(d.common_name) + "</div>" +
                '<div style="color:#38bdf8; font-style:italic; font-size:0.88rem; margin-bottom:0.5rem;">' + esc(d.scientific_name) + " &middot; " + esc(d.family) + "</div>" +
                '<div style="font-size:0.78rem; color:#94a3b8; margin-bottom:0.65rem;">' +
                    (d.voynich_folios ? "Folios: <strong>" + esc(d.voynich_folios) + "</strong> &middot; " : "") +
                    "Tier: <strong>" + esc(d.safety_tier) + "</strong>" +
                "</div>" +
                '<a href="dossier.html?slug=' + encodeURIComponent(d.slug) + '" class="btn-action btn-highlight" style="display:inline-block; padding:0.45rem 0.9rem; font-size:0.82rem; text-decoration:none;">Open Full Dossier &rarr;</a>' +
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
                document.getElementById("voyDossierSourceBadge").textContent = res.source;
                root.innerHTML =
                    '<div style="margin-bottom:1rem;"><a href="dossier.html" style="color:#d4af37; text-decoration:none;">&larr; All Spagyric Dossiers</a> &middot; <a href="recipes.html" style="color:#38bdf8; text-decoration:none;">223 Recipes &amp; Efficacy</a></div>' +
                    '<div style="background:rgba(15,20,30,0.92); border:1px solid rgba(212,175,55,0.3); border-radius:12px; padding:2rem; line-height:1.7; color:#e2e8f0;">' +
                    renderMarkdownSafe(herb.full_dossier_md || ("No markdown body stored for " + slug)) +
                    "</div>";
            } catch (err) {
                root.innerHTML = '<div style="padding:2rem; color:#fca5a5;">Dossier not found for slug: ' + esc(slug) + "</div>";
            }
            return;
        }

        try {
            var listRes = await fetchHybrid("/botanical/api/dossiers?limit=500", "data/voynich_dossiers_index.json");
            indexSource = listRes.source;
            indexCache = (listRes.data && listRes.data.dossiers) || [];
            document.getElementById("voyDossierScope").addEventListener("change", renderDirectory);
            document.getElementById("voyDossierSafety").addEventListener("change", renderDirectory);
            document.getElementById("voyDossierSearch").addEventListener("input", renderDirectory);
            renderDirectory();
        } catch (err) {
            root.innerHTML = '<div style="padding:2rem; color:#fca5a5;">Failed to load dossier catalog.</div>';
        }
    }

    document.addEventListener("DOMContentLoaded", initDossier);
})();
