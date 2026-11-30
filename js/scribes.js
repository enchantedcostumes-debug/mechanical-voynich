/* THE MECHANICAL VOYNICH - SECTION X: PALEOGRAPHY & 5-SCRIBE WORKBENCH */
(function () {
    'use strict';

    var SCRIBE_CATALOG = [
        {
            id: 'scribe1',
            label: 'Scribe 1',
            role: 'Currier A Herbal & Pharma A',
            cssClass: 'scribes-hand-1',
            pillClass: 'scribes-pill-a',
            habit: 'Terminal -m/-n backward stroke reaches back to the penultimate minim; upright, evenly spaced fine nib.'
        },
        {
            id: 'scribe2',
            label: 'Scribe 2',
            role: 'Currier B Herbal B, Balneological & Rosettes',
            cssClass: 'scribes-hand-2',
            pillClass: 'scribes-pill-b',
            habit: 'Terminal -m/-n backstroke stops short, barely clearing the final minim; hurried rightward tilt and tall gallows.'
        },
        {
            id: 'scribe3',
            label: 'Scribe 3',
            role: 'Q20 Starred Recipes & Q8/Pharma Transitions',
            cssClass: 'scribes-hand-3',
            pillClass: 'scribes-pill-verdigris',
            habit: 'Terminal -m/-n curves sharply back on itself nearly touching the top of the final minim; dense recipe columns.'
        },
        {
            id: 'scribe4',
            label: 'Scribe 4',
            role: 'Q9-Q12 Astronomical & Zodiac Wheels',
            cssClass: 'scribes-hand-4',
            pillClass: 'scribes-pill-mixed',
            habit: 'Tall terminal -m/-n ascender with slight curvature; radial label inscriptions around zodiac and lunar wheels.'
        },
        {
            id: 'scribe5',
            label: 'Scribe 5',
            role: 'Herbal B Bifolium Cluster (f41-f48 / Q7-Q8)',
            cssClass: 'scribes-hand-5',
            pillClass: 'scribes-pill-cochineal',
            habit: 'Long, low finial on -m finishing above the penultimate minim; isolated bifolia interleaved inside Herbal quires.'
        }
    ];

    var HERBAL_B_SCRIBE2 = {
        '26r': true, '26v': true, '31r': true, '31v': true,
        '33r': true, '33v': true, '34r': true, '34v': true,
        '39r': true, '39v': true, '40r': true, '40v': true,
        '43r': true, '43v': true, '46r': true, '46v': true
    };

    var HERBAL_B_SCRIBE5 = {
        '41r': true, '41v': true, '48r': true, '48v': true,
        '50r': true, '50v': true, '55r': true, '55v': true,
        '57r': true, '65v': true
    };

    var SCRIBE3_FOLIOS = {
        '66r': true, '66v': true,
        '94r': true, '94v': true,
        '95r1': true, '95r2': true, '95v1': true, '95v2': true
    };

    var UNASSIGNED_FOLIOS = {
        '57v': true, '65r': true
    };

    var SLOT_CHARS = [
        { ch: 'o', role: 'Core vowel / prefix', cls: 'core' },
        { ch: 'y', role: 'Terminal & prefix marker', cls: 'terminal' },
        { ch: 'd', role: 'Dental stem / prefix', cls: 'core' },
        { ch: 'c', role: 'Bench / ligature onset', cls: 'core' },
        { ch: 'q', role: 'Prefix onset (qo-)', cls: 'gallows' },
        { ch: 'k', role: 'Gallows (single-leg loop)', cls: 'gallows' },
        { ch: 't', role: 'Gallows (high crossbar)', cls: 'gallows' },
        { ch: 'p', role: 'Gallows (double-stem)', cls: 'gallows' },
        { ch: 'f', role: 'Gallows (flared plume)', cls: 'gallows' },
        { ch: 's', role: 'Sibilant / line-initial', cls: 'core' },
        { ch: 'l', role: 'Liquid / suffix coda', cls: 'core' },
        { ch: 'a', role: 'Medial vowel nucleus', cls: 'core' },
        { ch: 'm', role: 'Line-final terminal', cls: 'terminal' },
        { ch: 'n', role: 'Line-final minim coda', cls: 'terminal' }
    ];

    var SPECIMENS = [
        {
            id: 'k',
            glyph: 'k',
            category: 'gallows',
            catLabel: 'Simple Gallows',
            name: 'EVA k (Tall Looped Gallows)',
            marker: 'Single vertical ascender with upper closed loop and descending right leg.',
            scribeNote: 'Scribe 1 forms a compact teardrop upper loop; Scribe 2 elongates the right leg across the baseline.',
            svgPaths: [
                { d: 'M38,76 L38,24 C38,14 54,14 54,26 C54,36 38,38 38,38 C52,40 62,54 62,76', stroke: '#8B261D', width: 3.2 },
                { d: 'M18,76 L82,76', stroke: '#CEBFA4', width: 1.2, dash: '3,3' }
            ]
        },
        {
            id: 't',
            glyph: 't',
            category: 'gallows',
            catLabel: 'Simple Gallows',
            name: 'EVA t (Crossed Gallows)',
            marker: 'Two bowed legs converging under an elevated crossbar with left-to-right finial flare.',
            scribeNote: 'Scribe 4 uses a wide flattened crossbar in Zodiac labels; Scribe 3 tilts the right leg steeply.',
            svgPaths: [
                { d: 'M36,76 C36,48 40,26 48,18 C56,26 60,48 62,76', stroke: '#8B261D', width: 3.2 },
                { d: 'M26,22 C40,16 60,16 74,22', stroke: '#24476B', width: 3.0 },
                { d: 'M18,76 L82,76', stroke: '#CEBFA4', width: 1.2, dash: '3,3' }
            ]
        },
        {
            id: 'p',
            glyph: 'p',
            category: 'gallows',
            catLabel: 'Simple Gallows',
            name: 'EVA p (Double-Post Gallows)',
            marker: 'Twin upright stems crowned by a heavy closed oval loop on the upper left shoulder.',
            scribeNote: 'Strongly line-initial (~7.4% of line-start tokens vs ~0.5% medial); marks paragraph starts.',
            svgPaths: [
                { d: 'M34,76 L34,26 C34,15 52,15 52,26 C52,36 34,37 34,37', stroke: '#8B261D', width: 3.2 },
                { d: 'M52,26 C60,34 62,54 62,76', stroke: '#8B261D', width: 3.2 },
                { d: 'M18,76 L82,76', stroke: '#CEBFA4', width: 1.2, dash: '3,3' }
            ]
        },
        {
            id: 'f',
            glyph: 'f',
            category: 'gallows',
            catLabel: 'Simple Gallows',
            name: 'EVA f (Plumed Gallows)',
            marker: 'Single tall stem topped by an open S-curved plume sweeping rightward over adjacent glyphs.',
            scribeNote: 'Rarest simple gallows; concentrated at paragraph openings in Herbal and Recipe sections.',
            svgPaths: [
                { d: 'M42,76 L42,26 C42,16 56,14 68,20 C73,23 76,20 74,14', stroke: '#8B261D', width: 3.2 },
                { d: 'M30,36 L58,36', stroke: '#24476B', width: 2.6 },
                { d: 'M18,76 L82,76', stroke: '#CEBFA4', width: 1.2, dash: '3,3' }
            ]
        },
        {
            id: 'ckh',
            glyph: 'ckh',
            category: 'bench_gallows',
            catLabel: 'Bench-Gallows',
            name: 'EVA ckh (Pedestal k-Ligature)',
            marker: 'Gallows k seated directly inside a horizontal two-pronged bench cradle at mid-height.',
            scribeNote: 'Bench baseline hook distinguishes Scribe 1 (crisp angular cradle) from Scribe 2 (rounded bowl).',
            svgPaths: [
                { d: 'M20,62 C26,74 74,74 80,62', stroke: '#2B5942', width: 3.0 },
                { d: 'M24,52 L44,52 M56,52 L76,52', stroke: '#2B5942', width: 2.4 },
                { d: 'M44,68 L44,22 C44,13 58,13 58,24 C58,34 44,36 44,36 C56,40 62,52 62,68', stroke: '#8B261D', width: 3.0 }
            ]
        },
        {
            id: 'cth',
            glyph: 'cth',
            category: 'bench_gallows',
            catLabel: 'Bench-Gallows',
            name: 'EVA cth (Pedestal t-Ligature)',
            marker: 'Crossed gallows t anchored within an overarching bench seat with twin lateral spurs.',
            scribeNote: 'High frequency in Herbal A (Scribe 1) inside plant-label prefixes such as cthor and cthy.',
            svgPaths: [
                { d: 'M20,62 C26,74 74,74 80,62', stroke: '#2B5942', width: 3.0 },
                { d: 'M42,68 C42,44 45,24 50,18 C55,24 58,44 58,68', stroke: '#8B261D', width: 3.0 },
                { d: 'M30,22 C44,16 58,16 70,22', stroke: '#24476B', width: 2.8 }
            ]
        },
        {
            id: 'cph',
            glyph: 'cph',
            category: 'bench_gallows',
            catLabel: 'Bench-Gallows',
            name: 'EVA cph (Pedestal p-Ligature)',
            marker: 'Double-stem gallows p nested inside a flared baseline bench bracket.',
            scribeNote: 'Used heavily in top-line rubricated headers where the bench bridges two stem columns.',
            svgPaths: [
                { d: 'M20,62 C26,74 74,74 80,62', stroke: '#2B5942', width: 3.0 },
                { d: 'M40,68 L40,24 C40,14 55,14 55,24 C55,34 40,34 40,34', stroke: '#8B261D', width: 3.0 },
                { d: 'M55,24 C61,34 62,50 62,68', stroke: '#8B261D', width: 3.0 }
            ]
        },
        {
            id: 'cfh',
            glyph: 'cfh',
            category: 'bench_gallows',
            catLabel: 'Bench-Gallows',
            name: 'EVA cfh (Pedestal f-Ligature)',
            marker: 'Plumed gallows f rising through an open bench cradle; rare compound ligature.',
            scribeNote: 'Diagnostic of careful multi-stroke pen lifts in Scribe 1 and Scribe 3 folios.',
            svgPaths: [
                { d: 'M20,62 C26,74 74,74 80,62', stroke: '#2B5942', width: 3.0 },
                { d: 'M46,68 L46,24 C46,15 58,13 70,19', stroke: '#8B261D', width: 3.0 },
                { d: 'M34,36 L60,36', stroke: '#24476B', width: 2.5 }
            ]
        },
        {
            id: 'ch',
            glyph: 'ch',
            category: 'bench',
            catLabel: 'Bench',
            name: 'EVA ch (Unplumed Bench)',
            marker: 'Two curved vertical strokes linked by an upper horizontal bar without overhead plume.',
            scribeNote: 'Currier B scribes (2 and 3) often connect ch into -chedy with a continuous baseline ligature.',
            svgPaths: [
                { d: 'M30,72 C28,50 32,42 42,42 L62,42 C70,42 72,54 70,72', stroke: '#2B5942', width: 3.4 },
                { d: 'M30,72 C42,76 58,76 70,72', stroke: '#2B5942', width: 2.2, dash: '4,2' }
            ]
        },
        {
            id: 'sh',
            glyph: 'sh',
            category: 'bench',
            catLabel: 'Bench',
            name: 'EVA sh (Plumed Bench)',
            marker: 'Bench ch bearing an upper curved plume sweeping above the left shoulder.',
            scribeNote: 'Scribe 1 starts the plume with a distinct pen touch; Scribe 2 sweeps it smoothly from the crossbar.',
            svgPaths: [
                { d: 'M30,72 C28,50 32,42 42,42 L62,42 C70,42 72,54 70,72', stroke: '#2B5942', width: 3.4 },
                { d: 'M36,42 C32,26 48,18 64,24', stroke: '#8C6321', width: 3.0 }
            ]
        },
        {
            id: 'g',
            glyph: 'g',
            category: 'rare',
            catLabel: 'Rare Glyph',
            name: 'EVA g (Marginal / Key Glyph)',
            marker: 'Curved hook with descending tail; appears sparsely in key columns and unusual clusters.',
            scribeNote: 'Documented in f49v/f66r vertical margin sequences and isolated botanical labels.',
            svgPaths: [
                { d: 'M62,32 C42,24 32,44 48,54 C58,60 62,46 62,32 L62,74 C62,84 44,86 34,78', stroke: '#6B3B5B', width: 3.2 }
            ]
        },
        {
            id: 'x',
            glyph: 'x',
            category: 'rare',
            catLabel: 'Rare Glyph',
            name: 'EVA x (Crossed / Marginal Symbol)',
            marker: 'Diagonal intersecting strokes; appears mostly in marginalia and rare ciphered tokens.',
            scribeNote: 'Occurs predominantly outside normal running prose, including f116v and f57v ring keys.',
            svgPaths: [
                { d: 'M30,30 L70,72 M70,30 L30,72', stroke: '#6B3B5B', width: 3.2 }
            ]
        },
        {
            id: 'z',
            glyph: 'z',
            category: 'rare',
            catLabel: 'Rare Glyph',
            name: 'EVA z (Hooked Rare Allograph)',
            marker: 'Stepped angular zigzag with short lower baseline spur.',
            scribeNote: 'Appears in marginalia and scattered label tokens; sometimes confused with damaged s or r.',
            svgPaths: [
                { d: 'M30,32 L68,32 L32,70 L72,70', stroke: '#6B3B5B', width: 3.2 }
            ]
        }
    ];

    var state = {
        activeFilter: 'all',
        slotScope: 'active',
        glyphFilter: 'all',
        selectedSpecimenId: 'k',
        searchQuery: '',
        sortBy: 'codex',
        loaded: false,
        loadError: '',
        folios: [],
        folioImages: {},
        previewKey: ''
    };

    function escapeHtml(val) {
        return String(val || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function parseFolioParts(folioKey) {
        var i = 0;
        while (i < folioKey.length && folioKey.charAt(i) >= '0' && folioKey.charAt(i) <= '9') {
            i += 1;
        }
        var num = i > 0 ? parseInt(folioKey.slice(0, i), 10) : 0;
        var rest = folioKey.slice(i);
        var side = rest.indexOf('v') !== -1 ? 1 : 0;
        var panel = 0;
        if (rest.length > 1) {
            var tail = parseInt(rest.slice(1), 10);
            if (!isNaN(tail)) panel = tail;
        }
        return { num: num, side: side, panel: panel };
    }

    function getQuireAndSection(folioKey, num) {
        if (num >= 1 && num <= 8) return { quire: 'Q1', section: 'Herbal' };
        if (num >= 9 && num <= 16) return { quire: 'Q2', section: 'Herbal' };
        if (num >= 17 && num <= 24) return { quire: 'Q3', section: 'Herbal' };
        if (num >= 25 && num <= 32) return { quire: 'Q4', section: 'Herbal' };
        if (num >= 33 && num <= 40) return { quire: 'Q5', section: 'Herbal' };
        if (num >= 41 && num <= 48) return { quire: 'Q6', section: 'Herbal' };
        if (num >= 49 && num <= 56) return { quire: 'Q7', section: 'Herbal' };
        if (num >= 57 && num <= 66) {
            if (folioKey === '57v') return { quire: 'Q8', section: 'Cosmological / Cryptic' };
            return { quire: 'Q8', section: 'Herbal' };
        }
        if (num >= 67 && num <= 68) return { quire: 'Q9', section: 'Astronomical' };
        if (num === 69 || folioKey.indexOf('70r') === 0) return { quire: 'Q10', section: 'Astronomical' };
        if (num >= 70 && num <= 73) return { quire: 'Q11-12', section: 'Zodiac' };
        if (num >= 75 && num <= 84) return { quire: 'Q13', section: 'Balneological' };
        if (num >= 85 && num <= 86) return { quire: 'Q14', section: 'Cosmological Rosettes' };
        if (num >= 87 && num <= 102) return { quire: 'Q15-17', section: 'Pharmaceutical' };
        if (num >= 103 && num <= 116) return { quire: 'Q18-20', section: 'Starred Recipes' };
        return { quire: 'Q?', section: 'Codex' };
    }

    function getDavisHand(folioKey, num) {
        if (UNASSIGNED_FOLIOS[folioKey]) {
            return { id: 'unassigned', label: 'Unassigned', isCosmo: folioKey === '57v' };
        }
        if (num >= 67 && num <= 73) {
            return { id: 'scribe4', label: 'Scribe 4', isCosmo: true };
        }
        if (num >= 75 && num <= 84) {
            return { id: 'scribe2', label: 'Scribe 2', isCosmo: false };
        }
        if (num >= 85 && num <= 86) {
            return { id: 'scribe2', label: 'Scribe 2', isCosmo: true };
        }
        if (num >= 103 && num <= 116) {
            return { id: 'scribe3', label: 'Scribe 3', isCosmo: false };
        }
        if (SCRIBE3_FOLIOS[folioKey]) {
            return { id: 'scribe3', label: 'Scribe 3', isCosmo: false };
        }
        if (HERBAL_B_SCRIBE5[folioKey]) {
            return { id: 'scribe5', label: 'Scribe 5', isCosmo: false };
        }
        if (HERBAL_B_SCRIBE2[folioKey]) {
            return { id: 'scribe2', label: 'Scribe 2', isCosmo: false };
        }
        return { id: 'scribe1', label: 'Scribe 1', isCosmo: false };
    }

    function classifyCurrier(qoRate, edyStrictRate, edyOrDyRate, tokenCount, isCosmo) {
        if (tokenCount < 10) {
            return { key: 'unclassified', label: 'Short / Fragment', pillCls: 'scribes-pill-mixed' };
        }
        if (edyStrictRate >= 0.025 || (edyOrDyRate >= 0.18 && qoRate >= 0.06)) {
            return { key: 'currier_b', label: 'Currier B', pillCls: 'scribes-pill-b' };
        }
        if (isCosmo && edyStrictRate < 0.025 && qoRate < 0.05) {
            return { key: 'currier_a', label: 'Currier A / Astro', pillCls: 'scribes-pill-mixed' };
        }
        if (edyStrictRate < 0.02 && edyOrDyRate < 0.15) {
            return { key: 'currier_a', label: 'Currier A', pillCls: 'scribes-pill-a' };
        }
        return { key: 'currier_a', label: 'Currier A (Transitional)', pillCls: 'scribes-pill-mixed' };
    }

    function analyzeCorpus(txData) {
        var keys = Object.keys(txData || {});
        keys.sort(function (a, b) {
            var pa = parseFolioParts(a);
            var pb = parseFolioParts(b);
            if (pa.num !== pb.num) return pa.num - pb.num;
            if (pa.side !== pb.side) return pa.side - pb.side;
            if (pa.panel !== pb.panel) return pa.panel - pb.panel;
            return a < b ? -1 : (a > b ? 1 : 0);
        });

        return keys.map(function (folioKey) {
            var rawLines = Array.isArray(txData[folioKey]) ? txData[folioKey] : [];
            var parts = parseFolioParts(folioKey);
            var qInfo = getQuireAndSection(folioKey, parts.num);
            var handInfo = getDavisHand(folioKey, parts.num);

            var tokenCount = 0;
            var charSum = 0;
            var qoCount = 0;
            var edyStrictCount = 0;
            var edyDyCount = 0;
            var iinCount = 0;
            var wordFreq = {};

            for (var li = 0; li < rawLines.length; li++) {
                var words = Array.isArray(rawLines[li].words) ? rawLines[li].words : [];
                for (var wi = 0; wi < words.length; wi++) {
                    var w = String(words[wi] || '').trim();
                    if (!w) continue;
                    tokenCount += 1;
                    charSum += w.length;
                    if (w.indexOf('qo') === 0) qoCount += 1;
                    if (w.length >= 3 && w.slice(-3) === 'edy') edyStrictCount += 1;
                    if ((w.length >= 3 && w.slice(-3) === 'edy') || (w.length >= 2 && w.slice(-2) === 'dy')) {
                        edyDyCount += 1;
                    }
                    if ((w.length >= 3 && w.slice(-3) === 'iin') || (w.length >= 2 && w.slice(-2) === 'in')) {
                        iinCount += 1;
                    }
                    wordFreq[w] = (wordFreq[w] || 0) + 1;
                }
            }

            var topWords = Object.keys(wordFreq)
                .sort(function (w1, w2) {
                    if (wordFreq[w2] !== wordFreq[w1]) return wordFreq[w2] - wordFreq[w1];
                    return w1 < w2 ? -1 : 1;
                })
                .slice(0, 3)
                .map(function (w) { return w + ' (' + wordFreq[w] + ')'; });

            var denom = tokenCount > 0 ? tokenCount : 1;
            var qoRate = qoCount / denom;
            var edyStrictRate = edyStrictCount / denom;
            var edyDyRate = edyDyCount / denom;
            var iinRate = iinCount / denom;
            var currier = classifyCurrier(qoRate, edyStrictRate, edyDyRate, tokenCount, handInfo.isCosmo);

            return {
                folioKey: folioKey,
                displayFolio: 'f' + folioKey,
                quire: qInfo.quire,
                section: qInfo.section,
                handId: handInfo.id,
                handLabel: handInfo.label,
                isCosmo: handInfo.isCosmo,
                currierKey: currier.key,
                currierLabel: currier.label,
                currierPill: currier.pillCls,
                lineCount: rawLines.length,
                tokenCount: tokenCount,
                charSum: charSum,
                qoCount: qoCount,
                edyDyCount: edyDyCount,
                iinCount: iinCount,
                qoRate: qoRate,
                edyDyRate: edyDyRate,
                iinRate: iinRate,
                topWords: topWords,
                lines: rawLines
            };
        });
    }

    function matchesFilter(folio, filterKey) {
        if (filterKey === 'all') return true;
        if (filterKey === 'scribe1' || filterKey === 'scribe2' || filterKey === 'scribe3' || filterKey === 'scribe4' || filterKey === 'scribe5') {
            return folio.handId === filterKey;
        }
        if (filterKey === 'currier_a') return folio.currierKey === 'currier_a';
        if (filterKey === 'currier_b') return folio.currierKey === 'currier_b';
        if (filterKey === 'unassigned_cosmo') {
            return folio.handId === 'unassigned' || folio.isCosmo;
        }
        return true;
    }

    function getFilteredFolios() {
        var q = state.searchQuery.trim().toLowerCase();
        var list = state.folios.filter(function (f) {
            if (!matchesFilter(f, state.activeFilter)) return false;
            if (!q) return true;
            var hay = (f.displayFolio + ' ' + f.folioKey + ' ' + f.section + ' ' + f.quire + ' ' + f.handLabel + ' ' + f.currierLabel + ' ' + f.topWords.join(' ')).toLowerCase();
            return hay.indexOf(q) !== -1;
        });

        if (state.sortBy === 'tokens_desc') {
            list.sort(function (a, b) { return b.tokenCount - a.tokenCount; });
        } else if (state.sortBy === 'qo_desc') {
            list.sort(function (a, b) { return b.qoRate - a.qoRate; });
        } else if (state.sortBy === 'edy_desc') {
            list.sort(function (a, b) { return b.edyDyRate - a.edyDyRate; });
        } else if (state.sortBy === 'iin_desc') {
            list.sort(function (a, b) { return b.iinRate - a.iinRate; });
        }
        return list;
    }

    function fmtPct(ratio) {
        return (ratio * 100).toFixed(1) + '%';
    }

    function renderStatusBanner() {
        var banner = document.getElementById('scribesStatusBanner');
        if (!banner) return;
        if (state.loadError) {
            banner.className = 'scribes-status-banner scribes-status-error';
            banner.textContent = state.loadError;
            return;
        }
        if (!state.loaded) {
            banner.className = 'scribes-status-banner';
            banner.textContent = 'Loading transcription corpus from data/transcription_data.json...';
            return;
        }
        var totalLines = 0;
        var totalTokens = 0;
        for (var i = 0; i < state.folios.length; i++) {
            totalLines += state.folios[i].lineCount;
            totalTokens += state.folios[i].tokenCount;
        }
        banner.className = 'scribes-status-banner scribes-status-ok';
        banner.innerHTML =
            '<span><strong>Verified Live Corpus:</strong> ' + state.folios.length + ' folios &middot; ' + totalLines.toLocaleString() + ' lines &middot; ' + totalTokens.toLocaleString() + ' EVA tokens computed from <code>data/transcription_data.json</code>.</span>' +
            '<span class="scribes-mono">Davis (2020) + Currier (1976)</span>';
    }

    function renderKpiCards() {
        var grid = document.getElementById('scribesKpiGrid');
        if (!grid) return;
        grid.innerHTML = '';

        if (!state.loaded) return;

        SCRIBE_CATALOG.forEach(function (sc) {
            var folios = 0;
            var lines = 0;
            var tokens = 0;
            var chars = 0;
            var qo = 0;
            var edy = 0;
            var iin = 0;

            for (var i = 0; i < state.folios.length; i++) {
                var f = state.folios[i];
                if (f.handId !== sc.id) continue;
                folios += 1;
                lines += f.lineCount;
                tokens += f.tokenCount;
                chars += f.charSum;
                qo += f.qoCount;
                edy += f.edyDyCount;
                iin += f.iinCount;
            }

            var d = tokens > 0 ? tokens : 1;
            var card = document.createElement('div');
            card.className = 'scribes-kpi-card ' + sc.cssClass + (state.activeFilter === sc.id ? ' scribes-kpi-active' : '');
            card.setAttribute('data-kpi-scribe', sc.id);
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.innerHTML =
                '<div class="scribes-kpi-head">' +
                '  <span class="scribes-kpi-title">' + escapeHtml(sc.label) + '</span>' +
                '  <span class="scribes-pill ' + sc.pillClass + '">' + folios + ' folios</span>' +
                '</div>' +
                '<div class="scribes-kpi-sub">' + escapeHtml(sc.role) + '</div>' +
                '<div class="scribes-kpi-metrics">' +
                '  <div><span class="scribes-kpi-metric-k">Lines / Tokens</span><span class="scribes-kpi-metric-v">' + lines.toLocaleString() + ' / ' + tokens.toLocaleString() + '</span></div>' +
                '  <div><span class="scribes-kpi-metric-k">Mean Length</span><span class="scribes-kpi-metric-v">' + (chars / d).toFixed(2) + ' ch</span></div>' +
                '  <div><span class="scribes-kpi-metric-k">qo- Prefix</span><span class="scribes-kpi-metric-v">' + fmtPct(qo / d) + '</span></div>' +
                '  <div><span class="scribes-kpi-metric-k">-edy/-dy · -in/-iin</span><span class="scribes-kpi-metric-v">' + fmtPct(edy / d) + ' · ' + fmtPct(iin / d) + '</span></div>' +
                '</div>';
            grid.appendChild(card);
        });
    }

    function renderFolioTable() {
        var tbody = document.getElementById('scribesFolioTableBody');
        var readout = document.getElementById('scribesTableCount');
        if (!tbody) return;
        tbody.innerHTML = '';

        if (!state.loaded) {
            if (readout) readout.textContent = state.loadError ? 'Corpus unavailable.' : 'Loading...';
            return;
        }

        var rows = getFilteredFolios();
        if (readout) {
            readout.textContent = 'Showing ' + rows.length + ' of ' + state.folios.length + ' folios';
        }

        if (rows.length === 0) {
            var emptyTr = document.createElement('tr');
            emptyTr.innerHTML = '<td colspan="8" class="scribes-top-words">No folios match the active filter and search query.</td>';
            tbody.appendChild(emptyTr);
            return;
        }

        for (var i = 0; i < rows.length; i++) {
            var f = rows[i];
            var tr = document.createElement('tr');
            var ratioNote = 'qo ' + fmtPct(f.qoRate) + ' · edy/dy ' + fmtPct(f.edyDyRate);
            var handBadge = f.isCosmo ? (f.handLabel + ' (Cosmo)') : f.handLabel;
            tr.innerHTML =
                '<td><a href="transcriptions.html?folio=' + encodeURIComponent(f.folioKey) + '" class="scribes-folio-link">' + escapeHtml(f.displayFolio) + '</a>' +
                '<button type="button" class="scribes-preview-btn" data-preview-folio="' + escapeHtml(f.folioKey) + '">Lines</button></td>' +
                '<td>' + escapeHtml(f.section) + '</td>' +
                '<td class="scribes-mono">' + escapeHtml(f.quire) + '</td>' +
                '<td><span class="scribes-pill">' + escapeHtml(handBadge) + '</span></td>' +
                '<td><span class="scribes-pill ' + f.currierPill + '">' + escapeHtml(f.currierLabel) + '</span> <span class="scribes-top-words">' + escapeHtml(ratioNote) + '</span></td>' +
                '<td class="scribes-mono">' + f.lineCount + '</td>' +
                '<td class="scribes-mono">' + f.tokenCount + '</td>' +
                '<td class="scribes-top-words">' + escapeHtml(f.topWords.join(', ')) + '</td>';
            tbody.appendChild(tr);
        }
    }

    function openPreview(folioKey) {
        var drawer = document.getElementById('scribesPreviewDrawer');
        var titleEl = document.getElementById('scribesPreviewTitle');
        var metaEl = document.getElementById('scribesPreviewMeta');
        var imgEl = document.getElementById('scribesPreviewImg');
        var imgNote = document.getElementById('scribesPreviewImgNote');
        var linesEl = document.getElementById('scribesPreviewLines');
        if (!drawer || !linesEl) return;

        var target = null;
        for (var i = 0; i < state.folios.length; i++) {
            if (state.folios[i].folioKey === folioKey) {
                target = state.folios[i];
                break;
            }
        }
        if (!target) return;

        state.previewKey = folioKey;
        drawer.classList.remove('scribes-hidden');
        if (titleEl) titleEl.textContent = target.displayFolio + ' · ' + target.quire + ' (' + target.section + ')';
        if (metaEl) metaEl.textContent = ' — ' + target.handLabel + ' · ' + target.currierLabel + ' · ' + target.lineCount + ' lines · ' + target.tokenCount + ' tokens';

        var imgUrl = state.folioImages[folioKey] || state.folioImages['f' + folioKey] || '';
        if (imgEl && imgNote) {
            if (imgUrl) {
                imgEl.src = imgUrl;
                imgEl.alt = 'Beinecke MS 408 ' + target.displayFolio;
                imgEl.style.display = 'block';
                imgNote.textContent = 'Yale Beinecke IIIF Facsimile (' + target.displayFolio + ')';
            } else {
                imgEl.removeAttribute('src');
                imgEl.style.display = 'none';
                imgNote.textContent = 'No individual IIIF URL mapped for panel key ' + folioKey + '.';
            }
        }

        linesEl.innerHTML = '';
        for (var li = 0; li < target.lines.length; li++) {
            var ln = target.lines[li];
            var words = Array.isArray(ln.words) ? ln.words.join(' ') : '';
            var row = document.createElement('div');
            row.className = 'scribes-preview-line';
            row.innerHTML = '<strong>L.' + escapeHtml(ln.line) + '</strong> ' + escapeHtml(words);
            linesEl.appendChild(row);
        }
    }

    function renderSlotGrammar() {
        var tbody = document.getElementById('scribesSlotTableBody');
        var summaryGrid = document.getElementById('scribesSlotSummaryGrid');
        if (!tbody || !summaryGrid) return;
        tbody.innerHTML = '';
        summaryGrid.innerHTML = '';

        if (!state.loaded) return;

        var scopeFolios = state.slotScope === 'all' ? state.folios : getFilteredFolios();
        var initCounts = {};
        var medCounts = {};
        var endCounts = {};
        var totalInit = 0;
        var totalMed = 0;
        var totalEnd = 0;

        for (var ci = 0; ci < SLOT_CHARS.length; ci++) {
            var ch = SLOT_CHARS[ci].ch;
            initCounts[ch] = 0;
            medCounts[ch] = 0;
            endCounts[ch] = 0;
        }

        for (var fi = 0; fi < scopeFolios.length; fi++) {
            var lines = scopeFolios[fi].lines;
            for (var li = 0; li < lines.length; li++) {
                var rawWords = Array.isArray(lines[li].words) ? lines[li].words : [];
                var cleanWords = [];
                for (var wi = 0; wi < rawWords.length; wi++) {
                    var tok = String(rawWords[wi] || '').trim();
                    if (tok) cleanWords.push(tok);
                }
                var n = cleanWords.length;
                for (var idx = 0; idx < n; idx++) {
                    var w = cleanWords[idx];
                    var fc = w.charAt(0);
                    var lc = w.charAt(w.length - 1);
                    if (idx === 0) {
                        totalInit += 1;
                        if (initCounts.hasOwnProperty(fc)) initCounts[fc] += 1;
                    } else {
                        totalMed += 1;
                        if (medCounts.hasOwnProperty(fc)) medCounts[fc] += 1;
                    }
                    if (idx === n - 1) {
                        totalEnd += 1;
                        if (endCounts.hasOwnProperty(lc)) endCounts[lc] += 1;
                    }
                }
            }
        }

        var dInit = totalInit > 0 ? totalInit : 1;
        var dMed = totalMed > 0 ? totalMed : 1;
        var dEnd = totalEnd > 0 ? totalEnd : 1;

        var gallowsInit = initCounts.k + initCounts.t + initCounts.p + initCounts.f;
        var gallowsMed = medCounts.k + medCounts.t + medCounts.p + medCounts.f;
        var termEnd = endCounts.y + endCounts.m + endCounts.n;

        summaryGrid.innerHTML =
            '<div class="scribes-slot-box"><div class="scribes-slot-k">Active Line Sample</div><div class="scribes-slot-v">' + totalInit.toLocaleString() + ' lines</div><div class="scribes-top-words">' + scopeFolios.length + ' folios · ' + totalMed.toLocaleString() + ' non-initial tokens</div></div>' +
            '<div class="scribes-slot-box"><div class="scribes-slot-k">Line-Initial Gallows (k,t,p,f)</div><div class="scribes-slot-v">' + fmtPct(gallowsInit / dInit) + '</div><div class="scribes-top-words">vs ' + fmtPct(gallowsMed / dMed) + ' line-medial start</div></div>' +
            '<div class="scribes-slot-box"><div class="scribes-slot-k">Line-Initial Prefix q-</div><div class="scribes-slot-v">' + fmtPct(initCounts.q / dInit) + '</div><div class="scribes-top-words">Line-final q: ' + fmtPct(endCounts.q / dEnd) + '</div></div>' +
            '<div class="scribes-slot-box"><div class="scribes-slot-k">Line-Final Codas (y, m, n)</div><div class="scribes-slot-v">' + fmtPct(termEnd / dEnd) + '</div><div class="scribes-top-words">m/n line-initial: ' + fmtPct((initCounts.m + initCounts.n) / dInit) + '</div></div>';

        for (var i = 0; i < SLOT_CHARS.length; i++) {
            var meta = SLOT_CHARS[i];
            var c = meta.ch;
            var ip = initCounts[c] / dInit;
            var mp = medCounts[c] / dMed;
            var ep = endCounts[c] / dEnd;

            var biasLabel = 'Balanced';
            if (ip > 0 && ep === 0) {
                biasLabel = 'Start-Locked (no final)';
            } else if (ep > 0 && ip === 0) {
                biasLabel = 'End-Locked (0% start)';
            } else if (ep > 0) {
                var ratio = ip / ep;
                biasLabel = ratio >= 1 ? (ratio.toFixed(1) + 'x start') : ((1 / ratio).toFixed(1) + 'x end');
            }

            var initMedRatio = mp > 0 ? ((ip / mp).toFixed(2) + 'x') : (ip > 0 ? 'Init-only' : '0.00x');
            var rowCls = meta.cls === 'gallows' ? 'scribes-row-gallows' : (meta.cls === 'terminal' ? 'scribes-row-terminal' : '');
            var barCls = meta.cls === 'gallows' ? 'scribes-bar-gallows' : (meta.cls === 'terminal' ? 'scribes-bar-final' : '');

            var tr = document.createElement('tr');
            if (rowCls) tr.className = rowCls;
            tr.innerHTML =
                '<td class="scribes-mono"><strong>' + escapeHtml(c) + '</strong></td>' +
                '<td>' + escapeHtml(meta.role) + '</td>' +
                '<td class="scribes-mono"><span class="scribes-bar-track"><span class="scribes-bar-fill ' + barCls + '" style="width:' + Math.min(100, (ip * 100 * 3.5)).toFixed(1) + '%"></span></span>' + (ip * 100).toFixed(2) + '% (' + initCounts[c] + ')</td>' +
                '<td class="scribes-mono">' + (mp * 100).toFixed(2) + '% (' + medCounts[c] + ')</td>' +
                '<td class="scribes-mono"><span class="scribes-bar-track"><span class="scribes-bar-fill scribes-bar-final" style="width:' + Math.min(100, (ep * 100 * 2.2)).toFixed(1) + '%"></span></span>' + (ep * 100).toFixed(2) + '% (' + endCounts[c] + ')</td>' +
                '<td class="scribes-mono">' + escapeHtml(biasLabel) + '</td>' +
                '<td class="scribes-mono">' + escapeHtml(initMedRatio) + '</td>';
            tbody.appendChild(tr);
        }
    }

    function buildSpecimenSvg(spec) {
        var ns = 'http://www.w3.org/2000/svg';
        var svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 100 90');
        svg.setAttribute('class', 'scribes-specimen-svg');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', spec.name);

        var guide = document.createElementNS(ns, 'line');
        guide.setAttribute('x1', '12');
        guide.setAttribute('y1', '72');
        guide.setAttribute('x2', '88');
        guide.setAttribute('y2', '72');
        guide.setAttribute('stroke', '#CEBFA4');
        guide.setAttribute('stroke-width', '1');
        svg.appendChild(guide);

        for (var i = 0; i < spec.svgPaths.length; i++) {
            var p = spec.svgPaths[i];
            var path = document.createElementNS(ns, 'path');
            path.setAttribute('d', p.d);
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', p.stroke);
            path.setAttribute('stroke-width', String(p.width));
            path.setAttribute('stroke-linecap', 'round');
            path.setAttribute('stroke-linejoin', 'round');
            if (p.dash) path.setAttribute('stroke-dasharray', p.dash);
            svg.appendChild(path);
        }
        return svg;
    }

    function renderSpecimens() {
        var grid = document.getElementById('scribesSpecimenGrid');
        var detail = document.getElementById('scribesSpecimenDetail');
        var habitsGrid = document.getElementById('scribesHandHabitsGrid');
        if (!grid || !detail) return;

        var filtered = SPECIMENS.filter(function (s) {
            return state.glyphFilter === 'all' || s.category === state.glyphFilter;
        });

        var selected = null;
        for (var i = 0; i < filtered.length; i++) {
            if (filtered[i].id === state.selectedSpecimenId) {
                selected = filtered[i];
                break;
            }
        }
        if (!selected && filtered.length > 0) {
            selected = filtered[0];
            state.selectedSpecimenId = selected.id;
        }

        grid.innerHTML = '';
        filtered.forEach(function (spec) {
            var card = document.createElement('div');
            card.className = 'scribes-specimen-card' + (spec.id === state.selectedSpecimenId ? ' scribes-specimen-active' : '');
            card.setAttribute('data-specimen-id', spec.id);
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');

            var head = document.createElement('div');
            head.className = 'scribes-specimen-head';
            head.innerHTML =
                '<span class="scribes-specimen-glyph">' + escapeHtml(spec.glyph) + '</span>' +
                '<span class="scribes-pill">' + escapeHtml(spec.catLabel) + '</span>';

            var svgBox = document.createElement('div');
            svgBox.className = 'scribes-specimen-svg-box';
            svgBox.appendChild(buildSpecimenSvg(spec));

            var title = document.createElement('div');
            title.className = 'scribes-kpi-title';
            title.textContent = spec.name;

            card.appendChild(head);
            card.appendChild(svgBox);
            card.appendChild(title);
            grid.appendChild(card);
        });

        if (selected) {
            detail.innerHTML =
                '<div class="scribes-kpi-head">' +
                '  <span class="scribes-kpi-title">' + escapeHtml(selected.name) + '</span>' +
                '  <span class="scribes-pill scribes-pill-rubric">EVA: ' + escapeHtml(selected.glyph) + '</span>' +
                '</div>' +
                '<p style="margin:0.25rem 0 0.35rem; color:var(--ink);"><strong>Paleographic Diagnostic:</strong> ' + escapeHtml(selected.marker) + '</p>' +
                '<p style="margin:0; color:var(--ink-muted);"><strong>5-Scribe Variation (Davis 2020):</strong> ' + escapeHtml(selected.scribeNote) + '</p>';
        }

        if (habitsGrid && habitsGrid.childElementCount === 0) {
            SCRIBE_CATALOG.forEach(function (sc) {
                var box = document.createElement('div');
                box.className = 'scribes-habit-box';
                box.innerHTML =
                    '<div class="scribes-kpi-head"><span class="scribes-kpi-title">' + escapeHtml(sc.label) + '</span><span class="scribes-pill ' + sc.pillClass + '">-m / -n finial</span></div>' +
                    '<div class="scribes-top-words">' + escapeHtml(sc.habit) + '</div>';
                habitsGrid.appendChild(box);
            });
        }
    }

    function setActiveButtons(containerId, attrName, activeValue) {
        var container = document.getElementById(containerId);
        if (!container) return;
        var btns = container.querySelectorAll('[' + attrName + ']');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('active', btns[i].getAttribute(attrName) === activeValue);
        }
    }

    function bindEvents() {
        var filterBar = document.getElementById('scribesFilterBar');
        if (filterBar) {
            filterBar.addEventListener('click', function (ev) {
                var btn = ev.target.closest('[data-scribe-filter]');
                if (!btn) return;
                state.activeFilter = btn.getAttribute('data-scribe-filter');
                setActiveButtons('scribesFilterBar', 'data-scribe-filter', state.activeFilter);
                renderKpiCards();
                renderFolioTable();
                renderSlotGrammar();
            });
        }

        var kpiGrid = document.getElementById('scribesKpiGrid');
        if (kpiGrid) {
            kpiGrid.addEventListener('click', function (ev) {
                var card = ev.target.closest('[data-kpi-scribe]');
                if (!card) return;
                var hand = card.getAttribute('data-kpi-scribe');
                state.activeFilter = state.activeFilter === hand ? 'all' : hand;
                setActiveButtons('scribesFilterBar', 'data-scribe-filter', state.activeFilter);
                renderKpiCards();
                renderFolioTable();
                renderSlotGrammar();
            });
            kpiGrid.addEventListener('keydown', function (ev) {
                if (ev.key === 'Enter' || ev.key === ' ') {
                    var card = ev.target.closest('[data-kpi-scribe]');
                    if (!card) return;
                    ev.preventDefault();
                    card.click();
                }
            });
        }

        var searchInput = document.getElementById('scribesSearchInput');
        if (searchInput) {
            searchInput.addEventListener('input', function (ev) {
                state.searchQuery = ev.target.value || '';
                renderFolioTable();
                renderSlotGrammar();
            });
        }

        var sortSelect = document.getElementById('scribesSortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', function (ev) {
                state.sortBy = ev.target.value || 'codex';
                renderFolioTable();
            });
        }

        var tableBody = document.getElementById('scribesFolioTableBody');
        if (tableBody) {
            tableBody.addEventListener('click', function (ev) {
                var btn = ev.target.closest('[data-preview-folio]');
                if (!btn) return;
                openPreview(btn.getAttribute('data-preview-folio'));
            });
        }

        var closeBtn = document.getElementById('scribesPreviewClose');
        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                var drawer = document.getElementById('scribesPreviewDrawer');
                if (drawer) drawer.classList.add('scribes-hidden');
            });
        }

        var slotBar = document.getElementById('scribesSlotScopeBar');
        if (slotBar) {
            slotBar.addEventListener('click', function (ev) {
                var btn = ev.target.closest('[data-slot-scope]');
                if (!btn) return;
                state.slotScope = btn.getAttribute('data-slot-scope');
                setActiveButtons('scribesSlotScopeBar', 'data-slot-scope', state.slotScope);
                renderSlotGrammar();
            });
        }

        var glyphBar = document.getElementById('scribesGlyphFilterBar');
        if (glyphBar) {
            glyphBar.addEventListener('click', function (ev) {
                var btn = ev.target.closest('[data-glyph-filter]');
                if (!btn) return;
                state.glyphFilter = btn.getAttribute('data-glyph-filter');
                setActiveButtons('scribesGlyphFilterBar', 'data-glyph-filter', state.glyphFilter);
                renderSpecimens();
            });
        }

        var specGrid = document.getElementById('scribesSpecimenGrid');
        if (specGrid) {
            specGrid.addEventListener('click', function (ev) {
                var card = ev.target.closest('[data-specimen-id]');
                if (!card) return;
                state.selectedSpecimenId = card.getAttribute('data-specimen-id');
                renderSpecimens();
            });
            specGrid.addEventListener('keydown', function (ev) {
                if (ev.key === 'Enter' || ev.key === ' ') {
                    var card = ev.target.closest('[data-specimen-id]');
                    if (!card) return;
                    ev.preventDefault();
                    card.click();
                }
            });
        }
    }

    function loadCorpus() {
        fetch('data/transcription_data.json')
            .then(function (resp) {
                if (!resp.ok) {
                    throw new Error('HTTP ' + resp.status + ' loading data/transcription_data.json');
                }
                return resp.json();
            })
            .then(function (txData) {
                if (!txData || typeof txData !== 'object' || Array.isArray(txData)) {
                    throw new Error('Invalid JSON structure in data/transcription_data.json');
                }
                state.folios = analyzeCorpus(txData);
                state.loaded = true;
                state.loadError = '';
                renderStatusBanner();
                renderKpiCards();
                renderFolioTable();
                renderSlotGrammar();
            })
            .catch(function (err) {
                state.loaded = false;
                state.loadError = 'Unable to load authentic transcription corpus (data/transcription_data.json): ' + (err && err.message ? err.message : 'fetch failed') + '. No synthetic fallback data is displayed.';
                renderStatusBanner();
                renderFolioTable();
                renderSlotGrammar();
            });

        fetch('data/folio_images.json')
            .then(function (resp) { return resp.ok ? resp.json() : {}; })
            .then(function (imgs) {
                if (imgs && typeof imgs === 'object') {
                    state.folioImages = imgs;
                }
            })
            .catch(function () {
                state.folioImages = {};
            });
    }

    function initScribesWorkbench() {
        bindEvents();
        renderStatusBanner();
        renderSpecimens();
        loadCorpus();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScribesWorkbench);
    } else {
        initScribesWorkbench();
    }
})();
