/* THE MECHANICAL VOYNICH - SECTION XV: MULTI-TRANSCRIPTION COMPARATOR & GLYPH PICKER */
(function () {
    'use strict';

    var GLYPH_DEFS = [
        { eva: 'o', group: 'minims', clsLabel: 'Minim / Loop', currier: 'O', fsg: 'O', v101: 'o', note: 'Closed oval loop', path: 'M18 11 C12 11 10 17 10 21 C10 26 13 29 18 29 C23 29 26 26 26 21 C26 17 24 11 18 11 Z' },
        { eva: 'a', group: 'minims', clsLabel: 'Minim / Loop', currier: 'A', fsg: 'A', v101: 'a', note: 'Open-top loop with right vertical', path: 'M23 13 C17 11 11 15 11 21 C11 26 14 29 19 29 C23 29 25 25 25 18 L26 29' },
        { eva: 'y', group: 'minims', clsLabel: 'Minim / Loop', currier: '9', fsg: '9', v101: '9', note: 'Figure-9 loop with descender', path: 'M23 16 C23 12 19 10 15 11 C11 12 10 16 11 19 C13 22 19 22 23 18 L22 26 C21 31 16 33 12 31' },
        { eva: 'e', group: 'minims', clsLabel: 'Minim / Loop', currier: 'C', fsg: 'C', v101: 'c', note: 'Single open c-curve', path: 'M23 13 C16 12 11 16 11 21 C11 26 16 29 23 28' },
        { eva: 'i', group: 'minims', clsLabel: 'Minim / Loop', currier: 'I', fsg: 'I', v101: 'i', note: 'Single short minim stroke', path: 'M18 13 L17 27 C17 29 19 30 21 28' },
        { eva: 'd', group: 'minims', clsLabel: 'Minim / Loop', currier: '8', fsg: '8', v101: '8', note: 'Figure-8 closed double loop', path: 'M20 10 C15 10 13 14 16 17 C20 20 24 22 23 27 C22 30 16 31 14 27 C12 24 16 20 21 17 C24 15 24 11 20 10 Z' },
        { eva: 'l', group: 'minims', clsLabel: 'Minim / Loop', currier: 'L', fsg: 'L', v101: 'l', note: 'Swept loop with baseline foot', path: 'M12 14 C15 10 22 10 23 15 C24 19 14 23 13 28 L25 28' },
        { eva: 'r', group: 'minims', clsLabel: 'Minim / Loop', currier: 'R', fsg: 'R', v101: 'r', note: 'Vertical stem with right plume', path: 'M14 28 L15 15 C16 11 21 10 24 13 C25 15 23 18 19 19' },
        { eva: 's', group: 'minims', clsLabel: 'Minim / Loop', currier: 'S', fsg: 'S', v101: 's', note: 'Sinuous hook minim', path: 'M23 13 C18 11 13 14 14 18 C15 21 22 21 23 25 C23 28 17 30 12 28' },
        { eva: 'n', group: 'minims', clsLabel: 'Minim / Loop', currier: 'N', fsg: 'N', v101: 'n', note: 'Final hooked minim with tail', path: 'M10 28 L11 16 C12 13 16 13 17 17 L17 28 M17 17 C18 13 22 13 23 17 L24 31' },
        { eva: 'q', group: 'minims', clsLabel: 'Minim / Loop', currier: '4', fsg: '4', v101: '4', note: '4-shaped prefix glyph (qo-)', path: 'M21 10 L11 22 L25 22 M21 10 L21 31' },
        { eva: 'm', group: 'minims', clsLabel: 'Minim / Loop', currier: 'M', fsg: 'M', v101: 'm', note: 'Triple-minim final flourish', path: 'M7 27 L8 16 C9 13 13 13 13 17 L13 27 M13 17 C14 13 18 13 18 17 L18 27 M18 17 C19 13 23 13 24 17 L26 31' },
        { eva: 'g', group: 'minims', clsLabel: 'Minim / Loop', currier: 'Q', fsg: 'Q', v101: 'g', note: 'Rare looped descender (g)', path: 'M21 15 C17 12 12 14 12 19 C12 23 17 25 21 21 L22 28 C22 31 17 33 14 31' },
        { eva: 'k', group: 'gallows', clsLabel: 'Gallows', currier: 'K', fsg: 'H', v101: 'k', note: 'Two-legged barred gallows', path: 'M12 29 L13 9 C13 6 19 5 22 8 M12 14 L23 14 M22 8 L23 29' },
        { eva: 't', group: 'gallows', clsLabel: 'Gallows', currier: 'T', fsg: 'T', v101: 't', note: 'Looped-head two-legged gallows', path: 'M12 29 L13 10 C13 5 23 5 23 10 C23 13 17 14 13 13 M22 12 L24 29' },
        { eva: 'p', group: 'gallows', clsLabel: 'Gallows', currier: 'F', fsg: 'P', v101: 'p', note: 'One-legged gallows with left loop', path: 'M14 29 L14 9 C14 5 22 5 23 10 C23 14 17 15 14 14 M11 10 C8 10 8 15 14 15' },
        { eva: 'f', group: 'gallows', clsLabel: 'Gallows', currier: 'B', fsg: 'B', v101: 'f', note: 'One-legged curved gallows', path: 'M14 29 L15 9 C15 5 22 5 24 9 M11 13 L21 13' },
        { eva: 'ch', group: 'ligatures', clsLabel: 'Bench Ligature', currier: 'P', fsg: 'P', v101: '1', note: 'EVA splits single pedestal glyph into c+h; Currier/FSG/v101 keep 1 symbol', path: 'M14 14 C9 14 8 20 9 25 C10 28 14 29 17 27 M24 14 C19 14 18 20 19 25 C20 28 24 29 27 27 M11 15 L25 15' },
        { eva: 'sh', group: 'ligatures', clsLabel: 'Bench Ligature', currier: 'Z', fsg: 'Z', v101: '2', note: 'EVA splits plumed pedestal into s+h; Currier/FSG/v101 keep 1 symbol', path: 'M14 15 C9 15 8 20 9 25 C10 28 14 29 17 27 M24 15 C19 15 18 20 19 25 C20 28 24 29 27 27 M11 16 L25 16 M18 15 C19 9 24 7 27 9' },
        { eva: 'ckh', group: 'ligatures', clsLabel: 'Bench-Gallows', currier: 'G', fsg: 'G', v101: 'K', note: 'EVA decomposes k-in-bench ligature into c+k+h; v101/Currier treat as 1 glyph', path: 'M10 18 C7 18 6 24 8 28 M26 18 C22 18 21 24 23 28 M8 19 L27 19 M14 28 L14 8 C14 5 21 5 22 9 L22 28 M14 13 L22 13' },
        { eva: 'cth', group: 'ligatures', clsLabel: 'Bench-Gallows', currier: 'J', fsg: 'J', v101: 'T', note: 'EVA decomposes t-in-bench ligature into c+t+h; v101/Currier treat as 1 glyph', path: 'M10 18 C7 18 6 24 8 28 M26 18 C22 18 21 24 23 28 M8 19 L27 19 M14 28 L14 9 C14 5 22 5 22 9 C22 12 17 13 14 12 L22 28' },
        { eva: 'cph', group: 'ligatures', clsLabel: 'Bench-Gallows', currier: 'V', fsg: 'V', v101: 'P', note: 'EVA decomposes p-in-bench ligature into c+p+h; v101/Currier treat as 1 glyph', path: 'M10 18 C7 18 6 24 8 28 M26 18 C22 18 21 24 23 28 M8 19 L27 19 M17 28 L17 9 C17 5 24 6 24 10 C24 14 18 15 17 13 M14 10 C11 10 11 14 17 14' },
        { eva: 'cfh', group: 'ligatures', clsLabel: 'Bench-Gallows', currier: 'W', fsg: 'W', v101: 'F', note: 'EVA decomposes f-in-bench ligature into c+f+h; v101/Currier treat as 1 glyph', path: 'M10 18 C7 18 6 24 8 28 M26 18 C22 18 21 24 23 28 M8 19 L27 19 M18 28 L18 8 C18 5 24 5 25 9 M14 13 L23 13' }
    ];

    var TOKENIZER_RULES = [
        { eva: 'ckh', currier: 'G', fsg: 'G', v101: 'K' },
        { eva: 'cth', currier: 'J', fsg: 'J', v101: 'T' },
        { eva: 'cph', currier: 'V', fsg: 'V', v101: 'P' },
        { eva: 'cfh', currier: 'W', fsg: 'W', v101: 'F' },
        { eva: 'ch', currier: 'P', fsg: 'P', v101: '1' },
        { eva: 'sh', currier: 'Z', fsg: 'Z', v101: '2' },
        { eva: 'q', currier: '4', fsg: '4', v101: '4' },
        { eva: 'k', currier: 'K', fsg: 'H', v101: 'k' },
        { eva: 't', currier: 'T', fsg: 'T', v101: 't' },
        { eva: 'p', currier: 'F', fsg: 'P', v101: 'p' },
        { eva: 'f', currier: 'B', fsg: 'B', v101: 'f' },
        { eva: 'o', currier: 'O', fsg: 'O', v101: 'o' },
        { eva: 'a', currier: 'A', fsg: 'A', v101: 'a' },
        { eva: 'y', currier: '9', fsg: '9', v101: '9' },
        { eva: 'e', currier: 'C', fsg: 'C', v101: 'c' },
        { eva: 'd', currier: '8', fsg: '8', v101: '8' },
        { eva: 'l', currier: 'L', fsg: 'L', v101: 'l' },
        { eva: 'r', currier: 'R', fsg: 'R', v101: 'r' },
        { eva: 's', currier: 'S', fsg: 'S', v101: 's' },
        { eva: 'n', currier: 'N', fsg: 'N', v101: 'n' },
        { eva: 'm', currier: 'M', fsg: 'M', v101: 'm' },
        { eva: 'ii', currier: 'U', fsg: 'II', v101: 'u' },
        { eva: 'i', currier: 'I', fsg: 'I', v101: 'i' },
        { eva: 'g', currier: 'Q', fsg: 'Q', v101: 'g' }
    ];

    var LOCAL_FALLBACK_SVGS = {
        '17r': '17r.svg',
        '25v': '25v.svg',
        '49v': '49v.svg',
        '66r': '66r.svg',
        '67r': '67r.svg',
        '67v': '67v.svg',
        '68r': '68r.svg',
        '68v': '68v.svg',
        '73r': '73r.svg',
        '73v': '73v.svg',
        '75r': '75r.svg',
        '78r': '78r.svg',
        '79v': '79v.svg',
        '80r': '80r.svg',
        '82r': '82r.svg',
        '116v': '116v.svg'
    };

    var GLYPH_BY_EVA = {};
    for (var gIdx = 0; gIdx < GLYPH_DEFS.length; gIdx++) {
        GLYPH_BY_EVA[GLYPH_DEFS[gIdx].eva] = GLYPH_DEFS[gIdx];
    }

    var state = {
        transcriptions: {},
        lexicon: [],
        lexiconByWord: {},
        folioImages: {},
        folioKeys: [],
        currentFolio: '1r',
        query: 'daiin',
        schemes: {
            eva: true,
            currier: true,
            fsg: false,
            v101: false
        }
    };

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function makeGlyphSvg(evaCode, className) {
        var def = GLYPH_BY_EVA[evaCode];
        var cls = className || 'trans-glyph-svg';
        if (!def) {
            if (evaCode === 'ii') {
                var p = GLYPH_BY_EVA['i'].path;
                return '<svg viewBox="0 0 36 36" class="' + cls + '" aria-hidden="true">' +
                    '<g transform="translate(-5,0)"><path d="' + p + '" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></g>' +
                    '<g transform="translate(5,0)"><path d="' + p + '" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></g>' +
                    '</svg>';
            }
            return '';
        }
        return '<svg viewBox="0 0 36 36" class="' + cls + '" aria-hidden="true">' +
            '<path d="' + def.path + '" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg>';
    }

    function tokenizeEva(input) {
        var text = String(input || '').toLowerCase();
        var tokens = [];
        var i = 0;
        while (i < text.length) {
            var ch = text.charAt(i);
            if (ch === ' ' || ch === '.' || ch === '-' || ch === '\t') {
                tokens.push({ eva: ' ', currier: ' ', fsg: ' ', v101: ' ', isSpace: true });
                i += 1;
                continue;
            }
            var matched = null;
            for (var r = 0; r < TOKENIZER_RULES.length; r++) {
                var rule = TOKENIZER_RULES[r];
                if (text.slice(i, i + rule.eva.length) === rule.eva) {
                    matched = rule;
                    break;
                }
            }
            if (matched) {
                tokens.push({
                    eva: matched.eva,
                    currier: matched.currier,
                    fsg: matched.fsg,
                    v101: matched.v101,
                    isSpace: false
                });
                i += matched.eva.length;
            } else {
                tokens.push({
                    eva: ch,
                    currier: ch,
                    fsg: ch,
                    v101: ch,
                    isSpace: false
                });
                i += 1;
            }
        }
        return tokens;
    }

    function transliterateEva(input) {
        var units = tokenizeEva(input);
        var evaOut = [];
        var currierOut = [];
        var fsgOut = [];
        var v101Out = [];
        for (var i = 0; i < units.length; i++) {
            evaOut.push(units[i].eva);
            currierOut.push(units[i].currier);
            fsgOut.push(units[i].fsg);
            v101Out.push(units[i].v101);
        }
        return {
            units: units,
            eva: evaOut.join(''),
            currier: currierOut.join(''),
            fsg: fsgOut.join(''),
            v101: v101Out.join('')
        };
    }

    function normalizeFolioKey(raw) {
        var clean = String(raw || '').trim().toLowerCase();
        if (clean.charAt(0) === 'f') {
            clean = clean.slice(1);
        }
        return clean;
    }

    function parseFolioSortTuple(key) {
        var k = normalizeFolioKey(key);
        var idx = 0;
        while (idx < k.length && k.charAt(idx) >= '0' && k.charAt(idx) <= '9') {
            idx += 1;
        }
        var num = idx > 0 ? parseInt(k.slice(0, idx), 10) : 9999;
        var rest = k.slice(idx);
        var sideRank = rest.indexOf('v') === 0 ? 1 : 0;
        return [num, sideRank, rest];
    }

    function compareFolioKeys(a, b) {
        var pa = parseFolioSortTuple(a);
        var pb = parseFolioSortTuple(b);
        if (pa[0] !== pb[0]) return pa[0] - pb[0];
        if (pa[1] !== pb[1]) return pa[1] - pb[1];
        return pa[2] < pb[2] ? -1 : (pa[2] > pb[2] ? 1 : 0);
    }

    function resolveFolioKey(requested) {
        var clean = normalizeFolioKey(requested);
        if (!clean) return '1r';
        if (state.folioKeys.indexOf(clean) !== -1) {
            return clean;
        }
        for (var i = 0; i < state.folioKeys.length; i++) {
            if (state.folioKeys[i].indexOf(clean) === 0) {
                return state.folioKeys[i];
            }
        }
        return state.folioKeys.length ? state.folioKeys[0] : '1r';
    }

    function resolveFolioImage(folioKey) {
        var clean = normalizeFolioKey(folioKey);
        var images = state.folioImages || {};
        if (images[clean]) {
            return { iiif: images[clean], baseKey: clean };
        }
        var base = clean;
        while (base.length > 1 && base.charAt(base.length - 1) >= '0' && base.charAt(base.length - 1) <= '9') {
            base = base.slice(0, -1);
        }
        if (images[base]) {
            return { iiif: images[base], baseKey: base };
        }
        var keys = Object.keys(images);
        for (var i = 0; i < keys.length; i++) {
            if (keys[i].toLowerCase().indexOf(base + ' ') === 0 || keys[i].toLowerCase().indexOf(base + 'v') === 0) {
                return { iiif: images[keys[i]], baseKey: base };
            }
        }
        return { iiif: '', baseKey: base };
    }

    function renderKeyboard() {
        var minimsHost = document.getElementById('transKbdMinims');
        var gallowsHost = document.getElementById('transKbdGallows');
        var ligsHost = document.getElementById('transKbdLigatures');
        if (!minimsHost || !gallowsHost || !ligsHost) return;

        var buckets = {
            minims: minimsHost,
            gallows: gallowsHost,
            ligatures: ligsHost
        };
        minimsHost.innerHTML = '';
        gallowsHost.innerHTML = '';
        ligsHost.innerHTML = '';

        for (var i = 0; i < GLYPH_DEFS.length; i++) {
            var g = GLYPH_DEFS[i];
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'trans-glyph-btn' +
                (g.group === 'ligatures' ? ' trans-glyph-ligature' : '') +
                (g.group === 'gallows' ? ' trans-glyph-gallows' : '');
            btn.setAttribute('data-glyph-eva', g.eva);
            btn.title = g.eva + ' | Currier: ' + g.currier + ' | FSG: ' + g.fsg + ' | v101: ' + g.v101;
            btn.innerHTML = makeGlyphSvg(g.eva) + '<span class="trans-glyph-code">' + escapeHtml(g.eva) + '</span>';
            btn.addEventListener('click', function (ev) {
                var code = ev.currentTarget.getAttribute('data-glyph-eva') || '';
                setQuery(state.query + code, true);
            });
            buckets[g.group].appendChild(btn);
        }
    }

    function renderAlphabetKeyTable() {
        var tbody = document.getElementById('transKeyTableBody');
        if (!tbody) return;
        var rows = [];
        for (var i = 0; i < GLYPH_DEFS.length; i++) {
            var g = GLYPH_DEFS[i];
            rows.push(
                '<tr>' +
                '<td>' + makeGlyphSvg(g.eva) + '</td>' +
                '<td>' + escapeHtml(g.clsLabel) + '</td>' +
                '<td class="trans-mono" style="color:var(--rubric);">' + escapeHtml(g.eva) + '</td>' +
                '<td class="trans-mono" style="color:var(--azurite);">' + escapeHtml(g.currier) + '</td>' +
                '<td class="trans-mono" style="color:var(--verdigris);">' + escapeHtml(g.fsg) + '</td>' +
                '<td class="trans-mono" style="color:var(--ochre);">' + escapeHtml(g.v101) + '</td>' +
                '<td style="color:var(--ink-muted);">' + escapeHtml(g.note) + '</td>' +
                '</tr>'
            );
        }
        rows.push(
            '<tr>' +
            '<td>' + makeGlyphSvg('ii') + '</td>' +
            '<td>Minim Pair</td>' +
            '<td class="trans-mono" style="color:var(--rubric);">ii</td>' +
            '<td class="trans-mono" style="color:var(--azurite);">U</td>' +
            '<td class="trans-mono" style="color:var(--verdigris);">II</td>' +
            '<td class="trans-mono" style="color:var(--ochre);">u</td>' +
            '<td style="color:var(--ink-muted);">Double minim pair treated as a single unit in Currier and v101</td>' +
            '</tr>'
        );
        tbody.innerHTML = rows.join('');
    }

    function renderGlyphStrip(units) {
        var strip = document.getElementById('transGlyphStrip');
        if (!strip) return;
        if (!units.length) {
            strip.innerHTML = '<span class="trans-strip-empty">Tap glyphs on the left or type an EVA token to render its stroke sequence.</span>';
            return;
        }
        var html = [];
        for (var i = 0; i < units.length; i++) {
            var u = units[i];
            if (u.isSpace) {
                html.push('<span class="trans-strip-space" aria-hidden="true"></span>');
                continue;
            }
            var svg = makeGlyphSvg(u.eva);
            if (svg) {
                html.push(
                    '<span class="trans-strip-unit" title="EVA: ' + escapeHtml(u.eva) + '">' +
                    svg +
                    '<span>' + escapeHtml(u.eva) + '</span>' +
                    '</span>'
                );
            } else {
                html.push(
                    '<span class="trans-strip-unit">' +
                    '<span class="trans-mono" style="font-size:0.95rem; line-height:26px;">' + escapeHtml(u.eva) + '</span>' +
                    '<span>' + escapeHtml(u.eva) + '</span>' +
                    '</span>'
                );
            }
        }
        strip.innerHTML = html.join('');
    }

    function renderLexiconLookup(rawQuery) {
        var summaryEl = document.getElementById('transLexSummary');
        var matchesEl = document.getElementById('transLexMatches');
        if (!summaryEl || !matchesEl) return;

        var trimmed = String(rawQuery || '').trim().toLowerCase();
        var words = trimmed ? trimmed.split(/\s+/) : [];
        var focusToken = words.length ? words[words.length - 1] : '';

        if (!state.lexicon.length) {
            summaryEl.textContent = 'Lexicon index loading...';
            matchesEl.innerHTML = '';
            return;
        }

        if (!focusToken) {
            summaryEl.innerHTML = 'Corpus contains <strong>' + state.lexicon.length.toLocaleString() + '</strong> unique EVA tokens. Enter or tap a word to inspect occurrences.';
            matchesEl.innerHTML = '';
            return;
        }

        var exact = state.lexiconByWord[focusToken];
        if (exact) {
            var tags = [];
            if (exact.t) tags.push('<span class="trans-pill trans-pill-rubric">Triad Anchor</span>');
            if (exact.a) tags.push('<span class="trans-pill trans-pill-ochre">Star Anchor</span>');
            var secTxt = Array.isArray(exact.s) && exact.s.length ? exact.s.join(', ') : 'Uncatalogued';
            summaryEl.innerHTML =
                '<div><strong>' + escapeHtml(exact.w) + '</strong>: <strong>' + exact.f + '</strong> occurrences across <strong>' + exact.n + '</strong> folios.</div>' +
                '<div style="color:var(--ink-muted); font-size:0.86rem; margin-top:0.2rem;">Sections: ' + escapeHtml(secTxt) + '</div>' +
                (tags.length ? '<div style="display:flex; gap:0.35rem; flex-wrap:wrap; margin-top:0.35rem;">' + tags.join('') + '</div>' : '');
        } else {
            summaryEl.innerHTML = 'No exact lexicon record for <strong>' + escapeHtml(focusToken) + '</strong>. Showing prefix and substring matches below.';
        }

        var prefixMatches = [];
        var subMatches = [];
        for (var i = 0; i < state.lexicon.length; i++) {
            var entry = state.lexicon[i];
            if (entry.w === focusToken) {
                prefixMatches.unshift(entry);
            } else if (entry.w.indexOf(focusToken) === 0) {
                prefixMatches.push(entry);
            } else if (subMatches.length < 15 && entry.w.indexOf(focusToken) !== -1) {
                subMatches.push(entry);
            }
            if (prefixMatches.length >= 18 && subMatches.length >= 12) break;
        }
        var combined = prefixMatches.concat(subMatches).slice(0, 14);
        if (!combined.length) {
            matchesEl.innerHTML = '<div style="color:var(--ink-muted); font-size:0.9rem;">Zero lexicon matches found for "' + escapeHtml(focusToken) + '".</div>';
            return;
        }

        matchesEl.innerHTML = '';
        for (var m = 0; m < combined.length; m++) {
            var item = combined[m];
            var row = document.createElement('div');
            row.className = 'trans-lex-match-row';

            var head = document.createElement('div');
            head.className = 'trans-lex-match-head';

            var wordBtn = document.createElement('button');
            wordBtn.type = 'button';
            wordBtn.className = 'trans-lex-word-btn';
            wordBtn.textContent = item.w;
            wordBtn.setAttribute('data-lex-word', item.w);
            wordBtn.addEventListener('click', function (ev) {
                setQuery(ev.currentTarget.getAttribute('data-lex-word') || '', true);
            });

            var statSpan = document.createElement('span');
            statSpan.className = 'trans-pill';
            statSpan.textContent = item.f + ' hits / ' + item.n + ' folios';

            head.appendChild(wordBtn);
            head.appendChild(statSpan);
            row.appendChild(head);

            if (Array.isArray(item.d) && item.d.length) {
                var pills = document.createElement('div');
                pills.className = 'trans-folio-pills';
                var limit = Math.min(item.d.length, 10);
                for (var p = 0; p < limit; p++) {
                    var pair = item.d[p];
                    var fBtn = document.createElement('button');
                    fBtn.type = 'button';
                    fBtn.className = 'trans-folio-pill-btn';
                    fBtn.textContent = 'f' + pair[0] + ' (' + pair[1] + ')';
                    fBtn.setAttribute('data-jump-folio', pair[0]);
                    fBtn.addEventListener('click', function (ev) {
                        selectFolio(ev.currentTarget.getAttribute('data-jump-folio') || '1r');
                    });
                    pills.appendChild(fBtn);
                }
                if (item.d.length > limit) {
                    var more = document.createElement('span');
                    more.style.fontSize = '0.72rem';
                    more.style.color = 'var(--ink-muted)';
                    more.textContent = '+' + (item.d.length - limit) + ' more';
                    pills.appendChild(more);
                }
                row.appendChild(pills);
            }
            matchesEl.appendChild(row);
        }
    }

    function setQuery(nextQuery, syncInput) {
        state.query = String(nextQuery || '');
        var inputEl = document.getElementById('transEvaInput');
        if (syncInput && inputEl && inputEl.value !== state.query) {
            inputEl.value = state.query;
        }
        var conv = transliterateEva(state.query);
        renderGlyphStrip(conv.units);

        var rEva = document.getElementById('transReadoutEva');
        var rCur = document.getElementById('transReadoutCurrier');
        var rFsg = document.getElementById('transReadoutFsg');
        var rV101 = document.getElementById('transReadoutV101');
        if (rEva) rEva.textContent = conv.eva || '-';
        if (rCur) rCur.textContent = conv.currier || '-';
        if (rFsg) rFsg.textContent = conv.fsg || '-';
        if (rV101) rV101.textContent = conv.v101 || '-';

        var kwic = document.getElementById('transKwicLink');
        if (kwic) {
            var kwicWord = state.query.trim().split(/\s+/)[0] || '';
            kwic.href = 'search.html?q=' + encodeURIComponent(kwicWord);
        }
        renderLexiconLookup(state.query);
        highlightMatchingTokens();
    }

    function highlightMatchingTokens() {
        var focus = state.query.trim().toLowerCase().split(/\s+/).pop() || '';
        var btns = document.querySelectorAll('.trans-token-btn');
        for (var i = 0; i < btns.length; i++) {
            var tok = btns[i].getAttribute('data-eva-token') || '';
            btns[i].classList.toggle('trans-token-selected', Boolean(focus && tok === focus));
        }
    }

    function renderFolioDropdown() {
        var sel = document.getElementById('transFolioSelect');
        if (!sel) return;
        sel.innerHTML = '';
        for (var i = 0; i < state.folioKeys.length; i++) {
            var k = state.folioKeys[i];
            var opt = document.createElement('option');
            opt.value = k;
            var lineCount = Array.isArray(state.transcriptions[k]) ? state.transcriptions[k].length : 0;
            opt.textContent = 'f' + k + ' (' + lineCount + ' lines)';
            sel.appendChild(opt);
        }
        sel.value = state.currentFolio;
    }

    function updateQuickButtons() {
        var btns = document.querySelectorAll('[data-quick-folio]');
        for (var i = 0; i < btns.length; i++) {
            var target = btns[i].getAttribute('data-quick-folio') || '';
            var resolved = resolveFolioKey(target);
            btns[i].classList.toggle('trans-active', state.currentFolio === target || state.currentFolio === resolved);
        }
    }

    function renderFolioPreview(folioKey) {
        var titleEl = document.getElementById('transPreviewTitle');
        var countEl = document.getElementById('transPreviewCount');
        var imgEl = document.getElementById('transPreviewImg');
        var fallbackEl = document.getElementById('transPreviewFallback');
        var lines = state.transcriptions[folioKey] || [];

        if (titleEl) titleEl.textContent = 'Folio f' + folioKey;
        if (countEl) countEl.textContent = lines.length + ' lines';

        if (!imgEl || !fallbackEl) return;
        var resolved = resolveFolioImage(folioKey);
        var localSvgName = LOCAL_FALLBACK_SVGS[resolved.baseKey] || (resolved.baseKey + '.svg');

        imgEl.removeAttribute('data-fallback-stage');
        imgEl.hidden = false;
        fallbackEl.hidden = true;
        imgEl.alt = 'Beinecke MS 408 Folio f' + folioKey;

        imgEl.onerror = function () {
            var stage = imgEl.getAttribute('data-fallback-stage') || '';
            if (!stage) {
                imgEl.setAttribute('data-fallback-stage', 'svg');
                imgEl.src = 'assets/images/' + localSvgName;
            } else {
                imgEl.hidden = true;
                fallbackEl.hidden = false;
            }
        };

        if (resolved.iiif) {
            imgEl.src = resolved.iiif;
        } else {
            imgEl.setAttribute('data-fallback-stage', 'svg');
            imgEl.src = 'assets/images/' + localSvgName;
        }
    }

    function buildSchemeLine(label, tagClass, words, schemeKey) {
        var row = document.createElement('div');
        row.className = 'trans-scheme-row';

        var tag = document.createElement('span');
        tag.className = 'trans-scheme-tag ' + tagClass;
        tag.textContent = label;
        row.appendChild(tag);

        var stream = document.createElement('div');
        stream.className = 'trans-token-stream';

        for (var i = 0; i < words.length; i++) {
            var rawWord = words[i];
            var conv = transliterateEva(rawWord);
            var displayWord = conv[schemeKey] || rawWord;
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'trans-token-btn';
            btn.setAttribute('data-eva-token', rawWord);
            btn.textContent = displayWord;
            btn.title = 'Click to inspect EVA "' + rawWord + '"';
            btn.addEventListener('click', function (ev) {
                var tok = ev.currentTarget.getAttribute('data-eva-token') || '';
                setQuery(tok, true);
            });
            stream.appendChild(btn);
        }
        row.appendChild(stream);
        return row;
    }

    function renderFolioLines() {
        var host = document.getElementById('transLinesContainer');
        if (!host) return;

        var lines = state.transcriptions[state.currentFolio] || [];
        if (!lines.length) {
            host.innerHTML =
                '<div class="trans-preview-fallback">' +
                'No Voynichese transcription lines are recorded for <strong>f' + escapeHtml(state.currentFolio) + '</strong> in <code>transcription_data.json</code> (for example, f116v carries non-Voynichese closing German/Latin marginalia).' +
                '</div>';
            return;
        }

        var anyScheme = state.schemes.eva || state.schemes.currier || state.schemes.fsg || state.schemes.v101;
        if (!anyScheme) {
            host.innerHTML = '<div class="trans-preview-fallback">Select at least one transcription alphabet toggle above.</div>';
            return;
        }

        host.innerHTML = '';
        for (var i = 0; i < lines.length; i++) {
            var lineObj = lines[i];
            var words = Array.isArray(lineObj.words) ? lineObj.words : [];
            var card = document.createElement('div');
            card.className = 'trans-line-card';

            var head = document.createElement('div');
            head.className = 'trans-line-head';
            head.innerHTML =
                '<span class="trans-line-num">L' + escapeHtml(lineObj.line) + '</span>' +
                '<span class="trans-line-count">' + words.length + ' tokens</span>';
            card.appendChild(head);

            if (state.schemes.eva) {
                card.appendChild(buildSchemeLine('EVA', 'trans-tag-eva', words, 'eva'));
            }
            if (state.schemes.currier) {
                card.appendChild(buildSchemeLine('Currier', 'trans-tag-currier', words, 'currier'));
            }
            if (state.schemes.fsg) {
                card.appendChild(buildSchemeLine('FSG', 'trans-tag-fsg', words, 'fsg'));
            }
            if (state.schemes.v101) {
                card.appendChild(buildSchemeLine('v101', 'trans-tag-v101', words, 'v101'));
            }
            host.appendChild(card);
        }
        highlightMatchingTokens();
    }

    function selectFolio(requested) {
        var resolved = resolveFolioKey(requested);
        state.currentFolio = resolved;
        var sel = document.getElementById('transFolioSelect');
        if (sel && sel.value !== resolved) {
            sel.value = resolved;
        }
        updateQuickButtons();
        renderFolioPreview(resolved);
        renderFolioLines();

        var copyStatus = document.getElementById('transCopyStatus');
        if (copyStatus) copyStatus.textContent = '';
    }

    function stepFolio(delta) {
        if (!state.folioKeys.length) return;
        var idx = state.folioKeys.indexOf(state.currentFolio);
        if (idx === -1) idx = 0;
        var nextIdx = (idx + delta + state.folioKeys.length) % state.folioKeys.length;
        selectFolio(state.folioKeys[nextIdx]);
    }

    function copyCurrentFolio() {
        var statusEl = document.getElementById('transCopyStatus');
        var lines = state.transcriptions[state.currentFolio] || [];
        if (!lines.length) {
            if (statusEl) statusEl.textContent = 'No lines to copy for f' + state.currentFolio + '.';
            return;
        }
        var out = ['# Beinecke MS 408 Folio f' + state.currentFolio];
        for (var i = 0; i < lines.length; i++) {
            var lineObj = lines[i];
            var words = Array.isArray(lineObj.words) ? lineObj.words : [];
            var prefix = 'L' + lineObj.line + ' ';
            if (state.schemes.eva) {
                out.push(prefix + '[EVA]     ' + words.join(' '));
            }
            if (state.schemes.currier) {
                out.push(prefix + '[Currier] ' + words.map(function (w) { return transliterateEva(w).currier; }).join(' '));
            }
            if (state.schemes.fsg) {
                out.push(prefix + '[FSG]     ' + words.map(function (w) { return transliterateEva(w).fsg; }).join(' '));
            }
            if (state.schemes.v101) {
                out.push(prefix + '[v101]    ' + words.map(function (w) { return transliterateEva(w).v101; }).join(' '));
            }
        }
        var text = out.join('\n');
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).then(function () {
                if (statusEl) statusEl.textContent = 'Copied ' + lines.length + ' lines for f' + state.currentFolio + '.';
            }).catch(function () {
                if (statusEl) statusEl.textContent = 'Clipboard permission blocked by browser.';
            });
        } else if (statusEl) {
            statusEl.textContent = 'Clipboard API unavailable in this context.';
        }
    }

    function bindEvents() {
        var evaInput = document.getElementById('transEvaInput');
        if (evaInput) {
            evaInput.addEventListener('input', function (ev) {
                setQuery(ev.target.value, false);
            });
        }

        var btnSpace = document.getElementById('transBtnSpace');
        if (btnSpace) {
            btnSpace.addEventListener('click', function () {
                setQuery(state.query + ' ', true);
            });
        }

        var btnBack = document.getElementById('transBtnBackspace');
        if (btnBack) {
            btnBack.addEventListener('click', function () {
                setQuery(state.query.slice(0, -1), true);
            });
        }

        var btnClear = document.getElementById('transBtnClear');
        if (btnClear) {
            btnClear.addEventListener('click', function () {
                setQuery('', true);
            });
        }

        var sel = document.getElementById('transFolioSelect');
        if (sel) {
            sel.addEventListener('change', function (ev) {
                selectFolio(ev.target.value);
            });
        }

        var prevBtn = document.getElementById('transBtnPrevFolio');
        if (prevBtn) {
            prevBtn.addEventListener('click', function () {
                stepFolio(-1);
            });
        }

        var nextBtn = document.getElementById('transBtnNextFolio');
        if (nextBtn) {
            nextBtn.addEventListener('click', function () {
                stepFolio(1);
            });
        }

        var copyBtn = document.getElementById('transBtnCopyFolio');
        if (copyBtn) {
            copyBtn.addEventListener('click', copyCurrentFolio);
        }

        var quickBtns = document.querySelectorAll('[data-quick-folio]');
        for (var q = 0; q < quickBtns.length; q++) {
            quickBtns[q].addEventListener('click', function (ev) {
                selectFolio(ev.currentTarget.getAttribute('data-quick-folio') || '1r');
            });
        }

        var toggleMap = [
            { id: 'transToggleEva', key: 'eva' },
            { id: 'transToggleCurrier', key: 'currier' },
            { id: 'transToggleFsg', key: 'fsg' },
            { id: 'transToggleV101', key: 'v101' }
        ];
        for (var t = 0; t < toggleMap.length; t++) {
            (function (entry) {
                var cb = document.getElementById(entry.id);
                if (cb) {
                    cb.addEventListener('change', function () {
                        state.schemes[entry.key] = Boolean(cb.checked);
                        renderFolioLines();
                    });
                }
            })(toggleMap[t]);
        }
    }

    function readInitialUrlParams() {
        try {
            var params = new URLSearchParams(window.location.search || '');
            var f = params.get('folio') || params.get('f');
            var q = params.get('q');
            if (q) state.query = q;
            return f ? normalizeFolioKey(f) : '1r';
        } catch (e) {
            return '1r';
        }
    }

    function loadDatasets(initialFolio) {
        Promise.all([
            fetch('data/transcription_data.json').then(function (r) { return r.json(); }),
            fetch('data/lexicon_data.json').then(function (r) { return r.json(); }),
            fetch('data/folio_images.json').then(function (r) { return r.json(); })
        ]).then(function (results) {
            state.transcriptions = results[0] || {};
            state.lexicon = Array.isArray(results[1]) ? results[1] : [];
            state.folioImages = results[2] || {};

            for (var i = 0; i < state.lexicon.length; i++) {
                var row = state.lexicon[i];
                if (row && row.w) {
                    state.lexiconByWord[row.w] = row;
                }
            }

            var keySet = {};
            var tKeys = Object.keys(state.transcriptions);
            for (var j = 0; j < tKeys.length; j++) {
                keySet[tKeys[j]] = true;
            }
            if (!keySet['116v'] && state.folioImages['116v']) {
                keySet['116v'] = true;
            }
            state.folioKeys = Object.keys(keySet).sort(compareFolioKeys);

            var badge = document.getElementById('transCorpusBadge');
            if (badge) {
                badge.textContent = tKeys.length + ' Folios · ' + state.lexicon.length.toLocaleString() + ' Lexicon Types';
            }

            renderFolioDropdown();
            selectFolio(initialFolio);
            setQuery(state.query, true);
        }).catch(function () {
            var host = document.getElementById('transLinesContainer');
            if (host) {
                host.innerHTML = '<div class="trans-preview-fallback">Failed to load corpus JSON datasets from <code>data/</code>.</div>';
            }
        });
    }

    function initPage() {
        renderKeyboard();
        renderAlphabetKeyTable();
        bindEvents();
        var initialFolio = readInitialUrlParams();
        setQuery(state.query, true);
        loadDatasets(initialFolio);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPage);
    } else {
        initPage();
    }
})();
