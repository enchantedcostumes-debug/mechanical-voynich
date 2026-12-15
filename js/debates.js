/* THE MECHANICAL VOYNICH - SECTION IX: SCHOLARLY DEBATES, CODICOLOGY & OPEN DATA */
(function () {
    'use strict';

    var QUIRES = [
        { q: 'Q1', folios: 'f1r-f8v', currier: 'A', hand: 'Hand 1', section: 'Herbal', missing: '' },
        { q: 'Q2', folios: 'f9r-f16v', currier: 'A', hand: 'Hand 1', section: 'Herbal (UV Sinapius / f17r script next)', missing: 'f12 missing (bifolium mate to f5)' },
        { q: 'Q3', folios: 'f17r-f24v', currier: 'A', hand: 'Hand 1', section: 'Herbal', missing: '' },
        { q: 'Q4', folios: 'f25r-f32v', currier: 'A / B', hand: 'Hand 1 & Hand 2', section: 'Herbal (f25v Bistorta Dragon)', missing: '' },
        { q: 'Q5', folios: 'f33r-f40v', currier: 'A / B', hand: 'Hand 1 & Hand 2', section: 'Herbal (f33v Oocephalus)', missing: '' },
        { q: 'Q6', folios: 'f41r-f48v', currier: 'A / B', hand: 'Hand 1 & Hand 2', section: 'Herbal', missing: '' },
        { q: 'Q7', folios: 'f49r-f56v', currier: 'A / B', hand: 'Hand 1 & Hand 2', section: 'Herbal (f49v 26-symbol key column)', missing: '' },
        { q: 'Q8', folios: 'f57r-f66v', currier: 'A / B', hand: 'Hand 1, 2 & 3', section: 'Herbal / Cryptic f57v / f66r', missing: 'f59-f64 lost (6 consecutive folios)' },
        { q: 'Q9', folios: 'f67r-f68v', currier: 'A', hand: 'Hand 4', section: 'Astronomical Wheels & Sun/Moon Faces', missing: '' },
        { q: 'Q10', folios: 'f69r-f70r', currier: 'A', hand: 'Hand 4', section: 'Astronomical Diagrams', missing: '' },
        { q: 'Q11-12', folios: 'f70v-f73v', currier: 'A', hand: 'Hand 4', section: 'Zodiac (Pisces through Sagittarius)', missing: 'f74 lost (Capricorn & Aquarius)' },
        { q: 'Q13', folios: 'f75r-f84v', currier: 'B', hand: 'Hand 2', section: 'Balneological Nymphs & Conduits', missing: '' },
        { q: 'Q14', folios: 'f85r-f86v', currier: 'B', hand: 'Hand 2', section: 'Nine-Rosette Cosmological Foldout', missing: '' },
        { q: 'Q15-17', folios: 'f87r-f102v', currier: 'A / B', hand: 'Hand 1 & Hand 5', section: 'Pharmaceutical Vessels & Roots', missing: 'f91-f92 & f97-f98 lost (4 folios)' },
        { q: 'Q18-20', folios: 'f103r-f116v', currier: 'B', hand: 'Hand 3', section: 'Starred Recipes (223) & f116v Marginalia', missing: 'f109-f110 lost (2 folios)' }
    ];

    var PROVENANCE = [
        {
            year: '1404 - 1438 CE',
            status: 'verified',
            badge: 'Verified Radiocarbon',
            title: 'Arizona AMS Calfskin Vellum Dating',
            detail: 'Accelerator mass spectrometry of four bifolios establishes skin slaughter at 1404-1438 CE (95% confidence), predating Columbus and modern hoax theories.'
        },
        {
            year: '2009 / 15th C.',
            status: 'verified',
            badge: 'Verified Chemistry',
            title: 'McCrone Associates Pigment & Iron-Gall Ink Assay',
            detail: 'Polarized light microscopy identifies authentic medieval iron-gall ink, synthetic copper-resinate green, azurite/ultramarine blue, red ochre/cinnabar, and bone white.'
        },
        {
            year: 'c. 1580 - 1608',
            status: 'verified',
            badge: 'Verified UV / Imperial',
            title: 'Emperor Rudolf II -> Jacobus Horcicky de Tepenecz (Sinapius)',
            detail: 'Multispectral UV imaging on f1r reveals the faded autograph "Jacobj a Tepenece" of Rudolf II imperial distilling physician Jacobus Sinapius (d. 1622).'
        },
        {
            year: '1639 & 1665',
            status: 'verified',
            badge: 'Verified Epistles',
            title: 'Georg Baresch & Johannes Marcus Marci to Athanasius Kircher',
            detail: 'Prague alchemist Baresch (1639) and Prague Rector Marci (1665) send the codex and surviving correspondence to Jesuit polymath Athanasius Kircher in Rome, noting Rudolf bought it for 600 ducats.'
        },
        {
            year: 'Myth Debunked',
            status: 'myth',
            badge: 'Refuted Attribution',
            title: 'Roger Bacon (d. 1292) & John Dee Conjecture',
            detail: 'Marci noted hearsay attributing it to Roger Bacon, which collapses against 1404-1438 radiocarbon dating (112+ years post-Bacon) and lack of primary Dee provenance.'
        },
        {
            year: '1912 - 1969',
            status: 'verified',
            badge: 'Verified Acquisition',
            title: 'Villa Mondragone -> Wilfrid Voynich -> H. P. Kraus -> Yale Beinecke (MS 408)',
            detail: 'Acquired at Jesuit college Villa Mondragone in Frascati (1912) by Wilfrid Voynich, inherited by Ethel Voynich, sold to dealer H. P. Kraus, and donated to Yale Beinecke Library in 1969.'
        }
    ];

    var HYPOTHESES = [
        {
            group: 'natural',
            name: 'Unencrypted Natural Language (e.g. Proto-Romance / Semitic)',
            zipf: 'Matches',
            zipfCls: 'verified',
            h2: 'Falsified (~2.1 vs 3.5-4.2 bits/char)',
            h2Cls: 'falsified',
            wordlen: 'Too binomial / rigid',
            wordlenCls: 'partial',
            position: 'Positional glyph locks unexplained',
            positionCls: 'falsified',
            currier: 'Currier A/B shift unexplained',
            currierCls: 'partial',
            verdict: 'Pure unencrypted European/Semitic orthography fails the ultra-low h2 conditional character entropy (~2.1 bits/char).'
        },
        {
            group: 'cipher',
            name: 'Monoalphabetic Substitution / Simple Cipher',
            zipf: 'Matches',
            zipfCls: 'verified',
            h2: 'Falsified (Preserves source ~3.8 bits/char)',
            h2Cls: 'falsified',
            wordlen: 'Follows source variance',
            wordlenCls: 'falsified',
            position: 'Cannot generate strict initial/medial/final slot syntax',
            positionCls: 'falsified',
            currier: 'Partial',
            currierCls: 'partial',
            verdict: 'Letter-for-letter substitution keeps source h2 entropy intact and cannot produce rigid Voynichese slot grammar.'
        },
        {
            group: 'shorthand',
            name: 'Tachygraphy / Vowel-Elided Abugida / Syllabary',
            zipf: 'Matches',
            zipfCls: 'verified',
            h2: 'Matches (Compressed onset-coda clusters)',
            h2Cls: 'verified',
            wordlen: 'Matches binomial curve',
            wordlenCls: 'verified',
            position: 'Matches slot syntax (gallows + bench)',
            positionCls: 'verified',
            currier: 'Reflects regional scribe or dialect mix',
            currierCls: 'verified',
            verdict: 'Strong candidate class for surface orthography, though alone it does not account for non-sequential herbal/astro linkage.'
        },
        {
            group: 'hoax',
            name: 'Combinatorial Hoax / Rugg Cardan Grille / Naibbe Cipher',
            zipf: 'Matches',
            zipfCls: 'verified',
            h2: 'Partial (Artificially tuned)',
            h2Cls: 'partial',
            wordlen: 'Matches via grille masks',
            wordlenCls: 'verified',
            position: 'Matches prefix-stem-suffix templates',
            positionCls: 'verified',
            currier: 'Fails authentic cross-section triad clustering',
            currierCls: 'falsified',
            verdict: 'Modern grille/dice ciphers mimic single-folio entropy yet fail when astronomical, botanical, and pharmaceutical folios share rare non-random anchor triads.'
        },
        {
            group: 'concordance',
            name: 'Mechanical Triadic Finding-Aid & Posology System (MS 408 Atlas)',
            zipf: 'Matches',
            zipfCls: 'verified',
            h2: 'Matches (Structured operational notation)',
            h2Cls: 'verified',
            wordlen: 'Matches compounded morphological tokens',
            wordlenCls: 'verified',
            position: 'Matches functional slot grammar',
            positionCls: 'verified',
            currier: 'Separates subject genres cleanly (A vs B)',
            currierCls: 'verified',
            verdict: 'Treats 294 recurring anchor tokens (78 full triads) as operational coordinates binding celestial timing, botanical simples, and 223 compounded recipes.'
        },
        {
            group: 'hoax',
            name: 'Timm & Schinner (2020) Self-Citation Generator (AX-44 & AX-46)',
            zipf: 'Matches',
            zipfCls: 'verified',
            h2: 'Falsified (3.218 vs 2.168 bits/char)',
            h2Cls: 'falsified',
            wordlen: 'Partial (+0.1042 Len_r1)',
            wordlenCls: 'partial',
            position: 'Falsified (0.86x y->q; 0.94x open gallows)',
            positionCls: 'falsified',
            currier: 'Falsified by LOFO/LOQO & stripping (Core MI climbs 1.79 -> 2.91)',
            currierCls: 'falsified',
            verdict: 'Local echo (1.88x lag-1, q=0.0001) accounts for half of Len_r1, yet stripping all W=20 d_L<=1 self-citations raises Core MI from 1.7869 to 2.9143 bits; scores 5/10 vs MS 408 10/10.'
        },
        {
            group: 'natural',
            name: 'Unencoded Abjad / Natural Prose Control (Hebrew & English, AX-46)',
            zipf: 'Matches',
            zipfCls: 'verified',
            h2: 'Falsified (3.608 Hebrew / 3.205 English vs 2.168)',
            h2Cls: 'falsified',
            wordlen: 'Falsified (-0.1347 English; +0.0523 Hebrew)',
            wordlenCls: 'falsified',
            position: 'Falsified (4.4% Hebrew 4-slot; 1.13x open gallows)',
            positionCls: 'falsified',
            currier: 'Core MI 8.62 (Hebrew) vs 1.79 MS 408',
            currierCls: 'falsified',
            verdict: 'Benchmarked on 42,000-token controls: Hebrew Abjad scores 4/10 (2/5 LA) and English prose/abjad score 3/10 (1/5 LA), vs MS 408 10/10 (5/5 LA).'
        },
        {
            group: 'codicology',
            name: 'Late Arbitrary "Heavy Painter" Hypothesis (AX-41 & AX-42)',
            zipf: 'N/A (Pigment)',
            zipfCls: 'partial',
            h2: 'Unimodal Sarle BC < 0.44 (Non-binary)',
            h2Cls: 'falsified',
            wordlen: 'Sheet match q = 0.0013 (Pre-binding)',
            wordlenCls: 'falsified',
            position: 'Tracks Davis 5 Scribes (eta^2 = 0.2486, q = 0.0005)',
            positionCls: 'falsified',
            currier: 'Paint-over-ink 73.17% in text bands',
            currierCls: 'verified',
            verdict: 'Refuted as a binary late overpainter across 176 SVGs: pigment metrics are unimodal (Sarle BC 0.2969-0.4316) and track original conjugate sheets and scribal workshops.'
        }
    ];

    var OPEN_DATASETS = [
        { file: 'data/atlas_data.json', name: 'atlas_data.json', kb: '578.3 KB', desc: '294 anchor tokens, 78 full triads, and cross-sectional astral/herbal/pharma mappings.' },
        { file: 'data/botanical_data.json', name: 'botanical_data.json', kb: '204.2 KB', desc: '131 herbal folios with morphological diagnoses, Mediterranean/Venetian attributions, and citations.' },
        { file: 'data/voynich_recipes.json', name: 'voynich_recipes.json', kb: '780.7 KB', desc: 'All 223 starred formulary entries (f103r-f116v) with length-normalized TF-IDF botanical resolution and toxicity audit.' },
        { file: 'data/lexicon_data.json', name: 'lexicon_data.json', kb: '1103.9 KB', desc: 'Full EVA token census with Currier A/B distribution and section frequencies.' },
        { file: 'data/transcription_data.json', name: 'transcription_data.json', kb: '454.2 KB', desc: 'Line-by-line parchment transcriptions mapped across Beinecke MS 408 folios.' },
        { file: 'data/voynich_dossiers_index.json', name: 'voynich_dossiers_index.json', kb: '211.0 KB', desc: 'Master index linking 276 botanical dossiers to Voynich candidate folios.' },
        { file: 'data/folio_dossier_map.json', name: 'folio_dossier_map.json', kb: '109.3 KB', desc: 'Folio-to-species cross-reference lookup table.' },
        { file: 'data/reverse_index.json', name: 'reverse_index.json', kb: '111.3 KB', desc: 'Reverse concordance mapping individual folios back to shared anchor tokens.' },
        { file: 'VOYNICH_ZODIAC_STAR_CENSUS.json', name: 'VOYNICH_ZODIAC_STAR_CENSUS.json', kb: '11.6 KB', desc: 'Astronomical star counts, nymph counts, and zodiac wheel structure census.' },
        { file: 'data/folio_images.json', name: 'folio_images.json', kb: '19.5 KB', desc: 'Canonical Yale Beinecke Library IIIF URLs for every surviving folio.' },
        { file: 'data/articles_data.json', name: 'articles_data.json', kb: '349.9 KB', desc: 'Complete compiled monograph chapters and empirical investigation papers.' },
        { file: 'data/research_json/VOYNICH_BATCH5A_OVERPAINTING_AUDIT.json', name: 'VOYNICH_BATCH5A_OVERPAINTING_AUDIT.json', kb: 'Batch 5A', desc: '176-SVG physical overpainting, mirror-transfer control, Sarle BC unimodality, and conjugate-sheet chronology (AX-41 to AX-43).' },
        { file: 'data/research_json/VOYNICH_BATCH5B_DEEP_MECHANISMS.json', name: 'VOYNICH_BATCH5B_DEEP_MECHANISMS.json', kb: 'Batch 5B', desc: 'LOFO/LOQO grammar vs Timm-Schinner, 53 Kober triplets, 10-invariant benchmark, <-> obstacle reflex, 26 weirdo @codes, and quire TSP (AX-44 to AX-48).' },
        { file: 'data/research_json/VOYNICH_BATCH5C_COMPLETE_VISUAL_INDEX.json', name: 'VOYNICH_BATCH5C_COMPLETE_VISUAL_INDEX.json', kb: 'Batch 5C', desc: '123 Herbal organ geometry correlations, 210-bather Q13 micro-pose audit, 201 SVGs, and 18/18 quire closure (AX-49 to AX-51).' },
        { file: 'data/research_json/zodiac_micro_census_complete_12.json', name: 'zodiac_micro_census_complete_12.json', kb: '12/12 Zodiac', desc: 'Complete 12/12 Zodiac panel census including Yale IIIF gatefolds f70v2, f72v2, and f72v3.' },
        { file: 'data/research_json/pharma_visual_census_complete_20.json', name: 'pharma_visual_census_complete_20.json', kb: '20/20 Pharma', desc: 'Complete 20/20 Pharmaceutical jar, lid, and root-row census including Yale IIIF gatefold f102v2.' },
        { file: 'data/research_json/q13_micro_pose_census.json', name: 'q13_micro_pose_census.json', kb: '210 Bathers', desc: 'Full 20/20 Q13 Balneological visual census tracking 210 bathers by posture, facing, and props.' }
    ];

    var state = {
        quireFilter: 'all',
        provFilter: 'all',
        hypFilter: 'all'
    };

    function renderQuires() {
        var host = document.getElementById('debatesQuireGrid');
        if (!host) return;
        var list = QUIRES.filter(function (q) {
            if (state.quireFilter === 'missing') return Boolean(q.missing);
            if (state.quireFilter === 'currier_a') return q.currier.indexOf('A') !== -1;
            if (state.quireFilter === 'currier_b') return q.currier.indexOf('B') !== -1;
            return true;
        });
        host.innerHTML = '';
        list.forEach(function (q) {
            var card = document.createElement('div');
            card.className = 'debates-quire-item' + (q.missing ? ' has-missing' : '');
            var missHtml = q.missing
                ? '<div style="margin-top:0.35rem; color:var(--rubric); font-weight:700; font-size:0.86rem;">Gap: ' + q.missing + '</div>'
                : '<div style="margin-top:0.35rem; color:var(--verdigris); font-size:0.84rem;">Intact bifolio sequence</div>';
            card.innerHTML =
                '<div class="debates-quire-head"><span>' + q.q + ' · ' + q.folios + '</span><span class="debates-pill azurite">' + q.currier + '</span></div>' +
                '<div style="color:var(--ink-muted); font-size:0.86rem;"><b>Scribe:</b> ' + q.hand + '</div>' +
                '<div style="color:var(--ink); font-size:0.9rem; margin-top:0.15rem;">' + q.section + '</div>' +
                missHtml;
            host.appendChild(card);
        });
    }

    function renderProvenance() {
        var host = document.getElementById('debatesTimeline');
        if (!host) return;
        var list = PROVENANCE.filter(function (p) {
            if (state.provFilter === 'all') return true;
            return p.status === state.provFilter;
        });
        host.innerHTML = '';
        list.forEach(function (p) {
            var item = document.createElement('div');
            item.className = 'debates-tl-item' + (p.status === 'myth' ? ' is-myth' : '');
            var badgeCls = p.status === 'myth' ? 'falsified' : 'verified';
            item.innerHTML =
                '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.25rem;">' +
                '<span style="font-family:Cinzel,serif; font-weight:700; color:var(--ink);">' + p.year + ' — ' + p.title + '</span>' +
                '<span class="debates-pill ' + badgeCls + '">' + p.badge + '</span>' +
                '</div>' +
                '<div style="color:var(--ink-muted); font-size:0.95rem;">' + p.detail + '</div>';
            host.appendChild(item);
        });
    }

    function renderHypotheses() {
        var tbody = document.getElementById('debatesMatrixBody');
        if (!tbody) return;
        var list = HYPOTHESES.filter(function (h) {
            if (state.hypFilter === 'all') return true;
            return h.group === state.hypFilter;
        });
        tbody.innerHTML = '';
        list.forEach(function (h) {
            var tr = document.createElement('tr');
            tr.innerHTML =
                '<td style="font-weight:700; color:var(--ink); min-width:190px;">' + h.name + '</td>' +
                '<td><span class="debates-pill ' + h.zipfCls + '">' + h.zipf + '</span></td>' +
                '<td><span class="debates-pill ' + h.h2Cls + '">' + h.h2 + '</span></td>' +
                '<td><span class="debates-pill ' + h.wordlenCls + '">' + h.wordlen + '</span></td>' +
                '<td><span class="debates-pill ' + h.positionCls + '">' + h.position + '</span></td>' +
                '<td><span class="debates-pill ' + h.currierCls + '">' + h.currier + '</span></td>' +
                '<td style="color:var(--ink-muted); min-width:210px;">' + h.verdict + '</td>';
            tbody.appendChild(tr);
        });
    }

    function renderOpenData() {
        var host = document.getElementById('debatesDataGrid');
        if (!host) return;
        host.innerHTML = '';
        OPEN_DATASETS.forEach(function (ds) {
            var card = document.createElement('div');
            card.className = 'debates-data-card';
            card.innerHTML =
                '<div>' +
                '  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">' +
                '    <span style="font-family:monospace; font-size:0.82rem; font-weight:700; color:var(--rubric);">' + ds.name + '</span>' +
                '    <span class="debates-pill">' + ds.kb + '</span>' +
                '  </div>' +
                '  <p style="margin:0.45rem 0 0; font-size:0.92rem; color:var(--ink-muted); line-height:1.45;">' + ds.desc + '</p>' +
                '</div>' +
                '<a href="' + ds.file + '" download="' + ds.name + '" class="debates-dl-btn">Download JSON Dataset</a>';
            host.appendChild(card);
        });
    }

    function bindButtonGroup(attr, stateKey, callback) {
        var btns = document.querySelectorAll('[' + attr + ']');
        for (var i = 0; i < btns.length; i++) {
            btns[i].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                state[stateKey] = btn.getAttribute(attr);
                for (var j = 0; j < btns.length; j++) {
                    btns[j].classList.remove('active');
                }
                btn.classList.add('active');
                callback();
            });
        }
    }

    function initDebates() {
        bindButtonGroup('data-quire-filter', 'quireFilter', renderQuires);
        bindButtonGroup('data-prov-filter', 'provFilter', renderProvenance);
        bindButtonGroup('data-hyp-filter', 'hypFilter', renderHypotheses);
        renderQuires();
        renderProvenance();
        renderHypotheses();
        renderOpenData();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDebates);
    } else {
        initDebates();
    }
})();
