/* THE MECHANICAL VOYNICH - SECTION XI: STATISTICAL & CRYPTANALYTIC LAB */
(function () {
    'use strict';

    var SVG_NS = 'http://www.w3.org/2000/svg';

    var SECTION_DEFS = [
        { key: 'Herbal', label: 'Herbal' },
        { key: 'Balneological', label: 'Balneological' },
        { key: 'Zodiac_Astronomical', label: 'Zodiac / Astro' },
        { key: 'Pharmaceutical', label: 'Pharmaceutical' },
        { key: 'Recipe_Stars', label: 'Recipe Stars' },
        { key: 'Rosettes_Cosmological', label: 'Rosettes' }
    ];

    var LITERATURE_MODELS = [
        {
            name: 'Circa Instans (Medieval Latin Prose)',
            h1: '4.05 – 4.20',
            h2: '3.40 – 3.85',
            meanLen: '5.6 – 6.2',
            hapax: '~45 – 55%',
            adjRep: '<0.05% (near-zero doubling); low word-edge MI',
            verdict: 'Natural prose baseline: high h2 rejects unencrypted Latin.'
        },
        {
            name: 'Medieval Northern Italian Herbal Prose',
            h1: '4.00 – 4.18',
            h2: '3.45 – 3.90',
            meanLen: '5.1 – 5.8',
            hapax: '~48 – 56%',
            adjRep: '<0.08%; negative word-length lag-1 (-0.16)',
            verdict: 'Natural Romance baseline: fails h2 and positive length autocorrelation.'
        },
        {
            name: 'Rugg Cardan Grille (2004 Combinatorial Hoax)',
            h1: '3.80 – 4.00',
            h2: '2.00 – 2.40 (tuned)',
            meanLen: '4.8 – 5.5',
            hapax: 'Table-dependent',
            adjRep: 'Uncorrelated draws; fails cross-section triad coherence',
            verdict: 'Mimics low h2 locally; fails joint four-signature profile and anchor triads.'
        },
        {
            name: 'Greshko (2025) Naibbe Cipher (DOI 10.1080/01611194.2025.2566408)',
            h1: '3.86 +/- 0.01 (EVA)',
            h2: '2.00 +/- 0.01 (EVA)',
            meanLen: '~5.23 glyphs',
            hapax: '~41% – 50%',
            adjRep: '0.44x shuffled baseline; edge MI ~0.002 bits (memoryless draws)',
            verdict: 'Matches H1/h2; under-produces hapax (~41% vs ~71%) and lacks cross-boundary MI.'
        }
    ];

    var state = {
        scope: 'Full Corpus',
        lexicon: [],
        lexMap: {},
        transcription: {},
        jaccardMatrix: null,
        activeMetrics: null,
        selectedWord: null,
        selectedLenBin: null
    };

    function determineSection(folioId) {
        if (!folioId) return 'Unknown';
        var s = String(folioId).toLowerCase();
        if (s.charAt(0) === 'f') s = s.slice(1);
        var digits = '';
        for (var i = 0; i < s.length; i++) {
            var ch = s.charAt(i);
            if (ch >= '0' && ch <= '9') {
                digits += ch;
            } else {
                break;
            }
        }
        if (!digits) return 'Unknown';
        var num = parseInt(digits, 10);
        if (num >= 1 && num <= 66) return 'Herbal';
        if (num >= 67 && num <= 74) return 'Zodiac_Astronomical';
        if (num >= 75 && num <= 84) return 'Balneological';
        if (num >= 85 && num <= 86) return 'Rosettes_Cosmological';
        if (num >= 87 && num <= 102) return 'Pharmaceutical';
        if (num >= 103 && num <= 116) return 'Recipe_Stars';
        return 'Unknown';
    }

    function formatInt(n) {
        return Number(n || 0).toLocaleString('en-US');
    }

    function formatFixed(val, digits) {
        return Number(val || 0).toFixed(digits);
    }

    function createSvgEl(tag, attrs, textVal) {
        var el = document.createElementNS(SVG_NS, tag);
        if (attrs) {
            for (var k in attrs) {
                if (Object.prototype.hasOwnProperty.call(attrs, k)) {
                    el.setAttribute(k, String(attrs[k]));
                }
            }
        }
        if (textVal !== undefined && textVal !== null) {
            el.textContent = String(textVal);
        }
        return el;
    }

    function clearEl(el) {
        while (el && el.firstChild) {
            el.removeChild(el.firstChild);
        }
    }

    function computeMetricsForScope(scopeName) {
        var tokens = [];
        var freqMap = Object.create(null);
        var folioSetsPerWord = Object.create(null);
        var charCounts = Object.create(null);
        var bigramCounts = Object.create(null);
        var prevCounts = Object.create(null);
        var lenBins = new Array(12).fill(0);
        var totalChars = 0;
        var totalBigrams = 0;
        var adjPairs = 0;
        var adjRepeats = 0;
        var repExamples = Object.create(null);
        var folioCount = 0;
        var lineCount = 0;

        var folioKeys = Object.keys(state.transcription);
        for (var fkIdx = 0; fkIdx < folioKeys.length; fkIdx++) {
            var fk = folioKeys[fkIdx];
            if (scopeName !== 'Full Corpus' && determineSection(fk) !== scopeName) {
                continue;
            }
            folioCount += 1;
            var lines = state.transcription[fk] || [];
            for (var lIdx = 0; lIdx < lines.length; lIdx++) {
                lineCount += 1;
                var lineObj = lines[lIdx];
                var words = (lineObj && lineObj.words) ? lineObj.words : [];
                var lineNum = (lineObj && lineObj.line !== undefined) ? lineObj.line : (lIdx + 1);

                for (var wIdx = 0; wIdx < words.length; wIdx++) {
                    var w = words[wIdx];
                    if (!w) continue;
                    tokens.push(w);
                    freqMap[w] = (freqMap[w] || 0) + 1;

                    if (!folioSetsPerWord[w]) folioSetsPerWord[w] = Object.create(null);
                    folioSetsPerWord[w][fk] = true;

                    var wLen = w.length;
                    totalChars += wLen;
                    var binIdx = wLen >= 12 ? 11 : Math.max(0, wLen - 1);
                    lenBins[binIdx] += 1;

                    for (var cIdx = 0; cIdx < wLen; cIdx++) {
                        var ch = w.charAt(cIdx);
                        charCounts[ch] = (charCounts[ch] || 0) + 1;
                        if (cIdx > 0) {
                            var prev = w.charAt(cIdx - 1);
                            var bgKey = prev + '\u0000' + ch;
                            bigramCounts[bgKey] = (bigramCounts[bgKey] || 0) + 1;
                            prevCounts[prev] = (prevCounts[prev] || 0) + 1;
                            totalBigrams += 1;
                        }
                    }

                    if (wIdx + 1 < words.length && words[wIdx + 1] !== undefined) {
                        adjPairs += 1;
                        if (w === words[wIdx + 1]) {
                            adjRepeats += 1;
                            if (!repExamples[w]) {
                                repExamples[w] = { word: w, count: 0, citations: [] };
                            }
                            repExamples[w].count += 1;
                            if (repExamples[w].citations.length < 4) {
                                repExamples[w].citations.push('f' + fk + ':' + lineNum);
                            }
                        }
                    }
                }
            }
        }

        var N = tokens.length;
        var wordKeys = Object.keys(freqMap);
        var V = wordKeys.length;
        var ttr = N > 0 ? (V / N) : 0;
        var meanLen = N > 0 ? (totalChars / N) : 0;

        var hapax = 0;
        var ranked = [];
        var activeAnchors = 0;
        var activeTriads = 0;

        for (var i = 0; i < wordKeys.length; i++) {
            var word = wordKeys[i];
            var freq = freqMap[word];
            if (freq === 1) hapax += 1;
            var lexEntry = state.lexMap[word] || null;
            if (lexEntry) {
                if (lexEntry.a) activeAnchors += 1;
                if (lexEntry.t) activeTriads += 1;
            }
            var scopeFolios = Object.keys(folioSetsPerWord[word]);
            ranked.push({
                word: word,
                freq: freq,
                scopeFolios: scopeFolios.length,
                sampleFolios: scopeFolios.slice(0, 6),
                corpusFreq: lexEntry ? lexEntry.f : freq,
                corpusFolios: lexEntry ? lexEntry.n : scopeFolios.length,
                isAnchor: lexEntry ? Boolean(lexEntry.a) : false,
                isTriad: lexEntry ? Boolean(lexEntry.t) : false,
                sections: lexEntry && lexEntry.s ? lexEntry.s : []
            });
        }

        ranked.sort(function (a, b) {
            if (b.freq !== a.freq) return b.freq - a.freq;
            return a.word < b.word ? -1 : (a.word > b.word ? 1 : 0);
        });
        for (var rIdx = 0; rIdx < ranked.length; rIdx++) {
            ranked[rIdx].rank = rIdx + 1;
        }

        var h1 = 0;
        var chKeys = Object.keys(charCounts);
        for (var ci = 0; ci < chKeys.length; ci++) {
            var pChar = charCounts[chKeys[ci]] / totalChars;
            if (pChar > 0) {
                h1 -= pChar * (Math.log(pChar) / Math.LN2);
            }
        }

        var h2 = 0;
        var bgKeys = Object.keys(bigramCounts);
        for (var bi = 0; bi < bgKeys.length; bi++) {
            var bk = bgKeys[bi];
            var sep = bk.indexOf('\u0000');
            var prevChar = bk.slice(0, sep);
            var bgCnt = bigramCounts[bk];
            var pJoint = bgCnt / totalBigrams;
            var pCond = bgCnt / prevCounts[prevChar];
            if (pJoint > 0 && pCond > 0) {
                h2 -= pJoint * (Math.log(pCond) / Math.LN2);
            }
        }

        var sumX = 0;
        var sumY = 0;
        for (var zi = 0; zi < ranked.length; zi++) {
            var lx = Math.log(ranked[zi].rank) / Math.LN10;
            var ly = Math.log(ranked[zi].freq) / Math.LN10;
            sumX += lx;
            sumY += ly;
        }
        var meanX = V > 0 ? sumX / V : 0;
        var meanY = V > 0 ? sumY / V : 0;
        var covXY = 0;
        var varX = 0;
        for (var zj = 0; zj < ranked.length; zj++) {
            var dx = (Math.log(ranked[zj].rank) / Math.LN10) - meanX;
            var dy = (Math.log(ranked[zj].freq) / Math.LN10) - meanY;
            covXY += dx * dy;
            varX += dx * dx;
        }
        var zipfSlope = varX > 0 ? (covXY / varX) : 0;

        var repList = Object.keys(repExamples).map(function (k) {
            return repExamples[k];
        }).sort(function (a, b) {
            if (b.count !== a.count) return b.count - a.count;
            return a.word < b.word ? -1 : 1;
        });

        var band46 = lenBins[3] + lenBins[4] + lenBins[5];

        return {
            scope: scopeName,
            folioCount: folioCount,
            lineCount: lineCount,
            N: N,
            V: V,
            ttr: ttr,
            hapax: hapax,
            hapaxPct: V > 0 ? (100 * hapax / V) : 0,
            meanLen: meanLen,
            h1: h1,
            h2: h2,
            adjPairs: adjPairs,
            adjRepeats: adjRepeats,
            adjRepPct: adjPairs > 0 ? (100 * adjRepeats / adjPairs) : 0,
            repExamples: repList,
            activeAnchors: activeAnchors,
            activeTriads: activeTriads,
            lenBins: lenBins,
            band46Pct: N > 0 ? (100 * band46 / N) : 0,
            ranked: ranked,
            zipfSlope: zipfSlope,
            zipfMeanX: meanX,
            zipfMeanY: meanY
        };
    }

    function computeJaccardMatrix() {
        var sets = {};
        for (var si = 0; si < SECTION_DEFS.length; si++) {
            sets[SECTION_DEFS[si].key] = Object.create(null);
        }
        for (var i = 0; i < state.lexicon.length; i++) {
            var item = state.lexicon[i];
            if (!item || !item.w || !item.s) continue;
            for (var j = 0; j < item.s.length; j++) {
                var sec = item.s[j];
                if (sets[sec]) {
                    sets[sec][item.w] = true;
                }
            }
        }
        var sizes = {};
        var wordsBySec = {};
        for (var sk = 0; sk < SECTION_DEFS.length; sk++) {
            var key = SECTION_DEFS[sk].key;
            wordsBySec[key] = Object.keys(sets[key]);
            sizes[key] = wordsBySec[key].length;
        }

        var rows = [];
        for (var r = 0; r < SECTION_DEFS.length; r++) {
            var rowSec = SECTION_DEFS[r];
            var cells = [];
            for (var c = 0; c < SECTION_DEFS.length; c++) {
                var colSec = SECTION_DEFS[c];
                if (r === c) {
                    cells.push({ shared: sizes[rowSec.key], union: sizes[rowSec.key], jaccard: 100.0, diag: true });
                } else {
                    var shared = 0;
                    var wList = wordsBySec[rowSec.key];
                    var targetSet = sets[colSec.key];
                    for (var wi = 0; wi < wList.length; wi++) {
                        if (targetSet[wList[wi]]) shared += 1;
                    }
                    var union = sizes[rowSec.key] + sizes[colSec.key] - shared;
                    var jaccard = union > 0 ? (100.0 * shared / union) : 0;
                    cells.push({ shared: shared, union: union, jaccard: jaccard, diag: false });
                }
            }
            rows.push({ section: rowSec, totalTypes: sizes[rowSec.key], cells: cells });
        }
        return rows;
    }

    function updateKpis(m) {
        document.getElementById('kpiTokens').textContent = formatInt(m.N);
        document.getElementById('kpiTokensSub').textContent =
            formatInt(m.folioCount) + ' folios · ' + formatInt(m.lineCount) + ' transcribed lines';

        document.getElementById('kpiTypes').textContent = formatInt(m.V);
        document.getElementById('kpiTypesSub').textContent =
            'Distinct EVA word types in ' + m.scope;

        document.getElementById('kpiTtr').textContent =
            formatFixed(m.ttr, 4) + ' (' + formatFixed(m.ttr * 100, 1) + '%)';
        document.getElementById('kpiHapaxSub').textContent =
            'Hapax f=1: ' + formatInt(m.hapax) + ' types (' + formatFixed(m.hapaxPct, 1) + '% of V)';

        document.getElementById('kpiMeanLen').textContent = formatFixed(m.meanLen, 2) + ' chars';
        document.getElementById('kpiMeanLenSub').textContent =
            '4–6 glyph core captures ' + formatFixed(m.band46Pct, 1) + '% of tokens';

        document.getElementById('kpiH1').textContent = formatFixed(m.h1, 3) + ' bits';
        document.getElementById('kpiH1Sub').textContent =
            'Unigram EVA character entropy';

        document.getElementById('kpiH2').textContent = formatFixed(m.h2, 3) + ' bits';
        document.getElementById('kpiH2Sub').textContent =
            'Within-word H(c_i | c_{i-1}) vs ~3.5–4.2 natural prose';

        document.getElementById('kpiAdjRep').textContent =
            formatFixed(m.adjRepPct, 2) + '%';
        document.getElementById('kpiAdjRepSub').textContent =
            formatInt(m.adjRepeats) + ' / ' + formatInt(m.adjPairs) + ' adjacent within-line pairs';

        document.getElementById('kpiAnchors').textContent =
            formatInt(m.activeTriads) + ' / ' + formatInt(m.activeAnchors);
        document.getElementById('kpiAnchorsSub').textContent =
            'Triad coordinates / anchor types present';
    }

    function updateTokenInspector(item, totalN) {
        if (!item) return;
        state.selectedWord = item.word;
        var wordEl = document.getElementById('inspTokenWord');
        var badgeEl = document.getElementById('inspTokenBadge');
        var metaEl = document.getElementById('inspTokenMeta');

        wordEl.textContent = '#' + item.rank + ' · ' + item.word;
        if (item.isAnchor && item.isTriad) {
            badgeEl.textContent = 'Anchor + Triad Coordinate';
            badgeEl.className = 'stats-pill stats-pill-verdigris';
        } else if (item.isTriad) {
            badgeEl.textContent = 'Triad Coordinate';
            badgeEl.className = 'stats-pill stats-pill-azurite';
        } else if (item.isAnchor) {
            badgeEl.textContent = 'Anchor Token';
            badgeEl.className = 'stats-pill stats-pill-ochre';
        } else {
            badgeEl.textContent = 'Lexicon Token';
            badgeEl.className = 'stats-pill';
        }

        var pct = totalN > 0 ? (100 * item.freq / totalN) : 0;
        var foliosPreview = item.sampleFolios.map(function (f) { return 'f' + f; }).join(', ');
        metaEl.textContent =
            'Scope freq: ' + formatInt(item.freq) + ' (' + formatFixed(pct, 2) + '% of N) across ' +
            formatInt(item.scopeFolios) + ' folios' +
            (foliosPreview ? ' [' + foliosPreview + (item.scopeFolios > 6 ? ', ...' : '') + ']' : '') +
            ' | Full corpus freq: ' + formatInt(item.corpusFreq) + ' across ' + formatInt(item.corpusFolios) + ' folios.';

        var chips = document.querySelectorAll('#statsTopChips .stats-token-chip');
        for (var i = 0; i < chips.length; i++) {
            chips[i].classList.toggle('stats-active', chips[i].getAttribute('data-word') === item.word);
        }
        var pts = document.querySelectorAll('#statsZipfSvg .stats-zipf-pt');
        for (var j = 0; j < pts.length; j++) {
            pts[j].classList.toggle('stats-is-selected', pts[j].getAttribute('data-word') === item.word);
        }
    }

    function renderZipfPlot(m) {
        var svg = document.getElementById('statsZipfSvg');
        var chipsHost = document.getElementById('statsTopChips');
        var slopePill = document.getElementById('statsZipfSlopePill');
        clearEl(svg);
        clearEl(chipsHost);

        slopePill.textContent = 'OLS alpha = ' + formatFixed(Math.abs(m.zipfSlope), 3) + ' (slope ' + formatFixed(m.zipfSlope, 3) + ')';

        if (!m.ranked.length) return;

        var W = 640;
        var H = 360;
        var pad = { left: 56, right: 24, top: 24, bottom: 48 };
        var plotW = W - pad.left - pad.right;
        var plotH = H - pad.top - pad.bottom;

        var maxLogX = Math.max(2.5, Math.ceil((Math.log(m.V) / Math.LN10) * 10) / 10);
        var maxFreq = m.ranked[0].freq;
        var maxLogY = Math.max(2.0, Math.ceil((Math.log(maxFreq) / Math.LN10) * 10) / 10);

        function mapX(lx) {
            return pad.left + (lx / maxLogX) * plotW;
        }
        function mapY(ly) {
            return pad.top + plotH - (ly / maxLogY) * plotH;
        }

        svg.appendChild(createSvgEl('rect', {
            x: pad.left, y: pad.top, width: plotW, height: plotH,
            fill: '#FAF6EE', stroke: '#CEBFA4', 'stroke-width': 1
        }));

        for (var gx = 0; gx <= Math.floor(maxLogX); gx++) {
            var xPos = mapX(gx);
            svg.appendChild(createSvgEl('line', {
                x1: xPos, y1: pad.top, x2: xPos, y2: pad.top + plotH,
                stroke: '#E8DEC9', 'stroke-width': 1
            }));
            svg.appendChild(createSvgEl('text', {
                x: xPos, y: pad.top + plotH + 16, 'text-anchor': 'middle',
                fill: '#584C3E', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10
            }, '10^' + gx + ' (' + Math.pow(10, gx) + ')'));
        }

        for (var gy = 0; gy <= Math.floor(maxLogY); gy++) {
            var yPos = mapY(gy);
            svg.appendChild(createSvgEl('line', {
                x1: pad.left, y1: yPos, x2: pad.left + plotW, y2: yPos,
                stroke: '#E8DEC9', 'stroke-width': 1
            }));
            svg.appendChild(createSvgEl('text', {
                x: pad.left - 8, y: yPos + 3, 'text-anchor': 'end',
                fill: '#584C3E', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10
            }, String(Math.pow(10, gy))));
        }

        var cRef = m.zipfMeanY + m.zipfMeanX;
        var xStart = Math.max(0, cRef - maxLogY);
        var xEnd = Math.min(maxLogX, cRef);
        if (xEnd > xStart) {
            svg.appendChild(createSvgEl('line', {
                x1: mapX(xStart).toFixed(1),
                y1: mapY(cRef - xStart).toFixed(1),
                x2: mapX(xEnd).toFixed(1),
                y2: mapY(cRef - xEnd).toFixed(1),
                stroke: '#8B261D',
                'stroke-width': 1.8,
                'stroke-dasharray': '6 4'
            }));
        }

        var selectedIdxMap = Object.create(null);
        for (var topI = 0; topI < Math.min(80, m.ranked.length); topI++) {
            selectedIdxMap[topI] = true;
        }
        var tailSteps = 160;
        for (var ts = 0; ts <= tailSteps; ts++) {
            var rFloat = Math.pow(m.V, ts / tailSteps);
            var idx = Math.min(m.ranked.length - 1, Math.max(0, Math.round(rFloat) - 1));
            selectedIdxMap[idx] = true;
        }
        selectedIdxMap[m.ranked.length - 1] = true;

        var sampleIndices = Object.keys(selectedIdxMap).map(function (k) {
            return parseInt(k, 10);
        }).sort(function (a, b) { return a - b; });

        var polyPts = [];
        for (var pi = 0; pi < sampleIndices.length; pi++) {
            var it = m.ranked[sampleIndices[pi]];
            var px = mapX(Math.log(it.rank) / Math.LN10);
            var py = mapY(Math.log(it.freq) / Math.LN10);
            polyPts.push(px.toFixed(1) + ',' + py.toFixed(1));
        }
        svg.appendChild(createSvgEl('polyline', {
            points: polyPts.join(' '),
            fill: 'none',
            stroke: '#24476B',
            'stroke-width': 2
        }));

        for (var ci = 0; ci < sampleIndices.length; ci++) {
            var item = m.ranked[sampleIndices[ci]];
            var cx = mapX(Math.log(item.rank) / Math.LN10);
            var cy = mapY(Math.log(item.freq) / Math.LN10);
            var fillCol = item.isTriad ? '#2B5942' : '#24476B';
            var radius = item.rank <= 20 ? 4.2 : 2.8;
            var circle = createSvgEl('circle', {
                cx: cx.toFixed(1),
                cy: cy.toFixed(1),
                r: radius,
                fill: fillCol,
                opacity: item.rank <= 20 ? '0.95' : '0.72',
                'class': 'stats-zipf-pt',
                'data-word': item.word
            });
            (function (tokObj) {
                circle.addEventListener('mouseenter', function () {
                    updateTokenInspector(tokObj, m.N);
                });
                circle.addEventListener('click', function () {
                    updateTokenInspector(tokObj, m.N);
                });
            })(item);
            svg.appendChild(circle);
        }

        svg.appendChild(createSvgEl('text', {
            x: pad.left + plotW / 2, y: H - 10, 'text-anchor': 'middle',
            fill: '#1E1914', 'font-family': 'Cinzel, serif', 'font-size': 11, 'font-weight': 700
        }, 'Log10 Rank (r)'));

        svg.appendChild(createSvgEl('text', {
            x: 16, y: pad.top + plotH / 2,
            transform: 'rotate(-90 16 ' + (pad.top + plotH / 2) + ')',
            'text-anchor': 'middle', fill: '#1E1914',
            'font-family': 'Cinzel, serif', 'font-size': 11, 'font-weight': 700
        }, 'Frequency f(r)'));

        svg.appendChild(createSvgEl('line', {
            x1: pad.left + plotW - 185, y1: pad.top + 16,
            x2: pad.left + plotW - 160, y2: pad.top + 16,
            stroke: '#24476B', 'stroke-width': 2.2
        }));
        svg.appendChild(createSvgEl('text', {
            x: pad.left + plotW - 154, y: pad.top + 20,
            fill: '#1E1914', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10
        }, 'Observed MS 408'));

        svg.appendChild(createSvgEl('line', {
            x1: pad.left + plotW - 185, y1: pad.top + 33,
            x2: pad.left + plotW - 160, y2: pad.top + 33,
            stroke: '#8B261D', 'stroke-width': 1.8, 'stroke-dasharray': '5 3'
        }));
        svg.appendChild(createSvgEl('text', {
            x: pad.left + plotW - 154, y: pad.top + 37,
            fill: '#8B261D', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10
        }, 'Zipf Slope -1.00'));

        var chipLimit = Math.min(18, m.ranked.length);
        for (var chIdx = 0; chIdx < chipLimit; chIdx++) {
            var topTok = m.ranked[chIdx];
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'stats-token-chip';
            btn.setAttribute('data-word', topTok.word);
            btn.textContent = '#' + topTok.rank + ' ' + topTok.word + ' (' + topTok.freq + ')';
            (function (tokObj) {
                btn.addEventListener('click', function () {
                    updateTokenInspector(tokObj, m.N);
                });
            })(topTok);
            chipsHost.appendChild(btn);
        }

        updateTokenInspector(m.ranked[0], m.N);
    }

    function updateLenInspector(binIdx, count, totalN) {
        state.selectedLenBin = binIdx;
        var label = binIdx === 11 ? '12+ EVA Glyphs' : ((binIdx + 1) + ' EVA Glyphs');
        var pct = totalN > 0 ? (100 * count / totalN) : 0;
        document.getElementById('inspLenLabel').textContent = 'Length Bin: ' + label;
        document.getElementById('inspLenBadge').textContent = formatFixed(pct, 2) + '% of N';
        document.getElementById('inspLenMeta').textContent =
            formatInt(count) + ' running tokens out of ' + formatInt(totalN) + ' (' + formatFixed(pct, 2) + '%)' +
            (binIdx >= 3 && binIdx <= 5 ? ' — inside the modal 4–6 EVA character peak.' : '.');

        var bars = document.querySelectorAll('#statsLenSvg .stats-len-bar');
        for (var i = 0; i < bars.length; i++) {
            bars[i].classList.toggle('stats-is-selected', parseInt(bars[i].getAttribute('data-bin'), 10) === binIdx);
        }
    }

    function renderLengthHistogram(m) {
        var svg = document.getElementById('statsLenSvg');
        var bandPill = document.getElementById('statsLenBandPill');
        clearEl(svg);
        bandPill.textContent = '4–6 glyph share: ' + formatFixed(m.band46Pct, 1) + '%';

        var W = 640;
        var H = 360;
        var pad = { left: 56, right: 20, top: 24, bottom: 48 };
        var plotW = W - pad.left - pad.right;
        var plotH = H - pad.top - pad.bottom;

        var maxCnt = 1;
        for (var i = 0; i < m.lenBins.length; i++) {
            if (m.lenBins[i] > maxCnt) maxCnt = m.lenBins[i];
        }
        var yMax = Math.ceil(maxCnt * 1.15);

        svg.appendChild(createSvgEl('rect', {
            x: pad.left, y: pad.top, width: plotW, height: plotH,
            fill: '#FAF6EE', stroke: '#CEBFA4', 'stroke-width': 1
        }));

        var stepW = plotW / 12;
        var barW = stepW * 0.72;

        svg.appendChild(createSvgEl('rect', {
            x: (pad.left + stepW * 3).toFixed(1),
            y: pad.top,
            width: (stepW * 3).toFixed(1),
            height: plotH,
            fill: 'rgba(43, 89, 66, 0.09)'
        }));
        svg.appendChild(createSvgEl('text', {
            x: (pad.left + stepW * 4.5).toFixed(1),
            y: pad.top + 15,
            'text-anchor': 'middle',
            fill: '#2B5942',
            'font-family': 'Cinzel, serif',
            'font-size': 10,
            'font-weight': 700
        }, 'Modal Core (4–6)'));

        for (var t = 0; t <= 4; t++) {
            var val = Math.round((yMax * t) / 4);
            var ty = pad.top + plotH - (t / 4) * plotH;
            svg.appendChild(createSvgEl('line', {
                x1: pad.left, y1: ty.toFixed(1), x2: pad.left + plotW, y2: ty.toFixed(1),
                stroke: '#E8DEC9', 'stroke-width': 1
            }));
            svg.appendChild(createSvgEl('text', {
                x: pad.left - 8, y: (ty + 3).toFixed(1), 'text-anchor': 'end',
                fill: '#584C3E', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10
            }, formatInt(val)));
        }

        var peakIdx = 4;
        var peakVal = -1;
        for (var b = 0; b < m.lenBins.length; b++) {
            var cnt = m.lenBins[b];
            if (cnt > peakVal) {
                peakVal = cnt;
                peakIdx = b;
            }
            var barH = yMax > 0 ? (cnt / yMax) * plotH : 0;
            var bx = pad.left + b * stepW + (stepW - barW) / 2;
            var by = pad.top + plotH - barH;
            var isCore = (b >= 3 && b <= 5);
            var barFill = isCore ? '#2B5942' : '#8C6321';

            var rect = createSvgEl('rect', {
                x: bx.toFixed(1),
                y: by.toFixed(1),
                width: barW.toFixed(1),
                height: Math.max(1, barH).toFixed(1),
                rx: 2,
                fill: barFill,
                'class': 'stats-len-bar',
                'data-bin': b
            });
            (function (bIdx, bCnt) {
                rect.addEventListener('mouseenter', function () {
                    updateLenInspector(bIdx, bCnt, m.N);
                });
                rect.addEventListener('click', function () {
                    updateLenInspector(bIdx, bCnt, m.N);
                });
            })(b, cnt);
            svg.appendChild(rect);

            var pctLabel = m.N > 0 ? formatFixed(100 * cnt / m.N, 1) + '%' : '0%';
            if (cnt > 0) {
                svg.appendChild(createSvgEl('text', {
                    x: (bx + barW / 2).toFixed(1),
                    y: Math.max(pad.top + 26, by - 5).toFixed(1),
                    'text-anchor': 'middle',
                    fill: '#1E1914',
                    'font-family': 'JetBrains Mono, monospace',
                    'font-size': 9
                }, pctLabel));
            }

            var xLbl = b === 11 ? '12+' : String(b + 1);
            svg.appendChild(createSvgEl('text', {
                x: (bx + barW / 2).toFixed(1),
                y: pad.top + plotH + 16,
                'text-anchor': 'middle',
                fill: '#1E1914',
                'font-family': 'JetBrains Mono, monospace',
                'font-size': 10,
                'font-weight': isCore ? 700 : 400
            }, xLbl));
        }

        svg.appendChild(createSvgEl('text', {
            x: pad.left + plotW / 2, y: H - 10, 'text-anchor': 'middle',
            fill: '#1E1914', 'font-family': 'Cinzel, serif', 'font-size': 11, 'font-weight': 700
        }, 'Token Length (EVA Glyphs)'));

        svg.appendChild(createSvgEl('text', {
            x: 16, y: pad.top + plotH / 2,
            transform: 'rotate(-90 16 ' + (pad.top + plotH / 2) + ')',
            'text-anchor': 'middle', fill: '#1E1914',
            'font-family': 'Cinzel, serif', 'font-size': 11, 'font-weight': 700
        }, 'Running Token Count'));

        updateLenInspector(peakIdx, m.lenBins[peakIdx], m.N);
    }

    function renderRepetitions(m) {
        var host = document.getElementById('statsRepGrid');
        var badge = document.getElementById('statsRepBadge');
        clearEl(host);
        badge.textContent = formatInt(m.adjRepeats) + ' / ' + formatInt(m.adjPairs) + ' pairs (' + formatFixed(m.adjRepPct, 2) + '%)';

        if (!m.repExamples.length) {
            var empty = document.createElement('div');
            empty.className = 'stats-rep-item';
            empty.textContent = 'No adjacent exact-token repetitions observed in this scope.';
            host.appendChild(empty);
            return;
        }

        var maxShow = Math.min(12, m.repExamples.length);
        for (var i = 0; i < maxShow; i++) {
            var ex = m.repExamples[i];
            var card = document.createElement('div');
            card.className = 'stats-rep-item';

            var phrase = document.createElement('div');
            phrase.className = 'stats-rep-phrase';
            phrase.textContent = ex.word + ' ' + ex.word;

            var det = document.createElement('div');
            det.className = 'stats-rep-detail';
            det.textContent = formatInt(ex.count) + 'x within-line doubling · e.g. ' + ex.citations.join(', ');

            card.appendChild(phrase);
            card.appendChild(det);
            host.appendChild(card);
        }
    }

    function renderJaccardMatrix() {
        var headRow = document.getElementById('statsJaccardHead');
        var body = document.getElementById('statsJaccardBody');
        clearEl(headRow);
        clearEl(body);

        var rows = state.jaccardMatrix || [];
        var thCorner = document.createElement('th');
        thCorner.textContent = 'Section (V types)';
        headRow.appendChild(thCorner);

        for (var h = 0; h < rows.length; h++) {
            var th = document.createElement('th');
            th.textContent = rows[h].section.label;
            headRow.appendChild(th);
        }

        for (var r = 0; r < rows.length; r++) {
            var rowObj = rows[r];
            var tr = document.createElement('tr');
            var thRow = document.createElement('th');
            thRow.textContent = rowObj.section.label + ' (' + formatInt(rowObj.totalTypes) + ')';
            tr.appendChild(thRow);

            for (var c = 0; c < rowObj.cells.length; c++) {
                var cell = rowObj.cells[c];
                var td = document.createElement('td');
                td.className = 'stats-jaccard-cell' + (cell.diag ? ' stats-jaccard-diag' : '');
                if (!cell.diag) {
                    var alpha = Math.min(0.42, Math.max(0.04, cell.jaccard / 55));
                    td.style.backgroundColor = 'rgba(36, 71, 107, ' + alpha.toFixed(3) + ')';
                }
                var pctSpan = document.createElement('span');
                pctSpan.className = 'stats-jaccard-pct';
                pctSpan.textContent = formatFixed(cell.jaccard, 1) + '%';

                var cntSpan = document.createElement('span');
                cntSpan.className = 'stats-jaccard-cnt';
                cntSpan.textContent = formatInt(cell.shared) + ' shared';

                td.appendChild(pctSpan);
                td.appendChild(cntSpan);
                tr.appendChild(td);
            }
            body.appendChild(tr);
        }
    }

    function renderBenchmarkTable(m) {
        var tbody = document.getElementById('statsBenchmarkBody');
        var badge = document.getElementById('statsBenchScopeBadge');
        clearEl(tbody);
        badge.textContent = 'Active Row: ' + m.scope;

        var liveRow = {
            isLive: true,
            name: 'Beinecke MS 408 — ' + m.scope + ' (Live Computed)',
            h1: formatFixed(m.h1, 3),
            h2: formatFixed(m.h2, 3),
            meanLen: formatFixed(m.meanLen, 2) + ' glyphs',
            hapax: formatFixed(m.hapaxPct, 1) + '% (' + formatInt(m.hapax) + '/' + formatInt(m.V) + ')',
            adjRep: formatFixed(m.adjRepPct, 2) + '% (' + formatInt(m.adjRepeats) + ' pairs) · ' + formatInt(m.activeTriads) + ' triad types',
            verdict: 'Low h2, tight 4–6 glyph core, ~71% hapax plateau, and cross-section triad clustering.'
        };

        var allRows = [liveRow].concat(LITERATURE_MODELS);
        for (var i = 0; i < allRows.length; i++) {
            var row = allRows[i];
            var tr = document.createElement('tr');
            if (row.isLive) tr.className = 'stats-live-row';
            var cols = [row.name, row.h1, row.h2, row.meanLen, row.hapax, row.adjRep, row.verdict];
            for (var c = 0; c < cols.length; c++) {
                var td = document.createElement('td');
                if (c >= 1 && c <= 4) td.className = 'stats-mono';
                td.textContent = cols[c];
                tr.appendChild(td);
            }
            tbody.appendChild(tr);
        }
    }

    function applyScope(scopeName) {
        state.scope = scopeName;
        var btns = document.querySelectorAll('#statsScopeGroup .stats-scope-btn');
        for (var i = 0; i < btns.length; i++) {
            var isAct = btns[i].getAttribute('data-scope') === scopeName;
            btns[i].classList.toggle('stats-active', isAct);
            btns[i].setAttribute('aria-pressed', isAct ? 'true' : 'false');
        }
        var m = computeMetricsForScope(scopeName);
        state.activeMetrics = m;
        updateKpis(m);
        renderZipfPlot(m);
        renderLengthHistogram(m);
        renderRepetitions(m);
        renderBenchmarkTable(m);
    }

    function triggerBlobDownload(filename, mimeType, content) {
        var blob = new Blob([content], { type: mimeType });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.setTimeout(function () {
            URL.revokeObjectURL(url);
        }, 1000);
    }

    function exportLiveCsv() {
        var scopes = ['Full Corpus'].concat(SECTION_DEFS.map(function (s) { return s.key; }));
        var lines = [
            'scope,folios,lines,N_tokens,V_types,TTR,hapax_count,hapax_pct,mean_word_len,H1_bits,h2_bits,adj_repeats,adj_pairs,adj_rep_pct,zipf_ols_slope,active_anchors,active_triads'
        ];
        for (var i = 0; i < scopes.length; i++) {
            var m = scopes[i] === state.scope && state.activeMetrics ? state.activeMetrics : computeMetricsForScope(scopes[i]);
            lines.push([
                '"' + m.scope + '"',
                m.folioCount,
                m.lineCount,
                m.N,
                m.V,
                m.ttr.toFixed(6),
                m.hapax,
                m.hapaxPct.toFixed(4),
                m.meanLen.toFixed(4),
                m.h1.toFixed(6),
                m.h2.toFixed(6),
                m.adjRepeats,
                m.adjPairs,
                m.adjRepPct.toFixed(4),
                m.zipfSlope.toFixed(6),
                m.activeAnchors,
                m.activeTriads
            ].join(','));
        }
        triggerBlobDownload('voynich_live_metrics_' + state.scope.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '.csv', 'text/csv;charset=utf-8', lines.join('\n'));
    }

    function exportLiveJson() {
        var scopes = ['Full Corpus'].concat(SECTION_DEFS.map(function (s) { return s.key; }));
        var summaryByScope = {};
        for (var i = 0; i < scopes.length; i++) {
            var m = scopes[i] === state.scope && state.activeMetrics ? state.activeMetrics : computeMetricsForScope(scopes[i]);
            summaryByScope[m.scope] = {
                folios: m.folioCount,
                lines: m.lineCount,
                running_tokens_N: m.N,
                unique_types_V: m.V,
                type_token_ratio: Number(m.ttr.toFixed(6)),
                hapax_count: m.hapax,
                hapax_pct: Number(m.hapaxPct.toFixed(4)),
                mean_word_length: Number(m.meanLen.toFixed(4)),
                H1_bits_per_char: Number(m.h1.toFixed(6)),
                h2_conditional_bits_per_char: Number(m.h2.toFixed(6)),
                adjacent_repetitions: m.adjRepeats,
                adjacent_pairs: m.adjPairs,
                adjacent_repetition_pct: Number(m.adjRepPct.toFixed(4)),
                zipf_ols_slope: Number(m.zipfSlope.toFixed(6)),
                word_length_bins_1_to_12plus: m.lenBins,
                top_25_tokens: m.ranked.slice(0, 25).map(function (r) {
                    return { rank: r.rank, word: r.word, freq: r.freq, folios: r.scopeFolios, anchor: r.isAnchor, triad: r.isTriad };
                }),
                top_adjacent_repetitions: m.repExamples.slice(0, 15)
            };
        }
        var payload = {
            source_files: ['data/lexicon_data.json', 'data/transcription_data.json'],
            active_scope: state.scope,
            generated_utc: new Date().toISOString(),
            scope_metrics: summaryByScope,
            section_jaccard_matrix: (state.jaccardMatrix || []).map(function (row) {
                return {
                    section: row.section.key,
                    total_types: row.totalTypes,
                    overlaps: row.cells.map(function (cell, idx) {
                        return {
                            target_section: SECTION_DEFS[idx].key,
                            shared_types: cell.shared,
                            jaccard_pct: Number(cell.jaccard.toFixed(3))
                        };
                    })
                };
            })
        };
        triggerBlobDownload('voynich_live_summary_' + state.scope.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '.json', 'application/json;charset=utf-8', JSON.stringify(payload, null, 2));
    }

    function bindEvents() {
        var scopeBtns = document.querySelectorAll('#statsScopeGroup .stats-scope-btn');
        for (var i = 0; i < scopeBtns.length; i++) {
            scopeBtns[i].addEventListener('click', function () {
                if (!state.lexicon.length) return;
                applyScope(this.getAttribute('data-scope'));
            });
        }
        document.getElementById('statsExportCsvBtn').addEventListener('click', exportLiveCsv);
        document.getElementById('statsExportJsonBtn').addEventListener('click', exportLiveJson);
    }

    function init() {
        bindEvents();
        var statusEl = document.getElementById('statsLoadStatus');

        Promise.all([
            fetch('data/lexicon_data.json').then(function (r) {
                if (!r.ok) throw new Error('HTTP ' + r.status + ' loading data/lexicon_data.json');
                return r.json();
            }),
            fetch('data/transcription_data.json').then(function (r) {
                if (!r.ok) throw new Error('HTTP ' + r.status + ' loading data/transcription_data.json');
                return r.json();
            })
        ]).then(function (results) {
            state.lexicon = Array.isArray(results[0]) ? results[0] : [];
            state.transcription = results[1] && typeof results[1] === 'object' ? results[1] : {};

            for (var i = 0; i < state.lexicon.length; i++) {
                var item = state.lexicon[i];
                if (item && item.w) {
                    state.lexMap[item.w] = item;
                }
            }

            state.jaccardMatrix = computeJaccardMatrix();
            renderJaccardMatrix();
            applyScope('Full Corpus');

            document.getElementById('statsExportCsvBtn').disabled = false;
            document.getElementById('statsExportJsonBtn').disabled = false;

            statusEl.className = 'stats-status-pill';
            statusEl.textContent = 'Loaded ' + formatInt(state.lexicon.length) + ' lexicon types · ' +
                formatInt(Object.keys(state.transcription).length) + ' folios';
        }).catch(function (err) {
            statusEl.className = 'stats-status-pill stats-is-error';
            statusEl.textContent = 'Dataset load error: ' + (err && err.message ? err.message : String(err));
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
