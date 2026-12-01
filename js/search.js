/* THE MECHANICAL VOYNICH - SECTION XIV: KWIC CONCORDANCE & SCHOLARLY BIBLIOGRAPHY */
(function () {
    "use strict";

    var CURRIER_B_HERBAL_PHARMA = {
        "26r": true, "26v": true,
        "31r": true, "31v": true,
        "33r": true, "33v": true,
        "34r": true, "34v": true,
        "39r": true, "39v": true,
        "40r": true, "40v": true,
        "41r": true, "41v": true,
        "43r": true, "43v": true,
        "46r": true, "46v": true,
        "48r": true, "48v": true,
        "50r": true, "50v": true,
        "55r": true, "55v": true,
        "57r": true,
        "65v": true, "66r": true, "66v": true,
        "94r": true, "94v": true,
        "95r1": true, "95r2": true, "95v1": true, "95v2": true
    };

    var SECTION_META = {
        "Herbal": { label: "Herbal", cls: "kwic-sec-herbal" },
        "Zodiac_Astronomical": { label: "Zodiac / Astronomical", cls: "kwic-sec-zodiac" },
        "Balneological": { label: "Balneological", cls: "kwic-sec-balneo" },
        "Rosettes_Cosmological": { label: "Cosmological", cls: "kwic-sec-cosmo" },
        "Pharmaceutical": { label: "Pharmaceutical", cls: "kwic-sec-pharma" },
        "Recipe_Stars": { label: "Stars / Recipes", cls: "kwic-sec-recipes" },
        "Unknown": { label: "Other", cls: "" }
    };

    var BIBLIOGRAPHY = [
        {
            id: "yale_beinecke_ms408",
            topic: "facsimile",
            topicLabel: "Primary Facsimile & Dating",
            shortTitle: "Yale Beinecke MS 408 Primary Manuscript Catalog",
            url: "https://collections.library.yale.edu/catalog/2002046",
            bibtex: [
                "@misc{yale_beinecke_ms408,",
                "  author       = {{Beinecke Rare Book and Manuscript Library, Yale University}},",
                "  title        = {{General Collection of Rare Books and Manuscripts, MS 408 (Voynich Manuscript)}},",
                "  year         = {1404},",
                "  note         = {Quattrocento vellum codex, ca. 1404--1438, New Haven, CT},",
                "  url          = {https://collections.library.yale.edu/catalog/2002046}",
                "}"
            ].join("\n"),
            chicago: "Beinecke Rare Book and Manuscript Library, Yale University. <em>General Collection of Rare Books and Manuscripts, MS 408 (The Voynich Manuscript)</em>. Ca. 1404–1438. New Haven, CT.",
            mla: "Beinecke Rare Book and Manuscript Library, Yale University. <em>General Collection of Rare Books and Manuscripts, MS 408 (The Voynich Manuscript)</em>. Ca. 1404–1438, New Haven."
        },
        {
            id: "hodgins2011_ams",
            topic: "facsimile",
            topicLabel: "Primary Facsimile & Dating",
            shortTitle: "Hodgins / University of Arizona Radiocarbon AMS (2011)",
            url: "https://beinecke.library.yale.edu/collections/highlights/voynich-manuscript",
            bibtex: [
                "@misc{hodgins2011_ams,",
                "  author       = {Hodgins, Gregory},",
                "  title        = {{Radiocarbon Dating of MS 408 Calfskin Parchment (1404--1438 CE)}},",
                "  howpublished = {University of Arizona Accelerator Mass Spectrometry Laboratory; archived at Beinecke Library},",
                "  year         = {2011},",
                "  month        = feb,",
                "  note         = {Radiocarbon dating of MS 408 parchment to 1404--1438 CE (95\\% confidence)},",
                "  url          = {https://beinecke.library.yale.edu/collections/highlights/voynich-manuscript}",
                "}"
            ].join("\n"),
            chicago: "Hodgins, Gregory. 2011. \"Radiocarbon Dating of MS 408 Calfskin Parchment (1404–1438 CE).\" University of Arizona Accelerator Mass Spectrometry Laboratory; summary in Beinecke Library Collection Highlights.",
            mla: "Hodgins, Gregory. \"Radiocarbon Dating of MS 408 Calfskin Parchment (1404–1438 CE).\" <em>University of Arizona AMS Laboratory / Beinecke Library Highlights</em>, Feb. 2011."
        },
        {
            id: "palmer1985_medical_botany",
            topic: "botany",
            topicLabel: "Medical Botany",
            shortTitle: "Palmer (1985) Medical Botany in Northern Italy",
            url: "https://doi.org/10.1177/014107688507800216",
            bibtex: [
                "@article{palmer1985_medical_botany,",
                "  author       = {Palmer, Richard},",
                "  title        = {{Medical botany in northern Italy in the Renaissance}},",
                "  journal      = {Journal of the Royal Society of Medicine},",
                "  year         = {1985},",
                "  volume       = {78},",
                "  number       = {2},",
                "  pages        = {149--157},",
                "  doi          = {10.1177/014107688507800216},",
                "  url          = {https://doi.org/10.1177/014107688507800216}",
                "}"
            ].join("\n"),
            chicago: "Palmer, Richard. 1985. \"Medical botany in northern Italy in the Renaissance.\" <em>Journal of the Royal Society of Medicine</em> 78, no. 2: 149–157.",
            mla: "Palmer, Richard. \"Medical Botany in Northern Italy in the Renaissance.\" <em>Journal of the Royal Society of Medicine</em>, vol. 78, no. 2, 1985, pp. 149–157."
        },
        {
            id: "reddy_knight2011_voynich",
            topic: "linguistics",
            topicLabel: "Linguistics & Paleography",
            shortTitle: "Reddy & Knight (2011) What We Know About the Voynich Manuscript",
            url: "https://aclanthology.org/W11-1511/",
            bibtex: [
                "@inproceedings{reddy_knight2011_voynich,",
                "  author       = {Reddy, Sravana and Knight, Kevin},",
                "  title        = {{What We Know About the Voynich Manuscript}},",
                "  booktitle    = {Proceedings of the 5th ACL-HLT Workshop on Language Technology for Cultural Heritage, Social Sciences, and Humanities (LaTeCH 2011)},",
                "  year         = {2011},",
                "  pages        = {78--86},",
                "  address      = {Portland, OR},",
                "  publisher    = {Association for Computational Linguistics},",
                "  url          = {https://aclanthology.org/W11-1511/}",
                "}"
            ].join("\n"),
            chicago: "Reddy, Sravana, and Kevin Knight. 2011. \"What We Know About the Voynich Manuscript.\" In <em>Proceedings of the 5th ACL-HLT Workshop on Language Technology for Cultural Heritage, Social Sciences, and Humanities (LaTeCH)</em>, 78–86. Portland, OR: Association for Computational Linguistics.",
            mla: "Reddy, Sravana, and Kevin Knight. \"What We Know About the Voynich Manuscript.\" <em>Proceedings of the 5th ACL-HLT Workshop on Language Technology for Cultural Heritage, Social Sciences, and Humanities</em>, Association for Computational Linguistics, 2011, pp. 78–86."
        },
        {
            id: "montemurro_zanette2013",
            topic: "cipher",
            topicLabel: "Cipher & Statistics",
            shortTitle: "Montemurro & Zanette (2013) Keywords & Co-Occurrence Patterns",
            url: "https://doi.org/10.1371/journal.pone.0066344",
            bibtex: [
                "@article{montemurro_zanette2013,",
                "  author       = {Montemurro, Marcelo A. and Zanette, Dami{\\'a}n H.},",
                "  title        = {{Keywords and Co-Occurrence Patterns in the Voynich Manuscript: An Information-Theoretic Analysis}},",
                "  journal      = {PLOS ONE},",
                "  year         = {2013},",
                "  volume       = {8},",
                "  number       = {6},",
                "  pages        = {e66344},",
                "  doi          = {10.1371/journal.pone.0066344},",
                "  url          = {https://doi.org/10.1371/journal.pone.0066344}",
                "}"
            ].join("\n"),
            chicago: "Montemurro, Marcelo A., and Damián H. Zanette. 2013. \"Keywords and Co-Occurrence Patterns in the Voynich Manuscript: An Information-Theoretic Analysis.\" <em>PLOS ONE</em> 8, no. 6: e66344.",
            mla: "Montemurro, Marcelo A., and Damián H. Zanette. \"Keywords and Co-Occurrence Patterns in the Voynich Manuscript: An Information-Theoretic Analysis.\" <em>PLOS ONE</em>, vol. 8, no. 6, 2013, e66344."
        },
        {
            id: "davis2020_scribes",
            topic: "linguistics",
            topicLabel: "Linguistics & Paleography",
            shortTitle: "Davis (2020) How Many Glyphs and How Many Scribes?",
            url: "https://escholarship.org/uc/item/3007f571",
            bibtex: [
                "@article{davis2020_scribes,",
                "  author       = {Davis, Lisa Fagin},",
                "  title        = {{How Many Glyphs and How Many Scribes? Digital Paleography and the Voynich Manuscript}},",
                "  journal      = {Manuscript Studies: A Journal of the Schoenberg Institute for Manuscript Studies},",
                "  year         = {2020},",
                "  volume       = {5},",
                "  number       = {1},",
                "  pages        = {164--180},",
                "  url          = {https://escholarship.org/uc/item/3007f571}",
                "}"
            ].join("\n"),
            chicago: "Davis, Lisa Fagin. 2020. \"How Many Glyphs and How Many Scribes? Digital Paleography and the Voynich Manuscript.\" <em>Manuscript Studies</em> 5, no. 1: 164–180.",
            mla: "Davis, Lisa Fagin. \"How Many Glyphs and How Many Scribes? Digital Paleography and the Voynich Manuscript.\" <em>Manuscript Studies</em>, vol. 5, no. 1, 2020, pp. 164–180."
        },
        {
            id: "bowern_lindemann2021",
            topic: "linguistics",
            topicLabel: "Linguistics & Paleography",
            shortTitle: "Bowern & Lindemann (2021) Linguistics of the Voynich Manuscript",
            url: "https://doi.org/10.1146/annurev-linguistics-011619-030613",
            bibtex: [
                "@article{bowern_lindemann2021,",
                "  author       = {Bowern, Claire L. and Lindemann, Luke},",
                "  title        = {{The Linguistics of the Voynich Manuscript}},",
                "  journal      = {Annual Review of Linguistics},",
                "  year         = {2021},",
                "  volume       = {7},",
                "  pages        = {285--308},",
                "  doi          = {10.1146/annurev-linguistics-011619-030613},",
                "  url          = {https://doi.org/10.1146/annurev-linguistics-011619-030613}",
                "}"
            ].join("\n"),
            chicago: "Bowern, Claire L., and Luke Lindemann. 2021. \"The Linguistics of the Voynich Manuscript.\" <em>Annual Review of Linguistics</em> 7: 285–308.",
            mla: "Bowern, Claire L., and Luke Lindemann. \"The Linguistics of the Voynich Manuscript.\" <em>Annual Review of Linguistics</em>, vol. 7, 2021, pp. 285–308."
        },
        {
            id: "greshko2025_naibbe",
            topic: "cipher",
            topicLabel: "Cipher & Statistics",
            shortTitle: "Greshko (2025) The Naibbe Cipher",
            url: "https://doi.org/10.1080/01611194.2025.2566408",
            bibtex: [
                "@article{greshko2025_naibbe,",
                "  author       = {Greshko, Michael A.},",
                "  title        = {{The Naibbe cipher: a substitution cipher that encrypts Latin and Italian as Voynich Manuscript-like ciphertext}},",
                "  journal      = {Cryptologia},",
                "  year         = {2025},",
                "  doi          = {10.1080/01611194.2025.2566408},",
                "  url          = {https://doi.org/10.1080/01611194.2025.2566408}",
                "}"
            ].join("\n"),
            chicago: "Greshko, Michael A. 2025. \"The Naibbe cipher: a substitution cipher that encrypts Latin and Italian as Voynich Manuscript-like ciphertext.\" <em>Cryptologia</em>.",
            mla: "Greshko, Michael A. \"The Naibbe Cipher: A Substitution Cipher That Encrypts Latin and Italian as Voynich Manuscript-Like Ciphertext.\" <em>Cryptologia</em>, 2025."
        },
        {
            id: "zandbergen_voynich_nu",
            topic: "facsimile",
            topicLabel: "Primary Facsimile & Dating",
            shortTitle: "Zandbergen, The Voynich Manuscript Digital Apparatus",
            url: "https://www.voynich.nu/",
            bibtex: [
                "@misc{zandbergen_voynich_nu,",
                "  author       = {Zandbergen, Ren{\\'e}},",
                "  title        = {{The Voynich Manuscript}},",
                "  howpublished = {Digital Codicological and Transliteration Apparatus},",
                "  year         = {2025},",
                "  url          = {https://www.voynich.nu/}",
                "}"
            ].join("\n"),
            chicago: "Zandbergen, René. <em>The Voynich Manuscript</em>. Digital Codicological and Transliteration Apparatus.",
            mla: "Zandbergen, René. <em>The Voynich Manuscript</em>. Digital Apparatus."
        },
        {
            id: "casey2026_mechanical_voynich",
            topic: "botany",
            topicLabel: "Medical Botany",
            shortTitle: "Casey (2026) The Mechanical Voynich Monograph",
            url: "monograph.html",
            bibtex: [
                "@book{casey2026_mechanical_voynich,",
                "  author       = {Casey, Tammy Lou},",
                "  title        = {{The Mechanical Voynich: Triadic Concordance Atlas \\& 223 Compound Recipes}},",
                "  publisher    = {The Mechanical Voynich Digital Critical Edition (Independent Researcher: Tammy Lou Casey)},",
                "  year         = {2026},",
                "  url          = {monograph.html}",
                "}"
            ].join("\n"),
            chicago: "Casey, Tammy Lou. 2026. <em>The Mechanical Voynich: Triadic Concordance Atlas &amp; 223 Compound Recipes</em>. The Mechanical Voynich Digital Critical Edition (Independent Researcher: Tammy Lou Casey).",
            mla: "Casey, Tammy Lou. <em>The Mechanical Voynich: Triadic Concordance Atlas &amp; 223 Compound Recipes</em>. The Mechanical Voynich Digital Critical Edition (Independent Researcher: Tammy Lou Casey), 2026."
        }
    ];

    var state = {
        corpusReady: false,
        folioOrder: [],
        transcriptions: {},
        lexiconList: [],
        lexiconMap: {},
        totalLines: 0,
        totalTokens: 0,
        query: "daiin",
        section: "all",
        dialect: "all",
        slot: "all",
        limit: 50,
        page: 1,
        matches: [],
        leftCollocates: [],
        rightCollocates: [],
        distinctFolios: 0,
        initialCount: 0,
        finalCount: 0,
        bibFormat: "bibtex",
        bibTopic: "all"
    };

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function parseFolioSortKey(folioId) {
        var clean = String(folioId).toLowerCase();
        var numStr = "";
        var i = 0;
        while (i < clean.length && clean.charCodeAt(i) >= 48 && clean.charCodeAt(i) <= 57) {
            numStr += clean.charAt(i);
            i += 1;
        }
        var num = numStr ? parseInt(numStr, 10) : 9999;
        var rest = clean.slice(i);
        var sideRank = 2;
        if (rest.indexOf("r") === 0) {
            sideRank = 0;
            rest = rest.slice(1);
        } else if (rest.indexOf("v") === 0) {
            sideRank = 1;
            rest = rest.slice(1);
        }
        var subNum = rest ? parseInt(rest, 10) : 0;
        if (isNaN(subNum)) subNum = 0;
        return [num, sideRank, subNum, clean];
    }

    function compareFolios(a, b) {
        var ka = parseFolioSortKey(a);
        var kb = parseFolioSortKey(b);
        if (ka[0] !== kb[0]) return ka[0] - kb[0];
        if (ka[1] !== kb[1]) return ka[1] - kb[1];
        if (ka[2] !== kb[2]) return ka[2] - kb[2];
        return ka[3] < kb[3] ? -1 : (ka[3] > kb[3] ? 1 : 0);
    }

    function determineSection(folioId) {
        var clean = String(folioId).toLowerCase();
        var digits = "";
        for (var i = 0; i < clean.length; i++) {
            var ch = clean.charCodeAt(i);
            if (ch >= 48 && ch <= 57) {
                digits += clean.charAt(i);
            } else {
                break;
            }
        }
        if (!digits) return "Unknown";
        var num = parseInt(digits, 10);
        if (num >= 1 && num <= 66) return "Herbal";
        if (num >= 67 && num <= 74) return "Zodiac_Astronomical";
        if (num >= 75 && num <= 84) return "Balneological";
        if (num >= 85 && num <= 86) return "Rosettes_Cosmological";
        if (num >= 87 && num <= 102) return "Pharmaceutical";
        if (num >= 103 && num <= 116) return "Recipe_Stars";
        return "Unknown";
    }

    function determineDialect(folioId, section) {
        var clean = String(folioId).toLowerCase();
        if (section === "Balneological" || section === "Rosettes_Cosmological" || section === "Recipe_Stars") {
            return "B";
        }
        if (CURRIER_B_HERBAL_PHARMA[clean]) {
            return "B";
        }
        return "A";
    }

    function matchWildcard(token, pattern) {
        if (pattern === "*") return true;
        if (pattern.indexOf("*") === -1) return token === pattern;
        var ti = 0;
        var pi = 0;
        var starIdx = -1;
        var matchIdx = 0;
        while (ti < token.length) {
            if (pi < pattern.length && pattern.charAt(pi) === token.charAt(ti)) {
                ti += 1;
                pi += 1;
            } else if (pi < pattern.length && pattern.charAt(pi) === "*") {
                starIdx = pi;
                matchIdx = ti;
                pi += 1;
            } else if (starIdx !== -1) {
                pi = starIdx + 1;
                matchIdx += 1;
                ti = matchIdx;
            } else {
                return false;
            }
        }
        while (pi < pattern.length && pattern.charAt(pi) === "*") {
            pi += 1;
        }
        return pi === pattern.length;
    }

    function parseQueryTerms(raw) {
        var normalized = String(raw || "").trim().toLowerCase().replace(/\s+/g, " ");
        if (!normalized) return [];
        var parts = normalized.split(" ");
        var out = [];
        for (var i = 0; i < parts.length; i++) {
            if (parts[i]) out.push(parts[i]);
        }
        return out;
    }

    function setStatus(text, timingText, isError) {
        var bar = document.getElementById("kwicStatusBar");
        var txtEl = document.getElementById("kwicStatusText");
        var timeEl = document.getElementById("kwicTimingText");
        if (bar) bar.classList.toggle("kwic-status-error", Boolean(isError));
        if (txtEl) txtEl.textContent = text;
        if (timeEl) timeEl.textContent = timingText || "";
    }

    function syncUrlQuery(q) {
        try {
            if (!window.history || !window.history.replaceState) return;
            if (window.location.protocol === "file:") return;
            var url = new URL(window.location.href);
            if (q) {
                url.searchParams.set("q", q);
            } else {
                url.searchParams.delete("q");
            }
            window.history.replaceState(null, "", url.toString());
        } catch (e) {}
    }

    function updateExamplePills() {
        var btns = document.querySelectorAll("[data-kwic-query]");
        var activeQ = state.query.trim().toLowerCase();
        for (var i = 0; i < btns.length; i++) {
            var qVal = (btns[i].getAttribute("data-kwic-query") || "").toLowerCase();
            btns[i].classList.toggle("active", qVal === activeQ);
        }
    }

    function computeTopCollocates(freqMap, limit) {
        var keys = Object.keys(freqMap);
        keys.sort(function (a, b) {
            if (freqMap[b] !== freqMap[a]) return freqMap[b] - freqMap[a];
            return a < b ? -1 : (a > b ? 1 : 0);
        });
        var out = [];
        for (var i = 0; i < keys.length && i < limit; i++) {
            out.push({ word: keys[i], count: freqMap[keys[i]] });
        }
        return out;
    }

    function runSearch() {
        if (!state.corpusReady) return;
        var t0 = performance.now ? performance.now() : Date.now();
        var terms = parseQueryTerms(state.query);
        updateExamplePills();
        syncUrlQuery(terms.join(" "));

        if (terms.length === 0) {
            state.matches = [];
            state.leftCollocates = [];
            state.rightCollocates = [];
            state.distinctFolios = 0;
            state.initialCount = 0;
            state.finalCount = 0;
            state.page = 1;
            setStatus("Enter a token, wildcard (qok*, *edy), or two-word bigram to search.", "", false);
            renderResults();
            return;
        }

        var span = terms.length;
        var matches = [];
        var folioHits = {};
        var leftFreq = {};
        var rightFreq = {};
        var initHits = 0;
        var finalHits = 0;

        for (var fIdx = 0; fIdx < state.folioOrder.length; fIdx++) {
            var folioId = state.folioOrder[fIdx];
            var sec = determineSection(folioId);
            if (state.section !== "all" && sec !== state.section) continue;
            var dialect = determineDialect(folioId, sec);
            if (state.dialect !== "all" && dialect !== state.dialect) continue;

            var lines = state.transcriptions[folioId] || [];
            for (var lIdx = 0; lIdx < lines.length; lIdx++) {
                var lineObj = lines[lIdx];
                var words = lineObj.words || [];
                if (words.length < span) continue;

                for (var wIdx = 0; wIdx <= words.length - span; wIdx++) {
                    var isMatch = true;
                    for (var k = 0; k < span; k++) {
                        var candidate = String(words[wIdx + k] || "").toLowerCase();
                        if (!matchWildcard(candidate, terms[k])) {
                            isMatch = false;
                            break;
                        }
                    }
                    if (!isMatch) continue;

                    var isInit = wIdx === 0;
                    var isFinal = (wIdx + span) === words.length;
                    var slotName = isInit && isFinal ? "initial" : (isInit ? "initial" : (isFinal ? "final" : "medial"));
                    if (state.slot === "initial" && !isInit) continue;
                    if (state.slot === "final" && !isFinal) continue;
                    if (state.slot === "medial" && (isInit || isFinal)) continue;

                    if (isInit) initHits += 1;
                    if (isFinal) finalHits += 1;
                    folioHits[folioId] = true;

                    if (wIdx > 0) {
                        var lw = String(words[wIdx - 1] || "");
                        if (lw) leftFreq[lw] = (leftFreq[lw] || 0) + 1;
                    }
                    if (wIdx + span < words.length) {
                        var rw = String(words[wIdx + span] || "");
                        if (rw) rightFreq[rw] = (rightFreq[rw] || 0) + 1;
                    }

                    var leftStart = Math.max(0, wIdx - 4);
                    var rightEnd = Math.min(words.length, wIdx + span + 4);
                    matches.push({
                        folio: folioId,
                        line: lineObj.line,
                        wordIndex: wIdx + 1,
                        section: sec,
                        dialect: dialect,
                        slot: slotName,
                        leftText: words.slice(leftStart, wIdx).join(" "),
                        matchText: words.slice(wIdx, wIdx + span).join(" "),
                        rightText: words.slice(wIdx + span, rightEnd).join(" ")
                    });
                }
            }
        }

        state.matches = matches;
        state.distinctFolios = Object.keys(folioHits).length;
        state.initialCount = initHits;
        state.finalCount = finalHits;
        state.leftCollocates = computeTopCollocates(leftFreq, 8);
        state.rightCollocates = computeTopCollocates(rightFreq, 8);
        state.page = 1;

        var t1 = performance.now ? performance.now() : Date.now();
        var elapsed = Math.max(0.1, t1 - t0).toFixed(1);
        setStatus(
            "Query \"" + terms.join(" ") + "\" matched " + matches.length + " occurrences across " + state.distinctFolios + " folios.",
            elapsed + " ms",
            false
        );
        renderResults();
    }

    function renderLexiconSummary(terms) {
        var strip = document.getElementById("kwicLexiconStrip");
        if (!strip) return;
        if (!terms.length) {
            strip.innerHTML = "<span>Enter a search query to inspect master EVA lexicon census attributes.</span>";
            return;
        }
        if (terms.length === 1 && terms[0].indexOf("*") === -1) {
            var entry = state.lexiconMap[terms[0]];
            if (entry) {
                var flags = [];
                if (entry.t) flags.push("<span class=\"kwic-badge kwic-badge-rubric\">Triad Anchor</span>");
                if (entry.a) flags.push("<span class=\"kwic-badge kwic-badge-azurite\">Zodiac Star Anchor</span>");
                strip.innerHTML =
                    "<span><strong>Lexicon Entry:</strong> <code>" + escapeHtml(entry.w) + "</code> &middot; " +
                    "Corpus Frequency: <strong>" + entry.f + "</strong> &middot; " +
                    "Distinct Folios (unfiltered): <strong>" + entry.n + "</strong> &middot; " +
                    "Sections: " + escapeHtml((entry.s || []).join(", ")) + "</span>" +
                    flags.join(" ");
                return;
            }
        }
        if (terms.length === 1) {
            var matchingForms = [];
            for (var i = 0; i < state.lexiconList.length; i++) {
                var item = state.lexiconList[i];
                if (matchWildcard(String(item.w || "").toLowerCase(), terms[0])) {
                    matchingForms.push(item);
                }
            }
            var topPreview = matchingForms.slice(0, 6).map(function (m) {
                return "<code>" + escapeHtml(m.w) + "</code> (" + m.f + ")";
            }).join(", ");
            strip.innerHTML =
                "<span><strong>Lexicon Pattern Census:</strong> <code>" + escapeHtml(terms[0]) + "</code> matches <strong>" +
                matchingForms.length + "</strong> distinct EVA token types in <code>lexicon_data.json</code>" +
                (topPreview ? " — Top forms: " + topPreview : "") + "</span>";
            return;
        }
        strip.innerHTML =
            "<span><strong>Bigram / Phrase Mode:</strong> Searching adjacent line-bound token sequences matching <code>" +
            escapeHtml(terms.join(" ")) + "</code> across " + state.folioOrder.length + " transcribed folios.</span>";
    }

    function renderCollocates(hostId, items, totalMatches) {
        var host = document.getElementById(hostId);
        if (!host) return;
        if (!items.length) {
            host.innerHTML = "<span style=\"color:var(--ink-muted); font-size:0.86rem;\">No adjacent collocates recorded.</span>";
            return;
        }
        host.innerHTML = items.map(function (c) {
            var pct = totalMatches > 0 ? ((c.count / totalMatches) * 100).toFixed(1) : "0.0";
            return "<button type=\"button\" class=\"kwic-collocate-chip\" data-collocate-word=\"" + escapeHtml(c.word) + "\">" +
                "<span>" + escapeHtml(c.word) + "</span>" +
                "<span class=\"kwic-collocate-count\">" + c.count + " (" + pct + "%)</span>" +
                "</button>";
        }).join("");
    }

    function renderResults() {
        var total = state.matches.length;
        var initPct = total > 0 ? ((state.initialCount / total) * 100).toFixed(1) + "%" : "0.0%";
        var finalPct = total > 0 ? ((state.finalCount / total) * 100).toFixed(1) + "%" : "0.0%";

        var elTotal = document.getElementById("kwicStatTotal");
        var elFolios = document.getElementById("kwicStatFolios");
        var elInit = document.getElementById("kwicStatInitial");
        var elFinal = document.getElementById("kwicStatFinal");
        if (elTotal) elTotal.textContent = String(total);
        if (elFolios) elFolios.textContent = String(state.distinctFolios);
        if (elInit) elInit.textContent = initPct;
        if (elFinal) elFinal.textContent = finalPct;

        renderLexiconSummary(parseQueryTerms(state.query));
        renderCollocates("kwicLeftCollocates", state.leftCollocates, total);
        renderCollocates("kwicRightCollocates", state.rightCollocates, total);

        var csvBtn = document.getElementById("kwicDownloadCsvBtn");
        if (csvBtn) csvBtn.disabled = total === 0;

        var totalPages = Math.max(1, Math.ceil(total / state.limit));
        if (state.page > totalPages) state.page = totalPages;
        if (state.page < 1) state.page = 1;

        var startIdx = (state.page - 1) * state.limit;
        var endIdx = Math.min(total, startIdx + state.limit);
        var slice = state.matches.slice(startIdx, endIdx);

        var rangeInfo = document.getElementById("kwicRangeInfo");
        var pageInfo = document.getElementById("kwicPageInfo");
        var prevBtn = document.getElementById("kwicPrevBtn");
        var nextBtn = document.getElementById("kwicNextBtn");

        if (rangeInfo) {
            rangeInfo.textContent = total === 0
                ? "Showing 0 of 0 matching lines"
                : "Showing " + (startIdx + 1) + "-" + endIdx + " of " + total + " matching lines";
        }
        if (pageInfo) pageInfo.textContent = "Page " + state.page + " of " + totalPages;
        if (prevBtn) prevBtn.disabled = state.page <= 1;
        if (nextBtn) nextBtn.disabled = state.page >= totalPages;

        var tbody = document.getElementById("kwicResultsBody");
        if (!tbody) return;
        if (!slice.length) {
            tbody.innerHTML = "<tr><td colspan=\"5\" class=\"kwic-empty-state\">No concordance occurrences matched your active query and filters.</td></tr>";
            return;
        }

        var rowsHtml = [];
        for (var i = 0; i < slice.length; i++) {
            var m = slice[i];
            var secInfo = SECTION_META[m.section] || SECTION_META.Unknown;
            var folioHref = "transcriptions.html?folio=" + encodeURIComponent(m.folio);
            rowsHtml.push(
                "<tr>" +
                "<td class=\"kwic-ctx-left\">" + escapeHtml(m.leftText || "—") + "</td>" +
                "<td class=\"kwic-ctx-match\"><span class=\"kwic-match-pill\">" + escapeHtml(m.matchText) + "</span></td>" +
                "<td class=\"kwic-ctx-right\">" + escapeHtml(m.rightText || "—") + "</td>" +
                "<td><a class=\"kwic-folio-link\" href=\"" + folioHref + "\">f" + escapeHtml(m.folio) + " &middot; L" + m.line + "</a></td>" +
                "<td><span class=\"kwic-sec-cell\"><span class=\"kwic-sec-badge " + secInfo.cls + "\">" + escapeHtml(secInfo.label) + "</span><span class=\"kwic-dialect-tag\" title=\"Currier Dialect " + m.dialect + "\">" + m.dialect + "</span></span></td>" +
                "</tr>"
            );
        }
        tbody.innerHTML = rowsHtml.join("");
    }

    function csvCell(val) {
        var s = String(val == null ? "" : val);
        return "\"" + s.replace(/"/g, "\"\"") + "\"";
    }

    function downloadKwicCsv() {
        if (!state.matches.length) return;
        var lines = [
            "Folio,Line,Word_Index,Section,Currier_Dialect,Slot,Left_Context,Match,Right_Context"
        ];
        for (var i = 0; i < state.matches.length; i++) {
            var m = state.matches[i];
            var secLabel = (SECTION_META[m.section] || SECTION_META.Unknown).label;
            lines.push([
                csvCell("f" + m.folio),
                csvCell(m.line),
                csvCell(m.wordIndex),
                csvCell(secLabel),
                csvCell("Currier " + m.dialect),
                csvCell(m.slot),
                csvCell(m.leftText),
                csvCell(m.matchText),
                csvCell(m.rightText)
            ].join(","));
        }
        var safeName = (state.query || "concordance").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
        if (!safeName) safeName = "concordance";
        triggerBlobDownload(lines.join("\n"), "text/csv;charset=utf-8;", "voynich_kwic_" + safeName + ".csv");
    }

    function triggerBlobDownload(content, mimeType, filename) {
        var blob = new Blob([content], { type: mimeType });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () {
            URL.revokeObjectURL(url);
        }, 1000);
    }

    function stripHtmlTags(htmlStr) {
        var tmp = document.createElement("div");
        tmp.innerHTML = htmlStr;
        return tmp.textContent || tmp.innerText || "";
    }

    function getCitationCopyText(entry, fmt) {
        if (fmt === "bibtex") return entry.bibtex;
        if (fmt === "chicago") return stripHtmlTags(entry.chicago) + " " + entry.url;
        return stripHtmlTags(entry.mla) + " " + entry.url;
    }

    function copyToClipboard(text, btnEl) {
        function markCopied() {
            if (!btnEl) return;
            var orig = btnEl.getAttribute("data-orig-label") || btnEl.textContent;
            btnEl.setAttribute("data-orig-label", orig);
            btnEl.textContent = "Copied";
            btnEl.classList.add("kwic-copied");
            setTimeout(function () {
                btnEl.textContent = orig;
                btnEl.classList.remove("kwic-copied");
            }, 1800);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(markCopied).catch(function () {
                fallbackCopy(text, markCopied);
            });
        } else {
            fallbackCopy(text, markCopied);
        }
    }

    function fallbackCopy(text, onSuccess) {
        try {
            var ta = document.createElement("textarea");
            ta.value = text;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            if (onSuccess) onSuccess();
        } catch (e) {}
    }

    function renderBibliography() {
        var host = document.getElementById("kwicBibList");
        if (!host) return;
        var filtered = BIBLIOGRAPHY.filter(function (entry) {
            return state.bibTopic === "all" || entry.topic === state.bibTopic;
        });

        host.innerHTML = filtered.map(function (entry, idx) {
            var bodyHtml = "";
            if (state.bibFormat === "bibtex") {
                bodyHtml = "<pre class=\"kwic-bib-code\">" + escapeHtml(entry.bibtex) + "</pre>";
            } else if (state.bibFormat === "chicago") {
                bodyHtml = "<p class=\"kwic-bib-formatted\">" + entry.chicago + "</p>";
            } else {
                bodyHtml = "<p class=\"kwic-bib-formatted\">" + entry.mla + "</p>";
            }

            var isExternal = entry.url.indexOf("http") === 0;
            var linkAttrs = isExternal ? " target=\"_blank\" rel=\"noopener\"" : "";

            return "<article class=\"kwic-bib-card\">" +
                "<div class=\"kwic-bib-head\">" +
                "  <div class=\"kwic-bib-meta\">" +
                "    <span class=\"kwic-bib-num\">[" + (idx + 1) + "]</span>" +
                "    <span class=\"kwic-bib-title\">" + escapeHtml(entry.shortTitle) + "</span>" +
                "    <span class=\"kwic-bib-topic\">" + escapeHtml(entry.topicLabel) + "</span>" +
                "  </div>" +
                "  <button type=\"button\" class=\"kwic-btn\" data-bib-copy-id=\"" + escapeHtml(entry.id) + "\">Copy</button>" +
                "</div>" +
                bodyHtml +
                "<div><a class=\"kwic-bib-link\" href=\"" + escapeHtml(entry.url) + "\"" + linkAttrs + ">" + escapeHtml(entry.url) + "</a></div>" +
                "</article>";
        }).join("");
    }

    function downloadCompleteBib() {
        var header = "% Beinecke MS 408 (Voynich Manuscript) Verified Scholarly Bibliography\n" +
            "% Exported from The Mechanical Voynich · Section XIV\n\n";
        var entries = BIBLIOGRAPHY.map(function (b) { return b.bibtex; }).join("\n\n");
        triggerBlobDownload(header + entries + "\n", "application/x-bibtex;charset=utf-8;", "beinecke_ms408_voynich_bibliography.bib");
    }

    function loadCorpusData() {
        if (window.TRANSCRIPTION_DATA && window.LEXICON_DATA) {
            return Promise.resolve([window.TRANSCRIPTION_DATA, window.LEXICON_DATA]);
        }
        return Promise.all([
            fetch("data/transcription_data.json").then(function (r) {
                if (!r.ok) throw new Error("Failed to load data/transcription_data.json (" + r.status + ")");
                return r.json();
            }),
            fetch("data/lexicon_data.json").then(function (r) {
                if (!r.ok) throw new Error("Failed to load data/lexicon_data.json (" + r.status + ")");
                return r.json();
            })
        ]);
    }

    function bindEvents() {
        var queryInput = document.getElementById("kwicQueryInput");
        var searchBtn = document.getElementById("kwicSearchBtn");
        var resetBtn = document.getElementById("kwicResetBtn");
        var sectionSel = document.getElementById("kwicSectionSelect");
        var dialectSel = document.getElementById("kwicDialectSelect");
        var slotSel = document.getElementById("kwicSlotSelect");
        var limitSel = document.getElementById("kwicLimitSelect");
        var prevBtn = document.getElementById("kwicPrevBtn");
        var nextBtn = document.getElementById("kwicNextBtn");
        var csvBtn = document.getElementById("kwicDownloadCsvBtn");
        var bibDlBtn = document.getElementById("kwicDownloadBibBtn");
        var pillsHost = document.getElementById("kwicExamplePills");
        var leftColHost = document.getElementById("kwicLeftCollocates");
        var rightColHost = document.getElementById("kwicRightCollocates");
        var bibFmtHost = document.getElementById("kwicBibFormatGroup");
        var bibTopicHost = document.getElementById("kwicBibTopicGroup");
        var bibListHost = document.getElementById("kwicBibList");

        if (searchBtn) {
            searchBtn.addEventListener("click", function () {
                state.query = queryInput ? queryInput.value : "";
                runSearch();
            });
        }

        if (queryInput) {
            queryInput.addEventListener("keydown", function (ev) {
                if (ev.key === "Enter") {
                    ev.preventDefault();
                    state.query = queryInput.value;
                    runSearch();
                }
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener("click", function () {
                state.query = "daiin";
                state.section = "all";
                state.dialect = "all";
                state.slot = "all";
                state.limit = 50;
                if (queryInput) queryInput.value = "daiin";
                if (sectionSel) sectionSel.value = "all";
                if (dialectSel) dialectSel.value = "all";
                if (slotSel) slotSel.value = "all";
                if (limitSel) limitSel.value = "50";
                runSearch();
            });
        }

        if (pillsHost) {
            pillsHost.addEventListener("click", function (ev) {
                var target = ev.target.closest("[data-kwic-query]");
                if (!target) return;
                var q = target.getAttribute("data-kwic-query") || "";
                state.query = q;
                if (queryInput) queryInput.value = q;
                runSearch();
            });
        }

        function onCollocateClick(ev) {
            var target = ev.target.closest("[data-collocate-word]");
            if (!target) return;
            var word = target.getAttribute("data-collocate-word") || "";
            if (!word) return;
            state.query = word;
            if (queryInput) queryInput.value = word;
            runSearch();
        }
        if (leftColHost) leftColHost.addEventListener("click", onCollocateClick);
        if (rightColHost) rightColHost.addEventListener("click", onCollocateClick);

        if (sectionSel) {
            sectionSel.addEventListener("change", function () {
                state.section = sectionSel.value;
                runSearch();
            });
        }
        if (dialectSel) {
            dialectSel.addEventListener("change", function () {
                state.dialect = dialectSel.value;
                runSearch();
            });
        }
        if (slotSel) {
            slotSel.addEventListener("change", function () {
                state.slot = slotSel.value;
                runSearch();
            });
        }
        if (limitSel) {
            limitSel.addEventListener("change", function () {
                state.limit = parseInt(limitSel.value, 10) || 50;
                state.page = 1;
                renderResults();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", function () {
                if (state.page > 1) {
                    state.page -= 1;
                    renderResults();
                }
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener("click", function () {
                var totalPages = Math.max(1, Math.ceil(state.matches.length / state.limit));
                if (state.page < totalPages) {
                    state.page += 1;
                    renderResults();
                }
            });
        }

        if (csvBtn) {
            csvBtn.addEventListener("click", downloadKwicCsv);
        }
        if (bibDlBtn) {
            bibDlBtn.addEventListener("click", downloadCompleteBib);
        }

        if (bibFmtHost) {
            bibFmtHost.addEventListener("click", function (ev) {
                var btn = ev.target.closest("[data-bib-format]");
                if (!btn) return;
                state.bibFormat = btn.getAttribute("data-bib-format") || "bibtex";
                var all = bibFmtHost.querySelectorAll("[data-bib-format]");
                for (var i = 0; i < all.length; i++) {
                    all[i].classList.toggle("active", all[i] === btn);
                }
                renderBibliography();
            });
        }

        if (bibTopicHost) {
            bibTopicHost.addEventListener("click", function (ev) {
                var btn = ev.target.closest("[data-bib-topic]");
                if (!btn) return;
                state.bibTopic = btn.getAttribute("data-bib-topic") || "all";
                var all = bibTopicHost.querySelectorAll("[data-bib-topic]");
                for (var i = 0; i < all.length; i++) {
                    all[i].classList.toggle("active", all[i] === btn);
                }
                renderBibliography();
            });
        }

        if (bibListHost) {
            bibListHost.addEventListener("click", function (ev) {
                var btn = ev.target.closest("[data-bib-copy-id]");
                if (!btn) return;
                var id = btn.getAttribute("data-bib-copy-id");
                for (var i = 0; i < BIBLIOGRAPHY.length; i++) {
                    if (BIBLIOGRAPHY[i].id === id) {
                        copyToClipboard(getCitationCopyText(BIBLIOGRAPHY[i], state.bibFormat), btn);
                        break;
                    }
                }
            });
        }
    }

    function initSearchPage() {
        var params = new URLSearchParams(window.location.search || "");
        var urlQuery = params.get("q");
        if (urlQuery && urlQuery.trim()) {
            state.query = urlQuery.trim();
        }
        var queryInput = document.getElementById("kwicQueryInput");
        if (queryInput) queryInput.value = state.query;

        bindEvents();
        renderBibliography();

        loadCorpusData().then(function (results) {
            var transcriptions = results[0] || {};
            var lexicon = results[1] || [];

            var folioKeys = Object.keys(transcriptions);
            folioKeys.sort(compareFolios);

            var lineCount = 0;
            var tokenCount = 0;
            for (var i = 0; i < folioKeys.length; i++) {
                var lines = transcriptions[folioKeys[i]] || [];
                lineCount += lines.length;
                for (var j = 0; j < lines.length; j++) {
                    tokenCount += (lines[j].words || []).length;
                }
            }

            var lexMap = {};
            for (var k = 0; k < lexicon.length; k++) {
                var item = lexicon[k];
                if (item && item.w) {
                    lexMap[String(item.w).toLowerCase()] = item;
                }
            }

            state.transcriptions = transcriptions;
            state.folioOrder = folioKeys;
            state.lexiconList = lexicon;
            state.lexiconMap = lexMap;
            state.totalLines = lineCount;
            state.totalTokens = tokenCount;
            state.corpusReady = true;

            var corpusBadge = document.getElementById("kwicCorpusBadge");
            var lexBadge = document.getElementById("kwicLexiconBadge");
            if (corpusBadge) {
                corpusBadge.textContent = folioKeys.length + " Folios · " + lineCount + " Lines · " + tokenCount + " Tokens";
            }
            if (lexBadge) {
                lexBadge.textContent = lexicon.length + " Unique EVA Lexicon Types";
            }

            runSearch();
        }).catch(function (err) {
            setStatus("Unable to load corpus JSON (" + (err && err.message ? err.message : "fetch error") + "). Serve via HTTP rather than file://.", "", true);
            var tbody = document.getElementById("kwicResultsBody");
            if (tbody) {
                tbody.innerHTML = "<tr><td colspan=\"5\" class=\"kwic-empty-state\">Failed to load <code>data/transcription_data.json</code> or <code>data/lexicon_data.json</code>.</td></tr>";
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initSearchPage);
    } else {
        initSearchPage();
    }
})();
