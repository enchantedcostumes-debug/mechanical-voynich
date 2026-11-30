/* THE MECHANICAL VOYNICH - SECTION XII: QUIRE STRUCTURE & BIFOLIO RECONSTRUCTION */
(function () {
    'use strict';

    var QUIRES = [
        {
            id: 'Q1',
            num: 1,
            span: 'f1–f8',
            format: 'Quaternion (4 bifolios)',
            signature: 'Digit "1" on f8v inner lower margin',
            currier: 'A',
            currierShift: false,
            hand: 'Hand 1',
            section: 'Herbal (Opening & UV Sinapius f1r)',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f1', right: 'f8', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f2', right: 'f7', leftMissing: false, rightMissing: false },
                { sheet: 3, left: 'f3', right: 'f6', leftMissing: false, rightMissing: false },
                { sheet: 4, left: 'f4', right: 'f5', leftMissing: false, rightMissing: false }
            ],
            note: 'Complete 8-leaf gathering. f1r carries the faded "Jacobj a Tepenece" autograph revealed under UV and front-board wormhole alignment tracks.'
        },
        {
            id: 'Q2',
            num: 2,
            span: 'f9–f16',
            format: 'Quaternion (4 bifolios, 1 leaf lost)',
            signature: 'Digit "2" on f16v inner lower margin',
            currier: 'A',
            currierShift: false,
            hand: 'Hand 1',
            section: 'Herbal',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f9', right: 'f16', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f10', right: 'f15', leftMissing: false, rightMissing: false },
                { sheet: 3, left: 'f11', right: 'f14', leftMissing: false, rightMissing: false },
                { sheet: 4, left: 'f12', right: 'f13', leftMissing: true, rightMissing: false }
            ],
            note: 'f12 is missing from the innermost sheet (conjugate partner of f13), leaving a stub discontinuity between f11v and f13r.'
        },
        {
            id: 'Q3',
            num: 3,
            span: 'f17–f24',
            format: 'Quaternion (4 bifolios)',
            signature: 'Digit "3" on f24v inner lower margin',
            currier: 'A',
            currierShift: false,
            hand: 'Hand 1',
            section: 'Herbal (f17r Latin margin trial)',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f17', right: 'f24', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f18', right: 'f23', leftMissing: false, rightMissing: false },
                { sheet: 3, left: 'f19', right: 'f22', leftMissing: false, rightMissing: false },
                { sheet: 4, left: 'f20', right: 'f21', leftMissing: false, rightMissing: false }
            ],
            note: 'Intact 8-leaf quaternion. f17r bears faint 15th-century Latin-script marginalia along the top gutter edge.'
        },
        {
            id: 'Q4',
            num: 4,
            span: 'f25–f32',
            format: 'Quaternion (4 bifolios)',
            signature: 'Digit "4" on f32v inner lower margin',
            currier: 'A / B',
            currierShift: true,
            hand: 'Hand 1 & Hand 2',
            section: 'Herbal (f25v Bistorta Dragon)',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f25', right: 'f32', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f26', right: 'f31', leftMissing: false, rightMissing: false },
                { sheet: 3, left: 'f27', right: 'f30', leftMissing: false, rightMissing: false },
                { sheet: 4, left: 'f28', right: 'f29', leftMissing: false, rightMissing: false }
            ],
            note: 'First intra-quire dialect alternation: Sheet 2 (f26/f31) shifts to Currier B / Hand 2 inside an otherwise Currier A quaternion.'
        },
        {
            id: 'Q5',
            num: 5,
            span: 'f33–f40',
            format: 'Quaternion (4 bifolios)',
            signature: 'Digit "5" on f40v inner lower margin',
            currier: 'A / B',
            currierShift: true,
            hand: 'Hand 1 & Hand 2',
            section: 'Herbal (f33v Oocephalus)',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f33', right: 'f40', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f34', right: 'f39', leftMissing: false, rightMissing: false },
                { sheet: 3, left: 'f35', right: 'f38', leftMissing: false, rightMissing: false },
                { sheet: 4, left: 'f36', right: 'f37', leftMissing: false, rightMissing: false }
            ],
            note: 'Alternating Currier A and Currier B sheets: outer sheets (f33/f40, f34/f39) exhibit Currier B / Hand 2 while inner sheets retain Currier A.'
        },
        {
            id: 'Q6',
            num: 6,
            span: 'f41–f48',
            format: 'Quaternion (4 bifolios)',
            signature: 'Digit "6" on f48v inner lower margin',
            currier: 'A / B',
            currierShift: true,
            hand: 'Hand 1, Hand 2 & Hand 5',
            section: 'Herbal',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f41', right: 'f48', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f42', right: 'f47', leftMissing: false, rightMissing: false },
                { sheet: 3, left: 'f43', right: 'f46', leftMissing: false, rightMissing: false },
                { sheet: 4, left: 'f44', right: 'f45', leftMissing: false, rightMissing: false }
            ],
            note: 'Mixed dialect gathering: outer bifolio f41/f48 and sheet f43/f46 belong to Currier B (Hand 2 / Hand 5), proving bifolio-level compilation.'
        },
        {
            id: 'Q7',
            num: 7,
            span: 'f49–f56',
            format: 'Quaternion (4 bifolios)',
            signature: 'Digit "7" on f56v inner lower margin',
            currier: 'A / B',
            currierShift: true,
            hand: 'Hand 1 & Hand 2',
            section: 'Herbal (f49v 26-glyph key column)',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f49', right: 'f56', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f50', right: 'f55', leftMissing: false, rightMissing: false },
                { sheet: 3, left: 'f51', right: 'f54', leftMissing: false, rightMissing: false },
                { sheet: 4, left: 'f52', right: 'f53', leftMissing: false, rightMissing: false }
            ],
            note: 'Sheet 2 (f50/f55) switches to Currier B; f49v hosts the 26-symbol vertical gutter key.'
        },
        {
            id: 'Q8',
            num: 8,
            span: 'f57–f66',
            format: 'Quinion (5 bifolios, 6 inner leaves lost)',
            signature: 'Digit "8" on f66v inner lower margin',
            currier: 'A / B',
            currierShift: true,
            hand: 'Hand 1, Hand 2 & Hand 3',
            section: 'Herbal / Cryptic f57v / f66r',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f57', right: 'f66', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f58', right: 'f65', leftMissing: false, rightMissing: false },
                { sheet: 3, left: 'f59', right: 'f64', leftMissing: true, rightMissing: true },
                { sheet: 4, left: 'f60', right: 'f63', leftMissing: true, rightMissing: true },
                { sheet: 5, left: 'f61', right: 'f62', leftMissing: true, rightMissing: true }
            ],
            note: 'Partially lost gathering (Q8 / lost Q8b inner sheets): f59–f64 (3 central bifolios) are lost; surviving outer conjugates f57/f66 and f58/f65 preserve Hand 3 and Currier A/B transitions.'
        },
        {
            id: 'Q9',
            num: 9,
            span: 'f67–f68',
            format: 'Foldout Bifolio (1 folded sheet)',
            signature: 'Digit "9" on f68v',
            currier: 'A',
            currierShift: false,
            hand: 'Hand 4',
            section: 'Astronomical Sun & Moon Wheels',
            foldout: true,
            sheets: [
                { sheet: 1, left: 'f67', right: 'f68', leftMissing: false, rightMissing: false, foldout: true }
            ],
            note: 'Astronomical foldout sheet opening the celestial booklet under Hand 4 (Currier A).'
        },
        {
            id: 'Q10',
            num: 10,
            span: 'f69–f70',
            format: '3-Panel Foldout Bifolio (1 folded sheet)',
            signature: 'Digit "10" on f70v',
            currier: 'A',
            currierShift: false,
            hand: 'Hand 4',
            section: 'Astronomical Diagrams & Pisces/Aries',
            foldout: true,
            sheets: [
                { sheet: 1, left: 'f69', right: 'f70', leftMissing: false, rightMissing: false, foldout: true }
            ],
            note: 'Large multi-panel foldout (f69r, f69v–f70r spread, f70v zodiac wheels).'
        },
        {
            id: 'Q11',
            num: 11,
            span: 'f71–f72',
            format: '3-Panel Foldout Bifolio (1 folded sheet)',
            signature: 'Digit "11" on f72v',
            currier: 'A',
            currierShift: false,
            hand: 'Hand 4',
            section: 'Zodiac (Aries through Leo)',
            foldout: true,
            sheets: [
                { sheet: 1, left: 'f71', right: 'f72', leftMissing: false, rightMissing: false, foldout: true }
            ],
            note: '3-panel zodiac foldout bearing Occitan/Romance month inscriptions (marz, abril, may, iun, iul).'
        },
        {
            id: 'Q12',
            num: 12,
            span: 'f73–f74*',
            format: 'Bifolio (1 leaf surviving, f74 lost)',
            signature: 'Lost (originally on f74v)',
            currier: 'A',
            currierShift: true,
            hand: 'Hand 4',
            section: 'Zodiac (Scorpio, Sagittarius; Capricorn/Aquarius lost)',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f73', right: 'f74', leftMissing: false, rightMissing: true }
            ],
            note: 'f74 (conjugate partner to f73, carrying Capricorn and Aquarius) is lost, marking the sharp boundary before Currier B Q13.'
        },
        {
            id: 'Q13',
            num: 13,
            span: 'f75–f84',
            format: 'Quinion (5 bifolios)',
            signature: 'Digit "13" on f84v inner lower margin',
            currier: 'B',
            currierShift: true,
            hand: 'Hand 2',
            section: 'Balneological Nymphs & Conduits',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f75', right: 'f84', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f76', right: 'f83', leftMissing: false, rightMissing: false },
                { sheet: 3, left: 'f77', right: 'f82', leftMissing: false, rightMissing: false },
                { sheet: 4, left: 'f78', right: 'f81', leftMissing: false, rightMissing: false },
                { sheet: 5, left: 'f79', right: 'f80', leftMissing: false, rightMissing: false }
            ],
            note: 'Intact 10-leaf Currier B quinion. Codicological collation notes internal sequence anomalies between f76/f78 sheets vs. early foliation.'
        },
        {
            id: 'Q14',
            num: 14,
            span: 'f85–f86',
            format: '6-Panel Cosmological Foldout (1 large sheet)',
            signature: 'Digit "14" on f86v',
            currier: 'B',
            currierShift: false,
            hand: 'Hand 2',
            section: 'Nine-Rosette Foldout (f85v–f86r)',
            foldout: true,
            sheets: [
                { sheet: 1, left: 'f85', right: 'f86', leftMissing: false, rightMissing: false, foldout: true }
            ],
            note: 'Single massive calfskin sheet folded into 6 panels (3×2 interior spread f85v–f86r; outer prose columns 85r1, 85r2, 86v3–86v6).'
        },
        {
            id: 'Q15',
            num: 15,
            span: 'f87–f90',
            format: 'Binion with Pharmaceutical Foldout (2 bifolios)',
            signature: 'Digit "15" on f90v',
            currier: 'A',
            currierShift: true,
            hand: 'Hand 1 & Hand 5',
            section: 'Pharmaceutical Albarelli & Roots (Foldout)',
            foldout: true,
            sheets: [
                { sheet: 1, left: 'f87', right: 'f90', leftMissing: false, rightMissing: false, foldout: true },
                { sheet: 2, left: 'f88', right: 'f89', leftMissing: false, rightMissing: false, foldout: true }
            ],
            note: 'Returns abruptly to Currier A from Currier B Q14. Includes multi-panel horizontal spreads across f88v–f89r and f89v–f90r.'
        },
        {
            id: 'Q16',
            num: 16,
            span: 'f91*–f92*',
            format: 'Lost Bifolio (2 leaves missing)',
            signature: 'Lost (originally on f92v)',
            currier: 'Unknown (Lost)',
            currierShift: false,
            hand: 'Lost',
            section: 'Missing Pharmaceutical / Herbal Gathering',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f91', right: 'f92', leftMissing: true, rightMissing: true }
            ],
            note: 'Entire quire f91–f92 is missing between Q15 (f90v) and Q17 (f93r), evidenced by the 16th/17th-century foliation jump.'
        },
        {
            id: 'Q17',
            num: 17,
            span: 'f93–f96',
            format: 'Binion with Foldout Spread (2 bifolios)',
            signature: 'Digit "17" on f96v',
            currier: 'A',
            currierShift: false,
            hand: 'Hand 1',
            section: 'Herbal / Late Botanical Foldout',
            foldout: true,
            sheets: [
                { sheet: 1, left: 'f93', right: 'f96', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f94', right: 'f95', leftMissing: false, rightMissing: false, foldout: true }
            ],
            note: '2-bifolio gathering featuring the f94v–f95r folded spread; preserves signature "17" confirming Q16 was already counted before loss.'
        },
        {
            id: 'Q18',
            num: 18,
            span: 'f97*–f98*',
            format: 'Lost Bifolio (2 leaves missing)',
            signature: 'Lost (originally on f98v)',
            currier: 'Unknown (Lost)',
            currierShift: false,
            hand: 'Lost',
            section: 'Missing Pharmaceutical Gathering',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f97', right: 'f98', leftMissing: true, rightMissing: true }
            ],
            note: 'Entire quire f97–f98 is absent between f96v and f99r; documented by foliated number gap and sewing-station discontinuity.'
        },
        {
            id: 'Q19',
            num: 19,
            span: 'f99–f102',
            format: 'Binion with Foldout (2 bifolios)',
            signature: 'Digit "19" on f102v',
            currier: 'A',
            currierShift: false,
            hand: 'Hand 1 & Hand 5',
            section: 'Pharmaceutical Jars & Compounded Roots',
            foldout: true,
            sheets: [
                { sheet: 1, left: 'f99', right: 'f102', leftMissing: false, rightMissing: false, foldout: true },
                { sheet: 2, left: 'f100', right: 'f101', leftMissing: false, rightMissing: false, foldout: true }
            ],
            note: 'Last Currier A gathering, incorporating foldout spreads f100v–f101r and f101v–f102r with apothecary drug jars.'
        },
        {
            id: 'Q20',
            num: 20,
            span: 'f103–f116',
            format: 'Septenion (7 bifolios, central bifolio lost)',
            signature: 'Digit "20" on f116v',
            currier: 'B',
            currierShift: true,
            hand: 'Hand 3',
            section: '223 Starred Recipes & f116v Colophon',
            foldout: false,
            sheets: [
                { sheet: 1, left: 'f103', right: 'f116', leftMissing: false, rightMissing: false },
                { sheet: 2, left: 'f104', right: 'f115', leftMissing: false, rightMissing: false },
                { sheet: 3, left: 'f105', right: 'f114', leftMissing: false, rightMissing: false },
                { sheet: 4, left: 'f106', right: 'f113', leftMissing: false, rightMissing: false },
                { sheet: 5, left: 'f107', right: 'f112', leftMissing: false, rightMissing: false },
                { sheet: 6, left: 'f108', right: 'f111', leftMissing: false, rightMissing: false },
                { sheet: 7, left: 'f109', right: 'f110', leftMissing: true, rightMissing: true }
            ],
            note: 'Thick 14-leaf (originally) starred-recipe gathering by Hand 3 (Currier B); innermost bifolio f109–f110 is lost. f116v closes with mixed German/Latin marginalia.'
        }
    ];

    var ROSETTE_PANELS = [
        {
            id: 'nw',
            coord: 'Row 1 · Panel 1 (NW)',
            title: 'North-West Blue-Ringed Rosette & Twin Pipes',
            txKeys: ['85r1'],
            features: 'Spiked outer corona, twin blue/green liquid conduits, radial nymphless star ring.',
            rosettes: 'Rosette I (NW corner) + North-West Causeway Bridge (Rosette II)',
            neighbors: ['n', 'sw', 's'],
            notes: 'Receives paired pipe channels linking toward the northern castellated ridge and feeds south toward the SW scalloped pool. Exterior back panel bears dense Currier B text block 85r1.'
        },
        {
            id: 'n',
            coord: 'Row 1 · Panel 2 (N)',
            title: 'North Ghibelline Castle & Volcano-Vent Conduit',
            txKeys: ['85r1', '85r2'],
            features: 'Swallowtail Ghibelline battlements, domed towers, volcano-like vents, north bridge rosette.',
            rosettes: 'Rosette II (North Axial Bridge) connecting NW, Center, and NE',
            neighbors: ['nw', 'ne', 's'],
            notes: 'Displays unmistakable 15th-century Northern Italian Ghibelline swallowtail merlons crowning a walled ridge beside arched pipe conduits and venting cone chimneys.'
        },
        {
            id: 'ne',
            coord: 'Row 1 · Panel 3 (NE)',
            title: 'North-East Eight-Spoke Clockwork Rosette',
            txKeys: ['86v3', '86v4'],
            features: 'Eight radiating triangular spokes, dark stippled core, diagonal causeway to center.',
            rosettes: 'Rosette III (NE corner) + East Axial Bridge (Rosette VI)',
            neighbors: ['n', 'se', 's'],
            notes: 'Structured around an eight-fold radial symmetry reminiscent of medieval astrolabe/wind-rose diagrams, joined diagonally into the central sunburst and south toward SE.'
        },
        {
            id: 'sw',
            coord: 'Row 2 · Panel 4 (SW)',
            title: 'South-West Concentric Rosette & Water Channels',
            txKeys: ['85r2'],
            features: 'Scalloped cloud/petal rim, undulating blue-green water streams, dense perimeter labels.',
            rosettes: 'Rosette VII (SW corner) + West Axial Bridge (Rosette IV)',
            neighbors: ['nw', 's'],
            notes: 'Features winding aqueous channels descending through concentric rings. Folded verso/recto panel 85r2 provides one of the dense paragraph blocks accompanying the spread.'
        },
        {
            id: 's',
            coord: 'Row 2 · Panel 5 (S / Center)',
            title: 'Central Sunburst Nexus & Southern Tower',
            txKeys: ['86v5', '86v6'],
            features: 'Central 16-ray rosette hub, four cardinal causeways, southern crenellated fortress.',
            rosettes: 'Rosette V (Central Hub) + Rosette VIII (South Axial Bridge)',
            neighbors: ['nw', 'n', 'ne', 'sw', 'se'],
            notes: 'Serves as the geometric hub of the nine-rosette network, radiating four diagonal and cardinal bridges while anchoring the lower crenellated fortress and 86v5/86v6 text columns.'
        },
        {
            id: 'se',
            coord: 'Row 2 · Panel 6 (SE)',
            title: 'South-East Tiered Rosette & Outer Towers',
            txKeys: ['86v6'],
            features: 'Multi-ringed petal disc, peripheral corner towers, radial label bands.',
            rosettes: 'Rosette IX (SE corner) linked to East & South Bridges',
            neighbors: ['ne', 's'],
            notes: 'Completes the lower-right foldout quadrant with concentric ringed petals and outer fortification turrets, backed by the 45-line Currier B block 86v6.'
        }
    ];

    var ROSETTE_SCAN_OPTIONS = [
        { key: '85v and 86r (foldout)', label: '85v–86r Full Foldout (IIIF)', fallback: 'assets/images/85v_and_86r_(foldout).svg' },
        { key: '85r (part) (part of 85-86 foldout)', label: '85r Outer Panel (IIIF)', fallback: 'assets/images/85v_and_86r_(foldout).svg' },
        { key: '85r (part) 86v (part) (part of 85-86 foldout)', label: '85r / 86v Seam (IIIF)', fallback: 'assets/images/85v_and_86r_(foldout).svg' },
        { key: '86v (part) (part of 85-86 foldout)', label: '86v Outer Panel (IIIF)', fallback: 'assets/images/85v_and_86r_(foldout).svg' }
    ];

    var ANOMALIES = [
        {
            cat: 'uv',
            catLabel: 'Multispectral UV',
            folio: 'f1r',
            title: 'f1r — Autograph of Jacobj a Tepenece (Sinapius)',
            detail: 'Ultraviolet illumination of the lower right margin on f1r reveals the faded iron-gall signature "Jacobj a Tepenece" — Jacobus Horcicky de Tepenecz (d. 1622), court distiller and botanical director to Emperor Rudolf II in Prague.'
        },
        {
            cat: 'uv',
            catLabel: 'Multispectral UV',
            folio: 'f116v',
            title: 'f116v — Erased Marginalia, Numerals & Closing Script',
            detail: 'Multispectral UV and transmitted light inspection on the final verso highlights abraded ink strokes, erased numeral marks, and faint pen trials adjacent to the mixed German/Latin "michiton oladabas..." lines and goat sketch.'
        },
        {
            cat: 'overpaint',
            catLabel: 'Overpainting / Retouching',
            folio: 'f1v · f2v · f3v · f4r',
            title: 'Early Herbal Plates — Coarse Secondary Green & Brown Overpaint',
            detail: 'Thick, opaque secondary green, brown, and blue mineral washes applied in heavy strokes on f1v, f2v, f3v, and f4r partially obscure finer underlying iron-gall botanical linework, indicating post-drafting workshop retouching.'
        },
        {
            cat: 'overpaint',
            catLabel: 'Overpainting / Retouching',
            folio: 'f25v',
            title: 'f25v — Layered Copper-Resinate & Ochre Overpainting',
            detail: 'Heavy verdigris/copper-resinate green foliage washes around the Bistorta leaves and dragon figure bleed across original pen boundaries, confirming paint application occurred after iron-gall ink text and outlines dried.'
        },
        {
            cat: 'underdrawing',
            catLabel: 'Underdrawing / Dry-Point',
            folio: 'f1v · f13r',
            title: 'f1v & f13r — Dry-Point & Faint Iron-Gall Underdrawing',
            detail: 'Raking light and magnification reveal preliminary dry-point scoring and pale iron-gall guide strokes beneath painted herbal stems on f1v and f13r, proving botanical contours were laid down prior to final inking and coloring.'
        },
        {
            cat: 'underdrawing',
            catLabel: 'Underdrawing / Dry-Point',
            folio: 'f67r – f73v',
            title: 'Q9–Q12 — Compass Pinholes & Ruled Concentric Guide Circles',
            detail: 'Central compass puncture holes and faint dry-point circular arcs survive inside the astronomical and zodiac medallions (f67r–f73v), showing mechanical geometric layout before text rings were inscribed.'
        },
        {
            cat: 'binding',
            catLabel: 'Wormhole & Binding Evidence',
            folio: 'Q1 & Q20',
            title: 'Oak/Beech Board Wormholes & Modern vs. Original Sequence',
            detail: 'Circular wood-boring beetle tracks penetrate the leather-covered beech/oak covers and outer quires (Q1 and Q20) while skipping inner lost sheets, proving the current 15th/16th-century binding post-dates the initial booklets.'
        },
        {
            cat: 'binding',
            catLabel: 'Wormhole & Binding Evidence',
            folio: 'Q2 · Q8 · Q12 · Q13 · Q16 · Q18 · Q20',
            title: 'Sewing-Station Gaps, Quire Signatures & f76/f78 Order',
            detail: 'Innermost corner numerals (1–20 on final versos) and missing sewing-station threads verify 14 lost leaves (f12, f59–f64, f74, f91–f92, f97–f98, f109–f110) and internal bifolio reordering such as f76/f78 inside Q13.'
        }
    ];

    var state = {
        folioImages: {},
        transcriptions: {},
        dataLoaded: false,
        dataError: false,
        quireFilter: 'all',
        selectedQuireId: 'Q1',
        selectedFolio: '1r',
        inspectorMode: 'facsimile',
        rosettePanelId: 's',
        rosetteViewMode: 'diagram',
        rosetteScanIdx: 0,
        rosetteSourceMode: 'facsimile',
        anomalyFilter: 'all'
    };

    function escapeHtml(text) {
        return String(text || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function stripF(folioRef) {
        var s = String(folioRef || '').trim().toLowerCase();
        if (s.charAt(0) === 'f') {
            return s.slice(1);
        }
        return s;
    }

    function isDigitString(s) {
        if (!s) return false;
        for (var i = 0; i < s.length; i++) {
            var code = s.charCodeAt(i);
            if (code < 48 || code > 57) return false;
        }
        return true;
    }

    function getSideLines(sideKey) {
        var tx = state.transcriptions;
        if (!tx) return [];
        if (Array.isArray(tx[sideKey])) {
            return tx[sideKey];
        }
        var collected = [];
        var keys = Object.keys(tx).sort();
        for (var i = 0; i < keys.length; i++) {
            var k = keys[i];
            if (k.indexOf(sideKey) === 0 && k.length > sideKey.length) {
                var tail = k.slice(sideKey.length);
                if (isDigitString(tail) && Array.isArray(tx[k])) {
                    for (var j = 0; j < tx[k].length; j++) {
                        collected.push(tx[k][j]);
                    }
                }
            }
        }
        return collected;
    }

    function getFolioLineStats(folioNumStr) {
        var clean = stripF(folioNumStr);
        var rLines = getSideLines(clean + 'r');
        var vLines = getSideLines(clean + 'v');
        return {
            recto: rLines.length,
            verso: vLines.length,
            total: rLines.length + vLines.length
        };
    }

    function findImageUrlForKey(folioKey) {
        var imgs = state.folioImages || {};
        if (imgs[folioKey]) return imgs[folioKey];
        var keys = Object.keys(imgs);
        for (var i = 0; i < keys.length; i++) {
            if (keys[i].indexOf(folioKey) === 0) {
                return imgs[keys[i]];
            }
        }
        var numOnly = folioKey.replace(/[rv]$/, '');
        for (var j = 0; j < keys.length; j++) {
            if (keys[j].indexOf(numOnly + 'v and ') !== -1 || keys[j].indexOf(numOnly + 'r') === 0) {
                return imgs[keys[j]];
            }
        }
        return '';
    }

    var SYNCED_SVG_MAP = {
        '17r': 'assets/images/17r.svg',
        '25v': 'assets/images/25v.svg',
        '49v': 'assets/images/49v.svg',
        '66r': 'assets/images/66r.svg',
        '67r': 'assets/images/67r.svg',
        '67v': 'assets/images/67v.svg',
        '68r': 'assets/images/68r.svg',
        '68v': 'assets/images/68v.svg',
        '70v2': 'assets/images/70v_(part).svg',
        '70v1': 'assets/images/70v_(part).svg',
        '71r': 'assets/images/71r.svg',
        '71v': 'assets/images/71v_and_72r.svg',
        '72r': 'assets/images/71v_and_72r.svg',
        '72v': 'assets/images/72v_(part).svg',
        '73r': 'assets/images/73r.svg',
        '73v': 'assets/images/73v.svg',
        '75r': 'assets/images/75r.svg',
        '78r': 'assets/images/78r.svg',
        '79v': 'assets/images/79v.svg',
        '80r': 'assets/images/80r.svg',
        '82r': 'assets/images/82r.svg',
        '85r': 'assets/images/85v_and_86r_(foldout).svg',
        '85v': 'assets/images/85v_and_86r_(foldout).svg',
        '86r': 'assets/images/85v_and_86r_(foldout).svg',
        '86v': 'assets/images/85v_and_86r_(foldout).svg',
        '116v': 'assets/images/116v.svg'
    };

    function getLocalSvgPath(folioKey) {
        return SYNCED_SVG_MAP[folioKey] || '';
    }

    function matchesQuireFilter(q, filterName) {
        if (filterName === 'all') return true;
        if (filterName === 'missing') {
            for (var i = 0; i < q.sheets.length; i++) {
                if (q.sheets[i].leftMissing || q.sheets[i].rightMissing) return true;
            }
            return false;
        }
        if (filterName === 'foldout') return !!q.foldout;
        if (filterName === 'currier') return !!q.currierShift;
        return true;
    }

    function getSelectedQuire() {
        for (var i = 0; i < QUIRES.length; i++) {
            if (QUIRES[i].id === state.selectedQuireId) return QUIRES[i];
        }
        return QUIRES[0];
    }

    function renderQuireSelector() {
        var host = document.getElementById('codicQuireSelector');
        if (!host) return;
        host.innerHTML = '';

        for (var i = 0; i < QUIRES.length; i++) {
            var q = QUIRES[i];
            var hasMissing = false;
            for (var s = 0; s < q.sheets.length; s++) {
                if (q.sheets[s].leftMissing || q.sheets[s].rightMissing) {
                    hasMissing = true;
                    break;
                }
            }
            var matched = matchesQuireFilter(q, state.quireFilter);
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'codic-quire-btn';
            if (hasMissing) btn.classList.add('codic-is-missing');
            if (q.id === state.selectedQuireId) btn.classList.add('codic-is-selected');
            if (!matched) btn.classList.add('codic-is-dimmed');
            btn.setAttribute('data-quire-id', q.id);

            var tagHtml = '';
            if (hasMissing) {
                tagHtml = '<span class="codic-tag codic-tag-missing">LOST</span>';
            } else if (q.foldout) {
                tagHtml = '<span class="codic-tag codic-tag-foldout">FOLD</span>';
            } else {
                tagHtml = '<span class="codic-tag">' + escapeHtml(q.currier) + '</span>';
            }

            btn.innerHTML =
                '<div class="codic-quire-btn-top"><span>' + escapeHtml(q.id) + '</span>' + tagHtml + '</div>' +
                '<div class="codic-quire-btn-sub">' + escapeHtml(q.span) + '</div>';

            btn.addEventListener('click', (function (qid) {
                return function () {
                    state.selectedQuireId = qid;
                    var chosen = getSelectedQuire();
                    for (var k = 0; k < chosen.sheets.length; k++) {
                        if (!chosen.sheets[k].leftMissing) {
                            state.selectedFolio = stripF(chosen.sheets[k].left) + 'r';
                            break;
                        }
                        if (!chosen.sheets[k].rightMissing) {
                            state.selectedFolio = stripF(chosen.sheets[k].right) + 'r';
                            break;
                        }
                    }
                    renderQuireView();
                };
            })(q.id));

            host.appendChild(btn);
        }
    }

    function createSvgEl(tag, attrs) {
        var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
        var keys = Object.keys(attrs || {});
        for (var i = 0; i < keys.length; i++) {
            el.setAttribute(keys[i], String(attrs[keys[i]]));
        }
        return el;
    }

    function renderQuireSvg(q) {
        var host = document.getElementById('codicSvgHost');
        if (!host) return;
        host.innerHTML = '';

        var n = q.sheets.length;
        var svgW = 560;
        var rowStep = 28;
        var topPad = 42;
        var botPad = 48;
        var svgH = Math.max(210, topPad + n * rowStep + botPad);
        var spineX = svgW / 2;
        var baseSpan = 210;
        var spanStep = n > 1 ? Math.min(24, Math.floor(135 / (n - 1))) : 0;

        var svg = createSvgEl('svg', {
            viewBox: '0 0 ' + svgW + ' ' + svgH,
            role: 'img',
            'aria-label': q.id + ' nested bifolio gathering cross-section'
        });

        svg.appendChild(createSvgEl('rect', {
            x: 2,
            y: 2,
            width: svgW - 4,
            height: svgH - 4,
            rx: 4,
            fill: '#FAF6EE',
            stroke: '#CEBFA4',
            'stroke-width': 1
        }));

        var spineTop = topPad - 10;
        var spineBot = svgH - 22;
        svg.appendChild(createSvgEl('line', {
            x1: spineX,
            y1: spineTop,
            x2: spineX,
            y2: spineBot,
            stroke: '#A69170',
            'stroke-width': 2,
            'stroke-dasharray': '4,3'
        }));

        var spineLabel = createSvgEl('text', {
            x: spineX,
            y: 20,
            'text-anchor': 'middle',
            'font-family': 'Cinzel, Georgia, serif',
            'font-size': 11,
            'font-weight': 700,
            fill: '#584C3E'
        });
        spineLabel.textContent = 'FOLD SPINE / SEWING STATION';
        svg.appendChild(spineLabel);

        var leftHead = createSvgEl('text', {
            x: 22,
            y: 20,
            'text-anchor': 'start',
            'font-family': 'JetBrains Mono, monospace',
            'font-size': 10,
            fill: '#584C3E'
        });
        leftHead.textContent = 'LEFT HALF (OUTER -> INNER)';
        svg.appendChild(leftHead);

        var rightHead = createSvgEl('text', {
            x: svgW - 22,
            y: 20,
            'text-anchor': 'end',
            'font-family': 'JetBrains Mono, monospace',
            'font-size': 10,
            fill: '#584C3E'
        });
        rightHead.textContent = 'CONJUGATE RIGHT HALF';
        svg.appendChild(rightHead);

        for (var i = 0; i < n; i++) {
            var sh = q.sheets[i];
            var halfW = baseSpan - i * spanStep;
            var leftX = spineX - halfW;
            var rightX = spineX + halfW;
            var yTop = topPad + i * rowStep;
            var ySpine = spineBot - (n - 1 - i) * 14;
            var curveY = yTop + 12;

            var leftStroke = sh.leftMissing ? '#8B261D' : (sh.foldout ? '#8C6321' : '#24476B');
            var rightStroke = sh.rightMissing ? '#8B261D' : (sh.foldout ? '#8C6321' : '#24476B');

            var leftPathD = 'M ' + leftX + ' ' + yTop + ' Q ' + leftX + ' ' + ySpine + ' ' + spineX + ' ' + ySpine;
            var leftPath = createSvgEl('path', {
                d: leftPathD,
                fill: 'none',
                stroke: leftStroke,
                'stroke-width': 2.3,
                'stroke-linecap': 'round'
            });
            if (sh.leftMissing) {
                leftPath.setAttribute('stroke-dasharray', '5,4');
            }
            svg.appendChild(leftPath);

            var rightPathD = 'M ' + spineX + ' ' + ySpine + ' Q ' + rightX + ' ' + ySpine + ' ' + rightX + ' ' + yTop;
            var rightPath = createSvgEl('path', {
                d: rightPathD,
                fill: 'none',
                stroke: rightStroke,
                'stroke-width': 2.3,
                'stroke-linecap': 'round'
            });
            if (sh.rightMissing) {
                rightPath.setAttribute('stroke-dasharray', '5,4');
            }
            svg.appendChild(rightPath);

            svg.appendChild(createSvgEl('circle', {
                cx: spineX,
                cy: ySpine,
                r: 3.2,
                fill: (sh.leftMissing && sh.rightMissing) ? '#8B261D' : '#2B5942'
            }));

            var sheetTag = createSvgEl('text', {
                x: spineX + 7,
                y: ySpine - 3,
                'font-family': 'JetBrains Mono, monospace',
                'font-size': 9,
                fill: '#584C3E'
            });
            sheetTag.textContent = 'S' + sh.sheet;
            svg.appendChild(sheetTag);

            var leftLbl = createSvgEl('text', {
                x: leftX - 4,
                y: curveY - 14,
                'text-anchor': 'middle',
                'font-family': 'JetBrains Mono, monospace',
                'font-size': 11,
                'font-weight': 700,
                fill: sh.leftMissing ? '#8B261D' : '#1E1914'
            });
            leftLbl.textContent = sh.left + (sh.leftMissing ? '* LOST' : '');
            svg.appendChild(leftLbl);

            var rightLbl = createSvgEl('text', {
                x: rightX + 4,
                y: curveY - 14,
                'text-anchor': 'middle',
                'font-family': 'JetBrains Mono, monospace',
                'font-size': 11,
                'font-weight': 700,
                fill: sh.rightMissing ? '#8B261D' : '#1E1914'
            });
            rightLbl.textContent = sh.right + (sh.rightMissing ? '* LOST' : '');
            svg.appendChild(rightLbl);

            if (sh.foldout) {
                var fTick = createSvgEl('text', {
                    x: rightX + 18,
                    y: yTop + 6,
                    'font-family': 'JetBrains Mono, monospace',
                    'font-size': 9,
                    fill: '#8C6321'
                });
                fTick.textContent = '[FOLD]';
                svg.appendChild(fTick);
            }
        }

        host.appendChild(svg);
    }

    function renderQuireView() {
        renderQuireSelector();
        var q = getSelectedQuire();

        var survivingLeaves = 0;
        var missingLeaves = 0;
        for (var i = 0; i < q.sheets.length; i++) {
            if (q.sheets[i].leftMissing) missingLeaves++; else survivingLeaves++;
            if (q.sheets[i].rightMissing) missingLeaves++; else survivingLeaves++;
        }

        var head = document.getElementById('codicQuireDetailHead');
        if (head) {
            var currierCls = q.currier === 'B' ? 'codic-tag-currier-b' : (q.currier === 'A' ? 'codic-tag-currier-a' : 'codic-tag-mixed');
            head.innerHTML =
                '<div class="codic-quire-head-row">' +
                '  <h3 class="codic-quire-head-title">' + escapeHtml(q.id) + ' (' + escapeHtml(q.span) + ') &mdash; ' + escapeHtml(q.section) + '</h3>' +
                '  <div class="codic-quire-badges">' +
                '    <span class="codic-tag ' + currierCls + '">Currier ' + escapeHtml(q.currier) + '</span>' +
                '    <span class="codic-tag">' + escapeHtml(q.hand) + '</span>' +
                '    <span class="codic-tag">' + survivingLeaves + ' Surviving / ' + missingLeaves + ' Lost</span>' +
                (q.foldout ? '<span class="codic-tag codic-tag-foldout">Foldout</span>' : '') +
                '  </div>' +
                '</div>' +
                '<div class="codic-quire-meta-line"><strong>Format:</strong> ' + escapeHtml(q.format) + ' &middot; <strong>Quire Signature:</strong> ' + escapeHtml(q.signature) + '</div>' +
                '<div class="codic-quire-meta-line">' + escapeHtml(q.note) + '</div>';
        }

        var svgTitle = document.getElementById('codicSvgTitle');
        if (svgTitle) {
            svgTitle.textContent = q.id + ' Cross-Section (' + q.sheets.length + ' bifolio' + (q.sheets.length === 1 ? '' : 's') + ')';
        }
        renderQuireSvg(q);

        var tbody = document.getElementById('codicPairTableBody');
        if (tbody) {
            tbody.innerHTML = '';
            for (var s = 0; s < q.sheets.length; s++) {
                var sh = q.sheets[s];
                var tr = document.createElement('tr');
                if (sh.leftMissing || sh.rightMissing) {
                    tr.className = 'codic-row-missing';
                }

                var leftCellHtml = sh.leftMissing
                    ? '<span class="codic-folio-missing-pill">' + escapeHtml(sh.left) + ' (Lost)</span>'
                    : '<button type="button" class="codic-folio-link-btn" data-inspect-folio="' + escapeHtml(stripF(sh.left) + 'r') + '">' + escapeHtml(sh.left) + 'r/v</button>';

                var rightCellHtml = sh.rightMissing
                    ? '<span class="codic-folio-missing-pill">' + escapeHtml(sh.right) + ' (Lost)</span>'
                    : '<button type="button" class="codic-folio-link-btn" data-inspect-folio="' + escapeHtml(stripF(sh.right) + 'r') + '">' + escapeHtml(sh.right) + 'r/v</button>';

                var statusText = 'Surviving';
                if (sh.leftMissing && sh.rightMissing) {
                    statusText = 'Bifolio Lost';
                } else if (sh.leftMissing || sh.rightMissing) {
                    statusText = 'Half-Sheet Lost';
                } else if (sh.foldout) {
                    statusText = 'Foldout Sheet';
                }

                var lineDesc = '';
                if (!state.dataLoaded && !state.dataError) {
                    lineDesc = 'Loading...';
                } else if (state.dataError) {
                    lineDesc = 'Offline';
                } else {
                    var lStats = sh.leftMissing ? { total: 0 } : getFolioLineStats(sh.left);
                    var rStats = sh.rightMissing ? { total: 0 } : getFolioLineStats(sh.right);
                    lineDesc = (sh.leftMissing ? '0' : lStats.total) + ' + ' + (sh.rightMissing ? '0' : rStats.total) + ' = ' + (lStats.total + rStats.total);
                }

                tr.innerHTML =
                    '<td><strong>Sheet ' + sh.sheet + '</strong>' + (s === 0 ? ' [Outer]' : (s === q.sheets.length - 1 && q.sheets.length > 1 ? ' [Inner]' : '')) + '</td>' +
                    '<td>' + leftCellHtml + '</td>' +
                    '<td>' + rightCellHtml + '</td>' +
                    '<td>' + escapeHtml(statusText) + '</td>' +
                    '<td><code>' + escapeHtml(lineDesc) + '</code></td>';

                tbody.appendChild(tr);
            }

            var folioBtns = tbody.querySelectorAll('[data-inspect-folio]');
            for (var b = 0; b < folioBtns.length; b++) {
                folioBtns[b].addEventListener('click', function (ev) {
                    state.selectedFolio = ev.currentTarget.getAttribute('data-inspect-folio') || '1r';
                    renderFolioInspector();
                });
            }
        }

        renderFolioInspector();
    }

    function renderFolioInspector() {
        var fk = state.selectedFolio || '1r';
        var numOnly = fk.replace(/[rv]$/, '');
        var rKey = numOnly + 'r';
        var vKey = numOnly + 'v';

        var titleEl = document.getElementById('codicInspectorTitle');
        var countsEl = document.getElementById('codicInspectorCounts');
        var metaEl = document.getElementById('codicInspectorMeta');
        var linesEl = document.getElementById('codicInspectorLines');
        var imgEl = document.getElementById('codicInspectorImg');
        var srcBtn = document.getElementById('codicInspectorSourceBtn');

        var rLines = getSideLines(rKey);
        var vLines = getSideLines(vKey);
        var total = rLines.length + vLines.length;

        if (titleEl) {
            titleEl.textContent = 'Folio f' + numOnly + ' (Recto + Verso) — Corpus Inspection';
        }
        if (countsEl) {
            countsEl.textContent = state.dataLoaded
                ? (rLines.length + ' recto + ' + vLines.length + ' verso = ' + total + ' lines')
                : (state.dataError ? 'Corpus JSON unavailable' : 'Loading JSON...');
        }

        var iiifUrl = findImageUrlForKey(fk) || findImageUrlForKey(rKey);
        if (metaEl) {
            metaEl.textContent = iiifUrl
                ? 'Source: ' + (state.inspectorMode === 'facsimile' ? 'Yale Beinecke IIIF (' + iiifUrl + ')' : 'Local Vector Diagram (' + getLocalSvgPath(fk) + ')')
                : 'Source: Local Vector Diagram (' + getLocalSvgPath(fk) + ')';
        }
        if (srcBtn) {
            srcBtn.textContent = state.inspectorMode === 'facsimile' ? 'Switch to Vector SVG' : 'Switch to Yale IIIF';
        }
        if (imgEl) {
            imgEl.removeAttribute('data-fallback-done');
            imgEl.src = (state.inspectorMode === 'facsimile' && iiifUrl) ? iiifUrl : getLocalSvgPath(fk);
            imgEl.alt = 'Beinecke MS 408 folio f' + numOnly;
        }

        if (linesEl) {
            if (!state.dataLoaded && !state.dataError) {
                linesEl.textContent = 'Loading data/transcription_data.json...';
                return;
            }
            if (state.dataError) {
                linesEl.textContent = 'Could not load data/transcription_data.json (check HTTP server origin).';
                return;
            }
            if (total === 0) {
                linesEl.textContent = '0 transcription lines indexed for f' + numOnly + ' in transcription_data.json (e.g. visual-only / marginalia verso or unindexed sub-panel).';
                return;
            }
            var htmlParts = [];
            var showSide = function (label, arr) {
                if (!arr.length) return;
                htmlParts.push('<div><strong>' + escapeHtml(label) + ' (' + arr.length + ' lines):</strong></div>');
                var cap = Math.min(arr.length, 6);
                for (var idx = 0; idx < cap; idx++) {
                    var row = arr[idx];
                    var words = Array.isArray(row.words) ? row.words.join(' ') : '';
                    htmlParts.push('<div>L.' + escapeHtml(row.line) + ' &middot; ' + escapeHtml(words) + '</div>');
                }
                if (arr.length > cap) {
                    htmlParts.push('<div style="color:var(--ink-muted);">... +' + (arr.length - cap) + ' additional lines in corpus</div>');
                }
            };
            showSide('f' + rKey, rLines);
            showSide('f' + vKey, vLines);
            linesEl.innerHTML = htmlParts.join('');
        }
    }

    function getPanelById(id) {
        for (var i = 0; i < ROSETTE_PANELS.length; i++) {
            if (ROSETTE_PANELS[i].id === id) return ROSETTE_PANELS[i];
        }
        return ROSETTE_PANELS[4];
    }

    function renderRosetteSection() {
        var mapEl = document.getElementById('codicRosetteMap');
        var facEl = document.getElementById('codicRosetteFacsimile');
        var badgeEl = document.getElementById('codicRosetteViewBadge');
        var svgBtn = document.getElementById('codicRosetteSvgSwitch');
        var toggleBtn = document.getElementById('codicRosetteToggleMode');

        if (mapEl && facEl) {
            if (state.rosetteViewMode === 'diagram') {
                mapEl.classList.remove('codic-hidden');
                facEl.classList.add('codic-hidden');
                if (svgBtn) svgBtn.classList.add('codic-hidden');
                if (badgeEl) badgeEl.textContent = 'Mode: Interactive 3x2 Topology Diagram';
                if (toggleBtn) toggleBtn.textContent = 'Switch to Facsimile View';
            } else {
                mapEl.classList.add('codic-hidden');
                facEl.classList.remove('codic-hidden');
                if (svgBtn) svgBtn.classList.remove('codic-hidden');
                if (badgeEl) {
                    badgeEl.textContent = state.rosetteSourceMode === 'facsimile'
                        ? 'Mode: Yale IIIF Facsimile'
                        : 'Mode: Vector SVG Fallback';
                }
                if (toggleBtn) toggleBtn.textContent = 'Switch to Topology Diagram';
            }
        }

        if (mapEl) {
            mapEl.innerHTML = '';
            for (var i = 0; i < ROSETTE_PANELS.length; i++) {
                var p = ROSETTE_PANELS[i];
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'codic-panel-tile';
                if (p.id === state.rosettePanelId) {
                    btn.classList.add('codic-panel-active');
                }
                btn.innerHTML =
                    '<span class="codic-panel-coord">' + escapeHtml(p.coord) + '</span>' +
                    '<span class="codic-panel-title">' + escapeHtml(p.title) + '</span>' +
                    '<span class="codic-panel-features">' + escapeHtml(p.features) + '</span>' +
                    '<span class="codic-tag">Keys: ' + escapeHtml(p.txKeys.join(', ')) + '</span>';
                btn.addEventListener('click', (function (pid) {
                    return function () {
                        state.rosettePanelId = pid;
                        renderRosetteSection();
                    };
                })(p.id));
                mapEl.appendChild(btn);
            }
        }

        var imgEl = document.getElementById('codicRosetteImg');
        var scanBar = document.getElementById('codicRosetteScanBar');
        if (scanBar) {
            scanBar.innerHTML = '';
            for (var s = 0; s < ROSETTE_SCAN_OPTIONS.length; s++) {
                var opt = ROSETTE_SCAN_OPTIONS[s];
                var sBtn = document.createElement('button');
                sBtn.type = 'button';
                sBtn.className = 'codic-filter-btn' + (s === state.rosetteScanIdx ? ' codic-active' : '');
                sBtn.textContent = opt.label;
                sBtn.addEventListener('click', (function (idx) {
                    return function () {
                        state.rosetteScanIdx = idx;
                        renderRosetteSection();
                    };
                })(s));
                scanBar.appendChild(sBtn);
            }
        }

        if (imgEl) {
            var activeScan = ROSETTE_SCAN_OPTIONS[state.rosetteScanIdx] || ROSETTE_SCAN_OPTIONS[0];
            var iiifSrc = state.folioImages[activeScan.key] || '';
            imgEl.removeAttribute('data-fallback-done');
            imgEl.src = (state.rosetteSourceMode === 'facsimile' && iiifSrc) ? iiifSrc : activeScan.fallback;
            imgEl.alt = activeScan.label;
        }
        if (svgBtn) {
            svgBtn.textContent = state.rosetteSourceMode === 'facsimile' ? 'Switch to Vector SVG' : 'Switch to Yale IIIF';
        }

        var detailEl = document.getElementById('codicRosetteDetail');
        if (detailEl) {
            var active = getPanelById(state.rosettePanelId);
            var txHtml = '';
            if (!state.dataLoaded && !state.dataError) {
                txHtml = '<div>Loading data/transcription_data.json excerpts...</div>';
            } else if (state.dataError) {
                txHtml = '<div>Offline: transcription_data.json unavailable.</div>';
            } else {
                var parts = [];
                for (var t = 0; t < active.txKeys.length; t++) {
                    var tk = active.txKeys[t];
                    var lines = state.transcriptions[tk] || [];
                    parts.push('<div><strong>' + escapeHtml(tk) + ' (' + lines.length + ' lines):</strong></div>');
                    var showN = Math.min(lines.length, 3);
                    for (var l = 0; l < showN; l++) {
                        var row = lines[l];
                        parts.push('<div>L.' + escapeHtml(row.line) + ' &middot; ' + escapeHtml((row.words || []).slice(0, 11).join(' ')) + '</div>');
                    }
                }
                txHtml = parts.join('');
            }

            var neighHtml = '';
            for (var n = 0; n < active.neighbors.length; n++) {
                var nb = getPanelById(active.neighbors[n]);
                neighHtml += '<button type="button" class="codic-neighbor-btn" data-jump-panel="' + escapeHtml(nb.id) + '">&rarr; ' + escapeHtml(nb.coord) + '</button>';
            }

            detailEl.innerHTML =
                '<div class="codic-panel-coord">' + escapeHtml(active.coord) + '</div>' +
                '<h3 style="margin:0.2rem 0 0.35rem; font-size:1.02rem; color:var(--ink);">' + escapeHtml(active.title) + '</h3>' +
                '<p style="margin:0 0 0.45rem; font-size:0.92rem; color:var(--ink);"><strong>Rosettes &amp; Bridges:</strong> ' + escapeHtml(active.rosettes) + '</p>' +
                '<p style="margin:0 0 0.5rem; font-size:0.92rem; color:var(--ink-muted);">' + escapeHtml(active.notes) + '</p>' +
                '<div style="font-size:0.84rem; color:var(--ink-muted);"><strong>Connected Causeway Neighbors:</strong></div>' +
                '<div class="codic-neighbor-row">' + neighHtml + '</div>' +
                '<div style="font-size:0.84rem; color:var(--ink-muted); margin:0.55rem 0 0.25rem;"><strong>Foldout Transcription Excerpt (transcription_data.json):</strong></div>' +
                '<div class="codic-inspector-lines">' + txHtml + '</div>';

            var jumpBtns = detailEl.querySelectorAll('[data-jump-panel]');
            for (var j = 0; j < jumpBtns.length; j++) {
                jumpBtns[j].addEventListener('click', function (ev) {
                    state.rosettePanelId = ev.currentTarget.getAttribute('data-jump-panel') || 's';
                    renderRosetteSection();
                });
            }
        }
    }

    function renderAnomalies() {
        var grid = document.getElementById('codicAnomalyGrid');
        if (!grid) return;
        grid.innerHTML = '';

        for (var i = 0; i < ANOMALIES.length; i++) {
            var item = ANOMALIES[i];
            if (state.anomalyFilter !== 'all' && item.cat !== state.anomalyFilter) continue;

            var card = document.createElement('article');
            card.className = 'codic-anomaly-card codic-cat-' + item.cat;
            card.innerHTML =
                '<div class="codic-anomaly-head">' +
                '  <span class="codic-tag">' + escapeHtml(item.catLabel) + '</span>' +
                '  <span class="codic-tag codic-tag-currier-b">' + escapeHtml(item.folio) + '</span>' +
                '</div>' +
                '<h3 class="codic-anomaly-title">' + escapeHtml(item.title) + '</h3>' +
                '<p class="codic-anomaly-body">' + escapeHtml(item.detail) + '</p>';
            grid.appendChild(card);
        }
    }

    function bindEvents() {
        var qFilters = document.querySelectorAll('[data-quire-filter]');
        for (var i = 0; i < qFilters.length; i++) {
            qFilters[i].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                state.quireFilter = btn.getAttribute('data-quire-filter') || 'all';
                for (var j = 0; j < qFilters.length; j++) {
                    qFilters[j].classList.toggle('codic-active', qFilters[j] === btn);
                }
                var cur = getSelectedQuire();
                if (!matchesQuireFilter(cur, state.quireFilter)) {
                    for (var k = 0; k < QUIRES.length; k++) {
                        if (matchesQuireFilter(QUIRES[k], state.quireFilter)) {
                            state.selectedQuireId = QUIRES[k].id;
                            break;
                        }
                    }
                }
                renderQuireView();
            });
        }

        var inspImg = document.getElementById('codicInspectorImg');
        if (inspImg) {
            inspImg.addEventListener('error', function () {
                if (inspImg.getAttribute('data-fallback-done')) return;
                inspImg.setAttribute('data-fallback-done', '1');
                inspImg.src = getLocalSvgPath(state.selectedFolio);
            });
        }

        var inspBtn = document.getElementById('codicInspectorSourceBtn');
        if (inspBtn) {
            inspBtn.addEventListener('click', function () {
                state.inspectorMode = state.inspectorMode === 'facsimile' ? 'svg' : 'facsimile';
                renderFolioInspector();
            });
        }

        var rosToggle = document.getElementById('codicRosetteToggleMode');
        if (rosToggle) {
            rosToggle.addEventListener('click', function () {
                state.rosetteViewMode = state.rosetteViewMode === 'diagram' ? 'facsimile' : 'diagram';
                renderRosetteSection();
            });
        }

        var rosSvgBtn = document.getElementById('codicRosetteSvgSwitch');
        if (rosSvgBtn) {
            rosSvgBtn.addEventListener('click', function () {
                state.rosetteSourceMode = state.rosetteSourceMode === 'facsimile' ? 'svg' : 'facsimile';
                renderRosetteSection();
            });
        }

        var rosImg = document.getElementById('codicRosetteImg');
        if (rosImg) {
            rosImg.addEventListener('error', function () {
                if (rosImg.getAttribute('data-fallback-done')) return;
                rosImg.setAttribute('data-fallback-done', '1');
                var opt = ROSETTE_SCAN_OPTIONS[state.rosetteScanIdx] || ROSETTE_SCAN_OPTIONS[0];
                rosImg.src = opt.fallback;
            });
        }

        var aFilters = document.querySelectorAll('[data-anomaly-filter]');
        for (var a = 0; a < aFilters.length; a++) {
            aFilters[a].addEventListener('click', function (ev) {
                var btn = ev.currentTarget;
                state.anomalyFilter = btn.getAttribute('data-anomaly-filter') || 'all';
                for (var j = 0; j < aFilters.length; j++) {
                    aFilters[j].classList.toggle('codic-active', aFilters[j] === btn);
                }
                renderAnomalies();
            });
        }
    }

    function loadCorpusData() {
        var badge = document.getElementById('codicCorpusBadge');
        var fetchJson = function (url) {
            return fetch(url).then(function (resp) {
                if (!resp.ok) throw new Error('HTTP ' + resp.status);
                return resp.json();
            });
        };

        Promise.all([
            fetchJson('data/folio_images.json'),
            fetchJson('data/transcription_data.json')
        ]).then(function (results) {
            state.folioImages = results[0] || {};
            state.transcriptions = results[1] || {};
            state.dataLoaded = true;
            state.dataError = false;

            var txKeys = Object.keys(state.transcriptions);
            var totalLines = 0;
            for (var i = 0; i < txKeys.length; i++) {
                var arr = state.transcriptions[txKeys[i]];
                if (Array.isArray(arr)) totalLines += arr.length;
            }
            if (badge) {
                badge.textContent = '20 Quires · ' + Object.keys(state.folioImages).length + ' IIIF Plates · ' + txKeys.length + ' Corpus Keys (' + totalLines + ' Lines)';
            }
            renderQuireView();
            renderRosetteSection();
        }).catch(function () {
            state.folioImages = window.FOLIO_IMAGES_DATA || window.FOLIO_IMAGES || {};
            state.transcriptions = window.TRANSCRIPTION_DATA || {};
            var hasPreloaded = Object.keys(state.transcriptions).length > 0;
            state.dataLoaded = hasPreloaded;
            state.dataError = !hasPreloaded;
            if (badge) {
                badge.textContent = hasPreloaded
                    ? '20 Quires · Preloaded Corpus Data'
                    : '20 Quires · Corpus JSON Offline (Serve over HTTP to join live lines)';
            }
            renderQuireView();
            renderRosetteSection();
        });
    }

    function initCodicology() {
        bindEvents();
        renderQuireView();
        renderRosetteSection();
        renderAnomalies();
        loadCorpusData();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCodicology);
    } else {
        initCodicology();
    }
})();
