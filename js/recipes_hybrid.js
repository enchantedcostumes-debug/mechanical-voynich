/* THE MECHANICAL VOYNICH · HYBRID 223-RECIPE EFFICACY CONTROLLER */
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
                    var liveData = await res.json();
                    return { source: "Live PostgreSQL API (" + API_BASE + ")", data: liveData };
                }
            } catch (e) {
                clearTimeout(timer);
            }
        }
        var snapRes = await fetch(staticPath);
        if (!snapRes.ok) throw new Error("Failed to load " + staticPath);
        return { source: "PostgreSQL Static Snapshot", data: await snapRes.json() };
    }

    function badgeStyle(verdict) {
        var map = {
            "MECHANISTICALLY_PLAUSIBLE": "border-color:#34d399; color:#34d399; background:rgba(16,42,29,0.75);",
            "PARTIAL_OR_SYMPTOMATIC": "border-color:#38bdf8; color:#38bdf8; background:rgba(15,35,60,0.75);",
            "HARMFUL_OR_LETHAL": "border-color:#f87171; color:#fecaca; background:rgba(68,18,22,0.8);",
            "UNSUPPORTED_OR_FOLKLORE": "border-color:#94a3b8; color:#cbd5e1; background:rgba(39,39,42,0.75);"
        };
        return map[verdict] || map.UNSUPPORTED_OR_FOLKLORE;
    }

    var allRecipesCache = [];
    var dataSourceLabel = "";

    function renderFiltered() {
        var verdict = document.getElementById("voyRecipeVerdict").value;
        var sign = document.getElementById("voyRecipeSign").value.toLowerCase();
        var q = document.getElementById("voyRecipeSearch").value.trim().toLowerCase();
        var grid = document.getElementById("voyRecipesGrid");

        var filtered = allRecipesCache.filter(function (r) {
            if (verdict && r.efficacy_verdict !== verdict) return false;
            if (sign && String(r.zodiac_sign || "").toLowerCase().indexOf(sign) === -1) return false;
            if (q) {
                var hay = [r.recipe_id, r.folio, r.inferred_indication, r.zodiac_sign].concat(
                    (r.botanical_candidates || []).map(function (h) { return h.common_name + " " + h.scientific_name; })
                ).join(" ").toLowerCase();
                if (hay.indexOf(q) === -1) return false;
            }
            return true;
        });

        document.getElementById("voyRecipeSourceBadge").textContent = dataSourceLabel + " · Showing " + filtered.length + " / " + allRecipesCache.length;

        if (!filtered.length) {
            grid.innerHTML = '<div style="padding:2rem; color:#94a3b8;">No recipes match the selected filters.</div>';
            return;
        }

        grid.innerHTML = filtered.map(function (r) {
            var herbsHtml = (r.botanical_candidates || []).map(function (h) {
                var link = h.slug
                    ? '<a href="dossier.html?slug=' + encodeURIComponent(h.slug) + '" style="color:#38bdf8; text-decoration:none; font-weight:600;">' + esc(h.common_name) + " (<em>" + esc(h.scientific_name) + "</em>)</a>"
                    : esc(h.common_name);
                var toks = (h.shared_rare_tokens || []).join(", ");
                return '<li style="padding:0.35rem 0; border-bottom:1px solid rgba(255,255,255,0.06); font-size:0.86rem;">' +
                    '<strong style="color:#d4af37;">' + esc(h.folio) + ":</strong> " + link +
                    ' <span style="color:#94a3b8; font-size:0.78rem;">[' + esc(toks) + " | IDF " + esc(h.tfidf_score) + "]</span></li>";
            }).join("");

            return '<div style="background:rgba(15,20,30,0.92); border:1px solid rgba(212,175,55,0.28); border-radius:10px; padding:1.25rem;">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.65rem;">' +
                    '<span style="font-family:Cinzel,serif; font-weight:700; color:#fef08a; font-size:1.05rem;">' + esc(r.recipe_id) + " &middot; f" + esc(r.folio) + " (L." + esc(r.line_range) + ")</span>" +
                    '<span class="badge" style="' + badgeStyle(r.efficacy_verdict) + '">' + esc(r.efficacy_verdict) + "</span>" +
                "</div>" +
                '<div style="font-size:0.83rem; color:#94a3b8; margin-bottom:0.7rem;">' +
                    '<strong>Incipit:</strong> <code>' + esc(r.opening_incipit) + "</code> &middot; " +
                    "<strong>Posology:</strong> " + esc(r.posology_frequency) + "<br>" +
                    "<strong>Zodiac / Melothesia:</strong> " + esc(r.zodiac_sign) + " (" + esc(r.melothesia_organ) + ")" +
                "</div>" +
                '<ul style="list-style:none; padding:0; margin:0 0 0.8rem 0;">' + herbsHtml + "</ul>" +
                '<div style="background:rgba(0,0,0,0.35); border-left:3px solid #d4af37; padding:0.7rem 0.9rem; border-radius:4px; font-size:0.84rem; color:#e2e8f0; line-height:1.5;">' +
                    "<strong>Indication:</strong> " + esc(r.inferred_indication) + "<br>" +
                    "<strong>Clinical Audit:</strong> " + esc(r.efficacy_rationale) +
                "</div></div>";
        }).join("");
    }

    async function initRecipes() {
        try {
            var result = await fetchHybrid("/voynich/api/recipes?limit=250", "data/voynich_recipes.json");
            dataSourceLabel = result.source;
            var payload = result.data || {};
            allRecipesCache = payload.recipes || [];
            var vc = payload.verdict_counts || {};
            document.getElementById("voyStatTotal").textContent = payload.total != null ? payload.total : allRecipesCache.length;
            document.getElementById("voyStatPlausible").textContent = vc.MECHANISTICALLY_PLAUSIBLE || 0;
            document.getElementById("voyStatPartial").textContent = vc.PARTIAL_OR_SYMPTOMATIC || 0;
            document.getElementById("voyStatHarmful").textContent = vc.HARMFUL_OR_LETHAL || 0;
            renderFiltered();
        } catch (err) {
            document.getElementById("voyRecipesGrid").innerHTML = '<div style="padding:2rem; color:#fca5a5;">Unable to load recipe telemetry.</div>';
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        document.getElementById("voyRecipeVerdict").addEventListener("change", renderFiltered);
        document.getElementById("voyRecipeSign").addEventListener("change", renderFiltered);
        document.getElementById("voyRecipeSearch").addEventListener("input", renderFiltered);
        initRecipes();
    });
})();
