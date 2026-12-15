/* THE MECHANICAL VOYNICH - WEBGL 3D CARTOON CAST & INDEPENDENT BATHING LADIES */
(function () {
    'use strict';

    var FOLIO_SPRITES = {
        f25v: 'assets/sprites/f25v_dragon.png',
        f73r: 'assets/sprites/f73r_lizard.png',
        f116v: 'assets/sprites/f116v_goat.png',
        f73v: 'assets/sprites/f73v_archer.png',
        f79v_mermaid: 'assets/cels/f79v_mermaid_idle.png',
        f79v_fox: 'assets/cels/f79v_fox_idle.png',
        f79v_hound: 'assets/cels/f79v_hound_idle.png',
        f79v_redbeast: 'assets/cels/f79v_redbeast_idle.png',
        f80v_cloudbadger: 'assets/cels/f80v_cloudbadger_idle.png',
        f70v1_greenram: 'assets/cels/f70v1_greenram_idle.png',
        f71r_whiteram: 'assets/cels/f71r_whiteram_idle.png',
        f71v_pinkbull: 'assets/cels/f71v_pinkbull_idle.png',
        f72r1_redbull: 'assets/cels/f72r1_redbull_idle.png',
        f72r3_crayfish: 'assets/cels/f72r3_crayfish_idle.png',
        f70v2_pisces: 'assets/cels/f70v2_pisces_idle.png',
        f72v3_leolion: 'assets/cels/f72v3_leolion_idle.png'
    };

    var CEL_SOURCES = {
        f25v: 'assets/cels/f25v_dragon_cel.png',
        f73r: 'assets/cels/f73r_lizard_cel.png',
        f116v: 'assets/cels/f116v_goat_cel.png',
        f73v: 'assets/cels/f73v_archer_cel.png',
        f79v_mermaid: 'assets/cels/f79v_mermaid_cel.png',
        f79v_fox: 'assets/cels/f79v_fox_cel.png',
        f79v_hound: 'assets/cels/f79v_hound_cel.png',
        f79v_redbeast: 'assets/cels/f79v_redbeast_cel.png',
        f80v_cloudbadger: 'assets/cels/f80v_cloudbadger_cel.png',
        f70v1_greenram: 'assets/cels/f70v1_greenram_cel.png',
        f71r_whiteram: 'assets/cels/f71r_whiteram_cel.png',
        f71v_pinkbull: 'assets/cels/f71v_pinkbull_cel.png',
        f72r1_redbull: 'assets/cels/f72r1_redbull_cel.png',
        f72r3_crayfish: 'assets/cels/f72r3_crayfish_cel.png',
        f70v2_pisces: 'assets/cels/f70v2_pisces_cel.png',
        f72v3_leolion: 'assets/cels/f72v3_leolion_cel.png',
        bathers: 'assets/cels/f78r_bathers_cel.png',
        pool: 'assets/cels/f78r_pool_backdrop.png'
    };

    var CEL_IDLE_SOURCES = {
        f25v: 'assets/cels/f25v_dragon_idle.png',
        f73r: 'assets/cels/f73r_lizard_idle.png',
        f116v: 'assets/cels/f116v_goat_idle.png',
        f73v: 'assets/cels/f73v_archer_idle.png',
        f79v_mermaid: 'assets/cels/f79v_mermaid_idle.png',
        f79v_fox: 'assets/cels/f79v_fox_idle.png',
        f79v_hound: 'assets/cels/f79v_hound_idle.png',
        f79v_redbeast: 'assets/cels/f79v_redbeast_idle.png',
        f80v_cloudbadger: 'assets/cels/f80v_cloudbadger_idle.png',
        f70v1_greenram: 'assets/cels/f70v1_greenram_idle.png',
        f71r_whiteram: 'assets/cels/f71r_whiteram_idle.png',
        f71v_pinkbull: 'assets/cels/f71v_pinkbull_idle.png',
        f72r1_redbull: 'assets/cels/f72r1_redbull_idle.png',
        f72r3_crayfish: 'assets/cels/f72r3_crayfish_idle.png',
        f70v2_pisces: 'assets/cels/f70v2_pisces_idle.png',
        f72v3_leolion: 'assets/cels/f72v3_leolion_idle.png'
    };

    var CEL_FRAME_ORDER = {
        f73r: [1, 0, 3, 2],
        f79v_hound: [3, 2, 1, 0],
        f79v_redbeast: [3, 0, 2, 1],
        f80v_cloudbadger: [1, 0, 2, 3],
        f70v1_greenram: [3, 1, 0, 2],
        f72v3_leolion: [3, 0, 2, 1],
        f25v_black_devil: [0, 1, 3, 2]
    };

    function resolveCelFrame(charId, stepIdx) {
        var seq = CEL_FRAME_ORDER[charId] || [0, 1, 2, 3];
        var n = seq.length || 4;
        var raw = Math.floor(Number(stepIdx) || 0);
        return seq[((raw % n) + n) % n];
    }

    var celCache = {};
    function getCelImage(key) {
        if (!key) return null;
        var celUrl = CEL_SOURCES[key] || ('assets/cels/' + key + '_cel.png');
        if (!celCache[key]) {
            var img = new Image();
            img.src = celUrl;
            celCache[key] = img;
        }
        var im = celCache[key];
        return (im && im.complete && im.naturalWidth > 0) ? im : null;
    }

    function allWalkerCelsReady() {
        return WALKERS.every(function (wk) {
            return Boolean(getCelImage(wk.id));
        });
    }

    var WALKERS = [
        { id: 'f25v', src: FOLIO_SPRITES.f25v, label: 'f25v · otaiin', title: 'Leaf-Chewing Dragon ("Devil Guy")', x: 60, speed: 22, dir: 1, yaw: 1.57, scale: 0.72, celScale: 0.94, gaitFreq: 3.1, phase: 0.0, idleEvery: 11.5 },
        { id: 'f73r', src: FOLIO_SPRITES.f73r, label: 'f73r · Scorpius', title: 'Scorpio Spiky Lizard-Dragon', x: 130, speed: 24, dir: -1, yaw: -1.57, scale: 0.68, celScale: 0.90, gaitFreq: 3.4, phase: 1.7, idleEvery: 13.0 },
        { id: 'f116v', src: FOLIO_SPRITES.f116v, label: 'f116v · michiton', title: 'Final-Folio Horned Goat', x: 200, speed: 19, dir: 1, yaw: 1.57, scale: 0.66, celScale: 0.84, gaitFreq: 2.8, phase: 3.1, idleEvery: 14.5 },
        { id: 'f73v', src: FOLIO_SPRITES.f73v, label: 'f73v · Sagittarius', title: 'Northern Italian Crossbowman', x: 270, speed: 16, dir: -1, yaw: -1.57, scale: 0.68, celScale: 0.90, gaitFreq: 2.5, phase: 4.4, idleEvery: 12.0 },
        { id: 'f79v_mermaid', src: FOLIO_SPRITES.f79v_mermaid, label: 'f79v · Mermaid', title: 'Spotted-Tail Pool Mermaid', x: 340, speed: 18, dir: 1, yaw: 1.57, scale: 0.72, celScale: 0.96, gaitFreq: 2.6, phase: 0.8, idleEvery: 15.0 },
        { id: 'f79v_fox', src: FOLIO_SPRITES.f79v_fox, label: 'f79v · Spotted Fox', title: 'Spotted Pool Fox / Weasel', x: 410, speed: 25, dir: -1, yaw: -1.57, scale: 0.64, celScale: 0.82, gaitFreq: 3.4, phase: 2.3, idleEvery: 11.5 },
        { id: 'f79v_hound', src: FOLIO_SPRITES.f79v_hound, label: 'f79v · Curled Hound', title: 'Curled-Tail Tan Hound', x: 480, speed: 23, dir: 1, yaw: 1.57, scale: 0.66, celScale: 0.86, gaitFreq: 3.2, phase: 1.1, idleEvery: 13.5 },
        { id: 'f79v_redbeast', src: FOLIO_SPRITES.f79v_redbeast, label: 'f79v · Red Beast', title: 'Crimson Pool Badger', x: 550, speed: 20, dir: -1, yaw: -1.57, scale: 0.62, celScale: 0.78, gaitFreq: 3.0, phase: 3.7, idleEvery: 12.5 },
        { id: 'f80v_cloudbadger', src: FOLIO_SPRITES.f80v_cloudbadger, label: 'f80v · Cloud Badger', title: 'Striped Cloud Badger', x: 620, speed: 17, dir: 1, yaw: 1.57, scale: 0.62, celScale: 0.78, gaitFreq: 2.7, phase: 2.9, idleEvery: 16.0 },
        { id: 'f70v1_greenram', src: FOLIO_SPRITES.f70v1_greenram, label: 'f70v1 · Aries Green', title: 'Light Aries Green-Backed Ram', x: 690, speed: 20, dir: -1, yaw: -1.57, scale: 0.70, celScale: 0.92, gaitFreq: 2.9, phase: 0.4, idleEvery: 14.0 },
        { id: 'f71r_whiteram', src: FOLIO_SPRITES.f71r_whiteram, label: 'f71r · Aries Cream', title: 'Dark Aries Cream Grazing Ram', x: 760, speed: 21, dir: 1, yaw: 1.57, scale: 0.70, celScale: 0.92, gaitFreq: 2.9, phase: 4.1, idleEvery: 12.2 },
        { id: 'f71v_pinkbull', src: FOLIO_SPRITES.f71v_pinkbull, label: 'f71v · Taurus Rose', title: 'Taurus Pale Rose-Ochre Bull', x: 830, speed: 18, dir: -1, yaw: -1.57, scale: 0.74, celScale: 0.96, gaitFreq: 2.6, phase: 1.9, idleEvery: 17.0 },
        { id: 'f72r1_redbull', src: FOLIO_SPRITES.f72r1_redbull, label: 'f72r1 · Taurus Crimson', title: 'Taurus Deep-Crimson Bull', x: 900, speed: 22, dir: 1, yaw: 1.57, scale: 0.76, celScale: 0.98, gaitFreq: 2.9, phase: 3.3, idleEvery: 13.8 },
        { id: 'f72r3_crayfish', src: FOLIO_SPRITES.f72r3_crayfish, label: 'f72r3 · Cancer', title: 'Cancer Crimson Crayfish', x: 970, speed: 18, dir: -1, yaw: -1.57, scale: 0.62, celScale: 0.80, gaitFreq: 3.2, phase: 0.6, idleEvery: 11.2 },
        { id: 'f70v2_pisces', src: FOLIO_SPRITES.f70v2_pisces, label: 'f70v2 · Pisces', title: 'Pisces Tied Silver-Blue Fish', x: 1040, speed: 18, dir: 1, yaw: 1.57, scale: 0.68, celScale: 0.90, gaitFreq: 2.6, phase: 2.5, idleEvery: 15.5 },
        { id: 'f72v3_leolion', src: FOLIO_SPRITES.f72v3_leolion, label: 'f72v3 · Leo', title: 'Leo Tufted-Tail Heraldic Lion', x: 1110, speed: 22, dir: -1, yaw: -1.57, scale: 0.76, celScale: 0.98, gaitFreq: 2.9, phase: 1.4, idleEvery: 14.2 }
    ];

    /* ----------------------------------------------------------------------
       PART I: 6 INDEPENDENTLY ANIMATED BATHING LADIES (f78r PEN & WASH SKETCH)
       ---------------------------------------------------------------------- */
    var BATHERS = [
        { xFrac: 0.11, action: 'pouring', cycle: 7.4, phase: 0.2, curlTone: '#7B6552', skin: '#E6DDD0', skinShade: '#D2C5B3', style: 'long' },
        { xFrac: 0.26, action: 'washing_hair', cycle: 6.6, phase: 1.3, curlTone: '#8C755E', skin: '#E5DCD0', skinShade: '#D0C3B0', style: 'waves' },
        { xFrac: 0.42, action: 'splashing', cycle: 6.0, phase: 2.1, curlTone: '#6F5A48', skin: '#E7DED1', skinShade: '#D3C6B4', style: 'bob' },
        { xFrac: 0.58, action: 'lounging', cycle: 8.5, phase: 0.9, curlTone: '#89735B', skin: '#E6DDD0', skinShade: '#D1C4B1', style: 'floating' },
        { xFrac: 0.74, action: 'sponging', cycle: 7.2, phase: 3.4, curlTone: '#755F4C', skin: '#E5DCCF', skinShade: '#CFC2AF', style: 'crown' },
        { xFrac: 0.89, action: 'under_spout', cycle: 6.4, phase: 2.7, curlTone: '#806A54', skin: '#E6DDD0', skinShade: '#D2C5B3', style: 'long' }
    ];

    var batherCanvas = null;
    var batherCtx = null;
    var vellumPattern = null;
    var batherHoverX = -1;
    var batherDrops = [];
    var batherBubbles = [];
    var batherSteams = [];

    function ensureVellumPattern(ctx) {
        if (vellumPattern) return vellumPattern;
        var pCan = document.createElement('canvas');
        pCan.width = 96;
        pCan.height = 96;
        var pCtx = pCan.getContext('2d');
        pCtx.fillStyle = 'rgba(230, 221, 208, 0.0)';
        pCtx.fillRect(0, 0, 96, 96);
        for (var i = 0; i < 420; i++) {
            var x = (i * 53 + (i % 7) * 19) % 96;
            var y = (i * 37 + (i % 11) * 13) % 96;
            pCtx.fillStyle = (i % 3 === 0) ? 'rgba(90, 70, 52, 0.085)' : 'rgba(248, 243, 232, 0.09)';
            pCtx.fillRect(x, y, 1 + (i % 2), 1);
        }
        pCtx.strokeStyle = 'rgba(110, 88, 66, 0.065)';
        pCtx.lineWidth = 0.7;
        for (var h = 0; h < 24; h++) {
            var hx = (h * 29) % 96;
            var hy = (h * 41) % 96;
            pCtx.beginPath();
            pCtx.moveTo(hx, hy);
            pCtx.lineTo(hx + 6, hy + 4);
            pCtx.stroke();
        }
        vellumPattern = ctx.createPattern(pCan, 'repeat');
        return vellumPattern;
    }

    function quillLine(ctx, x0, y0, x1, y1, width, alpha) {
        ctx.strokeStyle = 'rgba(88, 68, 52, ' + (alpha || 0.85) + ')';
        ctx.lineWidth = width || 0.9;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
    }

    function drawArmSegment(ctx, x0, y0, ang, len, thick, skinCol, shadeCol, jit) {
        var x1 = x0 + Math.cos(ang) * len;
        var y1 = y0 + Math.sin(ang) * len;
        var mx = (x0 + x1) * 0.5 + jit * 0.35;
        var my = (y0 + y1) * 0.5 - jit * 0.25;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(mx, my, x1, y1);
        ctx.strokeStyle = '#5B4736';
        ctx.lineWidth = thick + 1.25;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo(mx, my, x1, y1);
        ctx.strokeStyle = skinCol;
        ctx.lineWidth = Math.max(1.2, thick - 0.15);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x0, y0 + 0.5);
        ctx.lineTo(x1, y1 + 0.5);
        ctx.strokeStyle = 'rgba(92, 72, 54, 0.35)';
        ctx.lineWidth = 0.6;
        ctx.stroke();
        return [x1, y1];
    }

    function drawIndependentBather(ctx, b, cx, waterY, sc, t, isHover, pat) {
        var localT = (t + b.phase) % b.cycle;
        var p = (localT / b.cycle) * Math.PI * 2.0;
        var boost = isHover ? 1.5 : 1.0;
        var boil = Math.floor(t * 2.5);
        var jit = Math.sin(boil * 2.3 + b.phase * 5.0) * 0.55;

        var bodyBob = Math.sin(t * 1.2 + b.phase) * 1.1 * sc;
        var shoulderY = waterY + 2.5 * sc + bodyBob;
        var headTilt = Math.sin(p) * 0.10 * boost;
        var armLAng = -2.35;
        var armRAng = -0.80;
        var shoulderShiftX = 0;

        if (b.action === 'pouring') {
            var lift = 0.5 + 0.5 * Math.sin(p);
            armRAng = -Math.PI * 0.62 - lift * 0.72;
            armLAng = -Math.PI * 0.30 + Math.sin(p * 2.0) * 0.25;
            headTilt = -0.14 * lift;
        } else if (b.action === 'washing_hair') {
            var lather = Math.sin(p * 2.0);
            armLAng = -Math.PI * 0.62 + lather * 0.28;
            armRAng = -Math.PI * 0.38 - lather * 0.28;
            headTilt = lather * 0.16;
        } else if (b.action === 'splashing') {
            var scoop = Math.sin(p * 2.0);
            armLAng = Math.PI * 0.72 - Math.max(0, scoop) * 0.85 * boost;
            armRAng = Math.PI * 0.28 + Math.max(0, -scoop) * 0.85 * boost;
            bodyBob += Math.abs(scoop) * 1.2 * sc;
            shoulderY = waterY + 2.5 * sc + bodyBob;
        } else if (b.action === 'lounging') {
            shoulderY = waterY + 4.8 * sc + Math.sin(t * 1.4 + b.phase) * 1.6 * sc;
            headTilt = -0.22 + Math.sin(p) * 0.08;
            armLAng = -2.65 + Math.sin(p) * 0.35;
            armRAng = -0.55 + Math.cos(p) * 0.18;
        } else if (b.action === 'sponging') {
            var dip = Math.sin(p);
            armRAng = dip > 0 ? (-1.25 - dip * 0.55) : (0.55 - dip * 0.25);
            armLAng = -2.2 + Math.sin(p * 2.0) * 0.32 * boost;
        } else if (b.action === 'under_spout') {
            shoulderShiftX = Math.sin(p) * 2.2 * sc;
            headTilt = Math.sin(p * 2.0) * 0.14;
            armLAng = -2.0 + Math.sin(p * 2.0) * 0.45;
            armRAng = -1.15 - Math.sin(p * 2.0) * 0.45;
        }

        if (isHover) {
            armLAng -= 0.35 * Math.abs(Math.sin(t * 9.0));
            armRAng += 0.35 * Math.abs(Math.cos(t * 9.0));
        }

        var torsoX = cx + shoulderShiftX;
        var headX = torsoX + Math.sin(headTilt) * 3.0 * sc;
        var headY = shoulderY - 9.2 * sc;

        // Quill-inked water ripple arcs around waist
        var ripR = (10.0 + 2.4 * Math.sin(t * 2.6 + b.phase)) * sc;
        ctx.beginPath();
        ctx.ellipse(torsoX, waterY + 1.5 * sc, ripR, 2.1 * sc, 0, Math.PI * 0.1, Math.PI * 0.9);
        ctx.strokeStyle = 'rgba(82, 65, 50, 0.45)';
        ctx.lineWidth = Math.max(0.65, 0.8 * sc);
        ctx.stroke();

        // Sketched f78r parchment coif / wavy back locks drawn in sepia quill lines
        ctx.save();
        ctx.translate(headX, headY);
        ctx.rotate(headTilt);
        ctx.beginPath();
        if (b.style === 'floating') {
            ctx.ellipse(-2.0 * sc, 1.8 * sc, 6.8 * sc, 4.0 * sc, -0.3, 0, Math.PI * 2);
        } else {
            ctx.moveTo(-4.6 * sc, -1.6 * sc);
            ctx.quadraticCurveTo(-6.3 * sc, 4.8 * sc, -5.0 * sc, 9.6 * sc);
            ctx.lineTo(4.8 * sc, 9.6 * sc);
            ctx.quadraticCurveTo(6.1 * sc, 4.8 * sc, 4.6 * sc, -1.6 * sc);
            ctx.arc(0, -1.3 * sc, 4.9 * sc, 0, Math.PI, true);
        }
        ctx.fillStyle = '#DBD0BE';
        ctx.fill();
        ctx.strokeStyle = '#5A4635';
        ctx.lineWidth = Math.max(0.7, 0.85 * sc);
        ctx.stroke();
        // Scalloped curl rings typical of Beinecke f78r bathers
        ctx.strokeStyle = b.curlTone;
        ctx.lineWidth = 0.65;
        for (var ci = -3; ci <= 3; ci++) {
            ctx.beginPath();
            ctx.arc(ci * 1.45 * sc, -3.5 * sc + Math.abs(ci) * 0.45 * sc, 1.35 * sc, 0, Math.PI * 1.35);
            ctx.stroke();
        }
        ctx.restore();

        // Uncolored raw calfskin parchment torso + fine pen hatching along rib/shadow edge
        ctx.beginPath();
        ctx.moveTo(torsoX - 5.8 * sc, waterY + 3.0 * sc);
        ctx.quadraticCurveTo(torsoX - 5.2 * sc + jit * 0.4, shoulderY - 3.0 * sc, torsoX - 1.9 * sc, shoulderY - 3.6 * sc);
        ctx.lineTo(torsoX + 1.9 * sc, shoulderY - 3.6 * sc);
        ctx.quadraticCurveTo(torsoX + 5.2 * sc - jit * 0.4, shoulderY - 3.0 * sc, torsoX + 5.8 * sc, waterY + 3.0 * sc);
        ctx.closePath();
        ctx.fillStyle = b.skin;
        ctx.fill();
        if (pat) {
            ctx.fillStyle = pat;
            ctx.fill();
        }
        ctx.strokeStyle = '#5A4635';
        ctx.lineWidth = Math.max(0.75, 0.85 * sc);
        ctx.stroke();
        // Subtle anatomical collar & shoulder pen ticks characteristic of f78r figures
        quillLine(ctx, torsoX - 3.2 * sc, shoulderY - 0.5 * sc, torsoX - 1.4 * sc, shoulderY + 0.6 * sc, 0.6, 0.45);
        quillLine(ctx, torsoX + 1.4 * sc, shoulderY + 0.6 * sc, torsoX + 3.2 * sc, shoulderY - 0.5 * sc, 0.6, 0.45);
        quillLine(ctx, torsoX - 4.4 * sc, waterY - 1.5 * sc, torsoX - 2.6 * sc, waterY - 0.5 * sc, 0.55, 0.35);
        quillLine(ctx, torsoX - 4.2 * sc, waterY + 0.2 * sc, torsoX - 2.3 * sc, waterY + 1.1 * sc, 0.55, 0.35);

        // Articulated arms with sketched pen contours + muted MS 408 vessels/props
        var lHand = drawArmSegment(ctx, torsoX - 4.5 * sc, shoulderY - 1.4 * sc, armLAng, 8.2 * sc, 2.0 * sc, b.skin, b.skinShade, jit);
        var rHand = drawArmSegment(ctx, torsoX + 4.5 * sc, shoulderY - 1.4 * sc, armRAng, 8.2 * sc, 2.0 * sc, b.skin, b.skinShade, -jit);

        if (b.action === 'pouring') {
            var pourLift = 0.5 + 0.5 * Math.sin(p);
            ctx.save();
            ctx.translate(rHand[0], rHand[1] - 1.0 * sc);
            ctx.rotate(-0.6 - pourLift * 0.9);
            ctx.fillStyle = '#D7C4AE';
            ctx.strokeStyle = '#5A4635';
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.ellipse(0, 0, 2.8 * sc, 3.6 * sc, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
            if (pourLift > 0.55) {
                ctx.beginPath();
                ctx.moveTo(rHand[0] - 2.2 * sc, rHand[1]);
                ctx.quadraticCurveTo(torsoX - 1.5 * sc, shoulderY - 3.0 * sc, torsoX - 2.0 * sc, waterY + 2.0 * sc);
                ctx.strokeStyle = 'rgba(104, 128, 96, 0.65)';
                ctx.lineWidth = Math.max(0.9, 1.4 * sc);
                ctx.stroke();
            }
        } else if (b.action === 'washing_hair' && Math.random() < 0.05) {
            batherBubbles.push({
                x: headX + (Math.random() - 0.5) * 8 * sc,
                y: headY - 3 * sc,
                vx: (Math.random() - 0.5) * 4,
                vy: -7 - Math.random() * 6,
                r: (1.2 + Math.random() * 1.1) * sc,
                life: 1.0
            });
        } else if (b.action === 'splashing' && (Math.random() < 0.10 || isHover)) {
            batherDrops.push({
                x: (Math.random() < 0.5 ? lHand[0] : rHand[0]),
                y: waterY - sc,
                vx: (Math.random() - 0.5) * 22,
                vy: -19 - Math.random() * 14,
                life: 1.0
            });
        } else if (b.action === 'lounging') {
            ctx.fillStyle = '#E6DDD0';
            ctx.strokeStyle = '#5A4635';
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.ellipse(lHand[0], lHand[1], 2.2 * sc, 1.5 * sc, 0.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        } else if (b.action === 'sponging') {
            ctx.fillStyle = '#708663';
            ctx.strokeStyle = '#5A4635';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.ellipse(rHand[0], rHand[1], 2.3 * sc, 1.8 * sc, 0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }

        // Narrow oblong MS 408 inked medieval head with continuous brow-nose quill line
        ctx.save();
        ctx.translate(headX, headY);
        ctx.rotate(headTilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, 4.1 * sc, 5.1 * sc, 0, 0, Math.PI * 2);
        ctx.fillStyle = b.skin;
        ctx.fill();
        if (pat) {
            ctx.fillStyle = pat;
            ctx.fill();
        }
        ctx.strokeStyle = '#5A4635';
        ctx.lineWidth = Math.max(0.7, 0.85 * sc);
        ctx.stroke();

        // Scalloped hairline curl rim in sepia ink (no dark solid helmet)
        ctx.beginPath();
        ctx.arc(0, -1.2 * sc, 4.3 * sc, Math.PI * 1.12, Math.PI * 1.88);
        ctx.strokeStyle = '#5A4635';
        ctx.lineWidth = 0.9;
        ctx.stroke();

        if (b.style === 'crown') {
            ctx.beginPath();
            ctx.moveTo(-3.6 * sc, -4.4 * sc);
            ctx.lineTo(-2.1 * sc, -6.6 * sc);
            ctx.lineTo(0.0, -5.0 * sc);
            ctx.lineTo(2.1 * sc, -6.6 * sc);
            ctx.lineTo(3.6 * sc, -4.4 * sc);
            ctx.closePath();
            ctx.fillStyle = '#CFC0A3';
            ctx.fill();
            ctx.strokeStyle = '#5A4635';
            ctx.lineWidth = 0.8;
            ctx.stroke();
        }

        // Authentic Voynich f78r brow ridge connected cleanly into vertical nose stroke
        ctx.strokeStyle = '#523F30';
        ctx.fillStyle = '#473628';
        ctx.lineWidth = Math.max(0.6, 0.72 * sc);
        ctx.beginPath();
        ctx.moveTo(-2.4 * sc, -1.4 * sc);
        ctx.lineTo(-0.3 * sc, -1.5 * sc);
        ctx.lineTo(-0.1 * sc, 1.1 * sc);
        ctx.moveTo(0.5 * sc, -1.5 * sc);
        ctx.lineTo(2.4 * sc, -1.3 * sc);
        ctx.stroke();

        var isBlink = b.action === 'lounging' || ((t * 0.8 + b.phase) % 4.3 < 0.14);
        if (isBlink) {
            ctx.beginPath();
            ctx.moveTo(-2.3 * sc, -0.3 * sc);
            ctx.lineTo(-0.9 * sc, -0.2 * sc);
            ctx.moveTo(0.9 * sc, -0.2 * sc);
            ctx.lineTo(2.3 * sc, -0.3 * sc);
            ctx.stroke();
        } else {
            ctx.beginPath();
            ctx.arc(-1.55 * sc, -0.4 * sc, 0.58 * sc, 0, Math.PI * 2);
            ctx.arc(1.55 * sc, -0.4 * sc, 0.58 * sc, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.beginPath();
        ctx.moveTo(-0.95 * sc, 2.2 * sc);
        ctx.lineTo(0.95 * sc, 2.2 * sc);
        ctx.stroke();
        ctx.restore();
    }

    function renderBathersFrame(dt, t) {
        if (!batherCanvas || !batherCtx) return;
        var rect = batherCanvas.getBoundingClientRect();
        var w = Math.max(180, Math.floor(rect.width));
        var h = Math.max(54, Math.floor(rect.height));
        var dpr = Math.min(2, window.devicePixelRatio || 1);
        if (batherCanvas.width !== Math.floor(w * dpr) || batherCanvas.height !== Math.floor(h * dpr)) {
            batherCanvas.width = Math.floor(w * dpr);
            batherCanvas.height = Math.floor(h * dpr);
        }
        var ctx = batherCtx;
        var pat = ensureVellumPattern(ctx);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        var sc = Math.max(0.75, Math.min(1.45, h / 66.0));
        var waterY = h * 0.56;

        var poolCel = getCelImage('pool');
        var bathersCel = getCelImage('bathers');
        if (poolCel && bathersCel) {
            ctx.drawImage(poolCel, 0, 0, w, h);

            var hoveredCelIdx = -1;
            if (batherHoverX >= 0) {
                var bestCd = 9999;
                for (var hci = 0; hci < BATHERS.length; hci++) {
                    var cd = Math.abs(BATHERS[hci].xFrac * w - batherHoverX);
                    if (cd < bestCd && cd < 32 * sc) {
                        bestCd = cd;
                        hoveredCelIdx = hci;
                    }
                }
            }

            var cellW = 256;
            var figH = Math.max(30, h * 0.62);
            var waistLineY = h * 0.72;

            for (var cbi = 0; cbi < BATHERS.length; cbi++) {
                var cbr = BATHERS[cbi];
                var clocal = (t + cbr.phase) % cbr.cycle;
                var cp = (clocal / cbr.cycle) * Math.PI * 2.0;
                var isHov = (cbi === hoveredCelIdx);
                var amp = isHov ? 1.45 : 1.0;

                var cellIdx = cbi;
                if (cbr.action === 'sponging') {
                    cellIdx = Math.sin(cp) >= 0 ? 4 : 5;
                } else if (cbr.action === 'under_spout') {
                    cellIdx = Math.sin(cp) >= 0 ? 6 : 7;
                }

                var cxPos = cbr.xFrac * w + (cbr.action === 'under_spout' ? Math.sin(cp) * 2.0 * sc : 0);
                var cyBob = Math.sin(t * 1.2 + cbr.phase) * 1.1 * sc * amp;
                var sway = Math.sin(cp) * 0.045 * amp;

                if (cbr.action === 'splashing' && (Math.random() < 0.09 || isHov)) {
                    batherDrops.push({
                        x: cxPos + (Math.random() - 0.5) * 12 * sc,
                        y: waistLineY - 5 * sc,
                        vx: (Math.random() - 0.5) * 20,
                        vy: -16 - Math.random() * 12,
                        life: 1.0
                    });
                } else if (cbr.action === 'washing_hair' && Math.random() < 0.04) {
                    batherBubbles.push({
                        x: cxPos + (Math.random() - 0.5) * 9 * sc,
                        y: waistLineY - figH * 0.7,
                        vx: (Math.random() - 0.5) * 4,
                        vy: -6 - Math.random() * 5,
                        r: (1.1 + Math.random() * 1.0) * sc,
                        life: 1.0
                    });
                }

                ctx.save();
                ctx.translate(cxPos, waistLineY + cyBob);
                ctx.rotate(sway);
                ctx.drawImage(bathersCel, cellIdx * cellW, 0, cellW, cellW, -figH * 0.5, -figH + 2 * sc, figH, figH);
                ctx.restore();
            }

            // Semi-transparent sage watercolor wash overlapping lower waists so bathers sit inside the f78r basin
            ctx.beginPath();
            ctx.ellipse(w * 0.50, h * 0.80, w * 0.45, h * 0.16, 0, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(124, 146, 114, 0.48)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(84, 66, 51, 0.34)';
            ctx.lineWidth = 0.75;
            for (var wh = 0; wh < BATHERS.length; wh++) {
                var rpx = BATHERS[wh].xFrac * w;
                var rxR = (10.0 + 2.5 * Math.sin(t * 2.5 + BATHERS[wh].phase)) * sc;
                ctx.beginPath();
                ctx.ellipse(rpx, waistLineY + 1.5 * sc, rxR, 2.0 * sc, 0, 0, Math.PI);
                ctx.stroke();
            }

            for (var cu = batherBubbles.length - 1; cu >= 0; cu--) {
                var cbu = batherBubbles[cu];
                cbu.x += cbu.vx * dt;
                cbu.y += cbu.vy * dt;
                cbu.life -= dt * 0.75;
                if (cbu.life <= 0) {
                    batherBubbles.splice(cu, 1);
                    continue;
                }
                ctx.beginPath();
                ctx.arc(cbu.x, cbu.y, cbu.r, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(88, 68, 52, ' + (cbu.life * 0.42).toFixed(3) + ')';
                ctx.stroke();
            }
            for (var cdri = batherDrops.length - 1; cdri >= 0; cdri--) {
                var cdr = batherDrops[cdri];
                cdr.vy += 85 * dt;
                cdr.x += cdr.vx * dt;
                cdr.y += cdr.vy * dt;
                cdr.life -= dt * 1.4;
                if (cdr.life <= 0) {
                    batherDrops.splice(cdri, 1);
                    continue;
                }
                ctx.beginPath();
                ctx.arc(cdr.x, cdr.y, 1.2 * sc, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(104, 128, 96, ' + cdr.life.toFixed(3) + ')';
                ctx.fill();
            }
            return;
        }

        // Delicate f78r scalloped ink clouds/canopies overhead hanging lightly across top edge
        ctx.strokeStyle = 'rgba(92, 72, 54, 0.34)';
        ctx.lineWidth = 0.75;
        for (var cxCan = 18; cxCan < w - 26; cxCan += 42) {
            ctx.beginPath();
            ctx.moveTo(cxCan - 14, 1);
            ctx.quadraticCurveTo(cxCan, 9 * sc, cxCan + 14, 1);
            ctx.stroke();
        }

        // Uncolored parchment f78r conduit spout outlined in sepia quill ink + faint azurite tip
        var spoutX = w * 0.89;
        ctx.beginPath();
        ctx.moveTo(spoutX + 18 * sc, 2);
        ctx.quadraticCurveTo(spoutX + 4 * sc, 4 * sc, spoutX, 14 * sc);
        ctx.strokeStyle = '#5A4635';
        ctx.lineWidth = 4.6 * sc;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.strokeStyle = '#DFD4C2';
        ctx.lineWidth = 3.0 * sc;
        ctx.stroke();
        ctx.fillStyle = 'rgba(66, 98, 122, 0.72)';
        ctx.beginPath();
        ctx.arc(spoutX, 14 * sc, 1.7 * sc, 0, Math.PI * 2);
        ctx.fill();

        // Inked trickle stream from conduit onto 6th bather
        ctx.beginPath();
        ctx.moveTo(spoutX, 15 * sc);
        ctx.quadraticCurveTo(spoutX - 2 * sc + Math.sin(t * 7) * 1.3, waterY * 0.6, spoutX - 1 * sc, waterY + 2);
        ctx.strokeStyle = 'rgba(104, 128, 96, 0.72)';
        ctx.lineWidth = 1.9 * sc;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(90, 70, 53, 0.42)';
        ctx.lineWidth = 0.65;
        ctx.stroke();

        // Soft vellum vapor wisps
        if (Math.random() < 0.05 && batherSteams.length < 12) {
            batherSteams.push({
                x: w * (0.08 + Math.random() * 0.84),
                y: waterY - 2,
                vx: (Math.random() - 0.5) * 5,
                vy: -7 - Math.random() * 5,
                r: (3.2 + Math.random() * 3.5) * sc,
                life: 1.0
            });
        }
        for (var si = batherSteams.length - 1; si >= 0; si--) {
            var st = batherSteams[si];
            st.x += st.vx * dt;
            st.y += st.vy * dt;
            st.life -= dt * 0.55;
            if (st.life <= 0) {
                batherSteams.splice(si, 1);
                continue;
            }
            ctx.beginPath();
            ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(232, 223, 208, ' + (st.life * 0.22).toFixed(3) + ')';
            ctx.fill();
        }

        // Back patchy watercolor wash sage-olive f78r pool bank with calfskin fiber overlay
        ctx.beginPath();
        ctx.moveTo(8, waterY + 4 * sc);
        ctx.quadraticCurveTo(w * 0.5, waterY - 5 * sc, w - 8, waterY + 4 * sc);
        ctx.lineTo(w - 4, h - 2);
        ctx.quadraticCurveTo(w * 0.5, h, 4, h - 2);
        ctx.closePath();
        ctx.fillStyle = '#738A68';
        ctx.fill();
        if (pat) {
            ctx.fillStyle = pat;
            ctx.fill();
        }
        ctx.strokeStyle = '#5A4635';
        ctx.lineWidth = 0.9;
        ctx.stroke();

        // Draw all 6 independent bathing ladies waist-deep in the pool
        var hoveredIdx = -1;
        if (batherHoverX >= 0) {
            var bestD = 9999;
            for (var hi = 0; hi < BATHERS.length; hi++) {
                var d = Math.abs(BATHERS[hi].xFrac * w - batherHoverX);
                if (d < bestD && d < 32 * sc) {
                    bestD = d;
                    hoveredIdx = hi;
                }
            }
        }
        for (var bi = 0; bi < BATHERS.length; bi++) {
            var br = BATHERS[bi];
            drawIndependentBather(ctx, br, br.xFrac * w, waterY, sc, t, bi === hoveredIdx, pat);
        }

        // Translucent front uneven watercolor wash overlapping lower torsos + organic brush blotches
        ctx.beginPath();
        ctx.moveTo(4, waterY + 2 * sc);
        for (var wx = 8; wx <= w - 8; wx += 14) {
            var wy = waterY + 2 * sc + Math.sin(wx * 0.06 + t * 2.5) * 1.4 * sc;
            ctx.lineTo(wx, wy);
        }
        ctx.lineTo(w - 6, h - 2);
        ctx.lineTo(6, h - 2);
        ctx.closePath();
        ctx.fillStyle = 'rgba(104, 128, 96, 0.72)';
        ctx.fill();
        if (pat) {
            ctx.fillStyle = pat;
            ctx.fill();
        }

        // Dry-brush pale parchment mottling patches + iron-gall ink wave striations
        ctx.fillStyle = 'rgba(222, 212, 194, 0.16)';
        for (var bx = 24; bx < w - 24; bx += 54) {
            ctx.beginPath();
            ctx.ellipse(bx + Math.sin(bx) * 6, waterY + 8 * sc, 11 * sc, 3.2 * sc, 0.1, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(84, 66, 51, 0.42)';
        ctx.lineWidth = 0.8;
        for (var hx = 22; hx < w - 22; hx += 46) {
            var hy = waterY + 6 * sc + Math.sin(hx * 0.1 + t * 2.1) * 1.2;
            ctx.beginPath();
            ctx.moveTo(hx, hy);
            ctx.lineTo(hx + 14, hy);
            ctx.stroke();
        }
        for (var ui = batherBubbles.length - 1; ui >= 0; ui--) {
            var bu = batherBubbles[ui];
            bu.x += bu.vx * dt;
            bu.y += bu.vy * dt;
            bu.life -= dt * 0.7;
            if (bu.life <= 0) {
                batherBubbles.splice(ui, 1);
                continue;
            }
            ctx.beginPath();
            ctx.arc(bu.x, bu.y, bu.r, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(88, 68, 52, ' + (bu.life * 0.45).toFixed(3) + ')';
            ctx.fillStyle = 'rgba(232, 223, 208, ' + (bu.life * 0.28).toFixed(3) + ')';
            ctx.fill();
            ctx.stroke();
        }
        for (var di = batherDrops.length - 1; di >= 0; di--) {
            var dr = batherDrops[di];
            dr.vy += 90 * dt;
            dr.x += dr.vx * dt;
            dr.y += dr.vy * dt;
            dr.life -= dt * 1.4;
            if (dr.life <= 0) {
                batherDrops.splice(di, 1);
                continue;
            }
            ctx.beginPath();
            ctx.arc(dr.x, dr.y, 1.3 * sc, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(104, 128, 96, ' + dr.life.toFixed(3) + ')';
            ctx.fill();
        }
    }

    function mountBathersScene() {
        batherCanvas = document.getElementById('mvBathersCanvas');
        if (!batherCanvas) return;
        batherCtx = batherCanvas.getContext('2d');
        batherCanvas.addEventListener('pointermove', function (ev) {
            var r = batherCanvas.getBoundingClientRect();
            batherHoverX = ev.clientX - r.left;
        });
        batherCanvas.addEventListener('mouseleave', function () {
            batherHoverX = -1;
        });
        batherCanvas.addEventListener('click', function () {
            window.location.href = 'bestiary.html';
        });
    }

    /* ----------------------------------------------------------------------
       PART II: REAL-TIME WEBGL 2-PASS ANIMATED MANUSCRIPT SKETCH RENDERER
       ---------------------------------------------------------------------- */
    var VS_CARTOON = [
        'attribute vec3 aPos;',
        'attribute vec3 aNorm;',
        'attribute vec3 aCol;',
        'uniform mat4 uProj;',
        'uniform mat4 uView;',
        'uniform mat4 uModel;',
        'uniform int uOutlinePass;',
        'uniform float uTime;',
        'varying vec3 vObjPos;',
        'varying vec3 vWorldPos;',
        'varying vec3 vNorm;',
        'varying vec3 vCol;',
        'void main() {',
        '  vec3 nObj = normalize(aNorm);',
        '  float boil = floor(uTime * 2.5);',
        '  float jitter = sin(aPos.x * 29.0 + aPos.y * 37.0 + aPos.z * 23.0 + boil * 1.9);',
        '  vec3 pos = aPos + ((uOutlinePass == 1) ? nObj * (0.011 + 0.003 * jitter) : vec3(0.0));',
        '  vObjPos = aPos;',
        '  vec4 wp = uModel * vec4(pos, 1.0);',
        '  vWorldPos = wp.xyz;',
        '  vNorm = normalize(mat3(uModel) * aNorm);',
        '  vCol = aCol;',
        '  gl_Position = uProj * uView * wp;',
        '}'
    ].join('\n');

    var FS_CARTOON = [
        'precision highp float;',
        'varying vec3 vObjPos;',
        'varying vec3 vWorldPos;',
        'varying vec3 vNorm;',
        'varying vec3 vCol;',
        'uniform vec3 uCamPos;',
        'uniform int uShadingMode;',
        'uniform int uOutlinePass;',
        'uniform float uTime;',
        'void main() {',
        '  vec3 quillInk = vec3(0.30, 0.22, 0.16);',
        '  vec3 paperBase = vec3(0.86, 0.81, 0.73);',
        '  if (uShadingMode == 2) {',
        '    gl_FragColor = vec4(quillInk, 0.94);',
        '    return;',
        '  }',
        '  if (uOutlinePass == 1) {',
        '    float strokeBreak = 0.88 + 0.12 * sin(vObjPos.x * 52.0 + vObjPos.y * 61.0 + floor(uTime * 2.5));',
        '    gl_FragColor = vec4(mix(quillInk, paperBase, 0.12 * (1.0 - strokeBreak)), 1.0);',
        '    return;',
        '  }',
        '  vec3 N = normalize(vNorm);',
        '  if (!gl_FrontFacing) N = -N;',
        '  vec3 V = normalize(uCamPos - vWorldPos);',
        '  vec3 L1 = normalize(vec3(1.1, 1.5, 1.4));',
        '  vec3 L2 = normalize(vec3(-1.2, 0.5, 0.9));',
        '  float keyDot = dot(N, L1);',
        '  float grain = 0.91 + 0.06 * sin(vObjPos.x * 47.0 + vObjPos.y * 59.0) * cos(vObjPos.y * 41.0 - vObjPos.z * 53.0) + 0.03 * sin(vObjPos.z * 97.0 + vObjPos.x * 83.0);',
        '  float blotch = 0.5 + 0.5 * sin(vObjPos.x * 11.0 + vObjPos.z * 13.0) * cos(vObjPos.y * 9.0 + vObjPos.x * 7.0);',
        '  vec3 pigment = (uShadingMode == 1) ? paperBase : mix(vCol, paperBase, 0.18 + 0.24 * blotch);',
        '  float diffuse = 0.74 + smoothstep(-0.25, 0.85, keyDot) * 0.26 + max(dot(N, L2), 0.0) * 0.08;',
        '  vec3 washCol = pigment * grain * diffuse;',
        '  float ndv = abs(dot(N, V));',
        '  float creaseInk = smoothstep(0.54, 0.82, 1.0 - ndv) * 0.72;',
        '  float warp = sin(vObjPos.y * 23.0 + vObjPos.z * 19.0) * 0.015;',
        '  float pen1 = smoothstep(0.45, 0.75, sin((vObjPos.x * 1.1 + vObjPos.y * 0.95 - vObjPos.z * 0.75 + warp) * 78.0));',
        '  float pen2 = smoothstep(0.50, 0.78, sin((vObjPos.x * 0.9 - vObjPos.y * 1.15 + vObjPos.z * 0.65 - warp) * 74.0));',
        '  float hatchZone1 = smoothstep(0.42, -0.05, keyDot) * pen1 * 0.42;',
        '  float hatchZone2 = smoothstep(0.05, -0.35, keyDot) * pen2 * 0.36;',
        '  float inkMix = clamp(creaseInk + hatchZone1 + hatchZone2, 0.0, 0.88);',
        '  vec3 finalCol = mix(washCol, quillInk, inkMix);',
        '  gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);',
        '}'
    ].join('\n');

    function mat4Ident() {
        return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    }
    function mat4Mul(a, b) {
        var out = new Float32Array(16);
        for (var c = 0; c < 4; c++) {
            for (var r = 0; r < 4; r++) {
                out[c * 4 + r] =
                    a[r] * b[c * 4] +
                    a[4 + r] * b[c * 4 + 1] +
                    a[8 + r] * b[c * 4 + 2] +
                    a[12 + r] * b[c * 4 + 3];
            }
        }
        return out;
    }
    function mat4Translate(x, y, z) {
        return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
    }
    function mat4Scale(s) {
        return new Float32Array([s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1]);
    }
    function mat4RotX(a) {
        var c = Math.cos(a), s = Math.sin(a);
        return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]);
    }
    function mat4RotY(a) {
        var c = Math.cos(a), s = Math.sin(a);
        return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
    }
    function mat4RotZ(a) {
        var c = Math.cos(a), s = Math.sin(a);
        return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    }
    function mat4Perspective(fov, aspect, near, far) {
        var f = 1.0 / Math.tan(fov * 0.5);
        var nf = 1.0 / (near - far);
        return new Float32Array([
            f / Math.max(0.01, aspect), 0, 0, 0,
            0, f, 0, 0,
            0, 0, (far + near) * nf, -1,
            0, 0, 2 * far * near * nf, 0
        ]);
    }
    function mat4OrthoBox(left, right, bottom, top, near, far) {
        var lr = 1.0 / (left - right);
        var bt = 1.0 / (bottom - top);
        var nf = 1.0 / (near - far);
        return new Float32Array([
            -2 * lr, 0, 0, 0,
            0, -2 * bt, 0, 0,
            0, 0, 2 * nf, 0,
            (left + right) * lr, (top + bottom) * bt, (far + near) * nf, 1
        ]);
    }
    function mat4LookAt(eye, target, up) {
        var zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
        var zl = Math.hypot(zx, zy, zz) || 1;
        zx /= zl; zy /= zl; zz /= zl;
        var xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
        var xl = Math.hypot(xx, xy, xz) || 1;
        xx /= xl; xy /= xl; xz /= xl;
        var yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
        return new Float32Array([
            xx, yx, zx, 0,
            xy, yy, zy, 0,
            xz, yz, zz, 0,
            -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
            -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
            -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
            1
        ]);
    }

    function compileShader(gl, type, src) {
        var sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return sh;
    }

    function createCartoonRenderer(canvas) {
        var gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
        if (!gl) return null;
        var vs = compileShader(gl, gl.VERTEX_SHADER, VS_CARTOON);
        var fs = compileShader(gl, gl.FRAGMENT_SHADER, FS_CARTOON);
        var prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

        gl.enable(gl.DEPTH_TEST);
        return {
            gl: gl,
            prog: prog,
            loc: {
                aPos: gl.getAttribLocation(prog, 'aPos'),
                aNorm: gl.getAttribLocation(prog, 'aNorm'),
                aCol: gl.getAttribLocation(prog, 'aCol'),
                uProj: gl.getUniformLocation(prog, 'uProj'),
                uView: gl.getUniformLocation(prog, 'uView'),
                uModel: gl.getUniformLocation(prog, 'uModel'),
                uCamPos: gl.getUniformLocation(prog, 'uCamPos'),
                uShadingMode: gl.getUniformLocation(prog, 'uShadingMode'),
                uOutlinePass: gl.getUniformLocation(prog, 'uOutlinePass'),
                uTime: gl.getUniformLocation(prog, 'uTime')
            },
            cache: {}
        };
    }

    function uploadRig(ctx3d, rig) {
        if (ctx3d.cache[rig.id]) return ctx3d.cache[rig.id];
        var gl = ctx3d.gl;
        var parts = {};
        for (var i = 0; i < rig.parts.length; i++) {
            var p = rig.parts[i];
            var vLen = p.verts.length;
            var pos = new Float32Array(vLen * 3);
            var nrm = new Float32Array(vLen * 3);
            var col = new Float32Array(vLen * 3);
            for (var vi = 0; vi < vLen; vi++) {
                pos[vi * 3] = p.verts[vi][0];
                pos[vi * 3 + 1] = p.verts[vi][1];
                pos[vi * 3 + 2] = p.verts[vi][2];
                nrm[vi * 3] = p.norms[vi][0];
                nrm[vi * 3 + 1] = p.norms[vi][1];
                nrm[vi * 3 + 2] = p.norms[vi][2];
                col[vi * 3] = p.colors[vi][0];
                col[vi * 3 + 1] = p.colors[vi][1];
                col[vi * 3 + 2] = p.colors[vi][2];
            }
            var idxArr = new Uint16Array(p.faces.length * 3);
            var wireArr = new Uint16Array(p.faces.length * 6);
            for (var fi = 0; fi < p.faces.length; fi++) {
                var a = p.faces[fi][0], b = p.faces[fi][1], c = p.faces[fi][2];
                idxArr[fi * 3] = a; idxArr[fi * 3 + 1] = b; idxArr[fi * 3 + 2] = c;
                wireArr[fi * 6] = a; wireArr[fi * 6 + 1] = b;
                wireArr[fi * 6 + 2] = b; wireArr[fi * 6 + 3] = c;
                wireArr[fi * 6 + 4] = c; wireArr[fi * 6 + 5] = a;
            }
            var pb = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, pb);
            gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
            var nb = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, nb);
            gl.bufferData(gl.ARRAY_BUFFER, nrm, gl.STATIC_DRAW);
            var cb = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, cb);
            gl.bufferData(gl.ARRAY_BUFFER, col, gl.STATIC_DRAW);
            var ib = gl.createBuffer();
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idxArr, gl.STATIC_DRAW);
            var wb = gl.createBuffer();
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, wb);
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, wireArr, gl.STATIC_DRAW);
            parts[p.name] = {
                meta: p,
                pb: pb, nb: nb, cb: cb, ib: ib, wb: wb,
                triCount: idxArr.length,
                wireCount: wireArr.length
            };
        }
        ctx3d.cache[rig.id] = { rig: rig, parts: parts };
        return ctx3d.cache[rig.id];
    }

    function computeRigPose(rigId, action, t, phase) {
        var s = Math.sin(t * 3.4 + phase);
        var c = Math.cos(t * 3.4 + phase);
        var pose = {};

        if (rigId === 'f25v') {
            if (action === 'chomp') {
                pose.body = { ty: 0.03 * Math.abs(Math.sin(t * 2.5)), rx: 0.08 * Math.sin(t * 2.5), ry: 0.14 * Math.sin(t * 1.3) };
                pose.head = { rx: -0.14 + 0.16 * Math.sin(t * 3.2), ry: 0.25 * Math.sin(t * 1.3) };
                pose.jaw = { rx: 0.32 + 0.28 * Math.sin(t * 4.2) };
                pose.wing_l = { rz: 0.35 + 0.42 * Math.sin(t * 3.6), ry: -0.25 };
                pose.wing_r = { rz: -0.35 - 0.42 * Math.sin(t * 3.6), ry: 0.25 };
                pose.tail_1 = { ry: 0.35 * Math.sin(t * 2.5), rx: 0.08 };
                pose.tail_2 = { ry: 0.42 * Math.sin(t * 2.5 - 0.7) };
                pose.tail_3 = { ry: 0.48 * Math.sin(t * 2.5 - 1.4) };
            } else if (action === 'hop') {
                var hopWave = Math.abs(Math.sin(t * 2.8));
                pose.body = { ty: 0.18 * hopWave, rx: -0.16 * Math.sin(t * 2.8) };
                pose.head = { rx: -0.12 * hopWave };
                pose.jaw = { rx: 0.22 * hopWave };
                pose.wing_l = { rz: 0.2 + 0.75 * Math.sin(t * 6.5), ry: -0.2 };
                pose.wing_r = { rz: -0.2 - 0.75 * Math.sin(t * 6.5), ry: 0.2 };
                pose.leg_fl = { rx: 0.45 * hopWave };
                pose.leg_fr = { rx: 0.45 * hopWave };
                pose.leg_bl = { rx: -0.35 * hopWave };
                pose.leg_br = { rx: -0.35 * hopWave };
                pose.tail_1 = { rx: 0.22 * hopWave };
            } else {
                pose.body = { ty: 0.035 * Math.abs(s), rz: 0.05 * c };
                pose.head = { rx: 0.06 * s, ry: 0.12 * Math.sin(t * 1.2 + phase) };
                pose.jaw = { rx: 0.12 + 0.14 * Math.abs(Math.sin(t * 2.2 + phase)) };
                pose.wing_l = { rz: 0.22 + 0.28 * Math.sin(t * 3.0 + phase), ry: -0.18 };
                pose.wing_r = { rz: -0.22 - 0.28 * Math.sin(t * 3.0 + phase), ry: 0.18 };
                pose.leg_fl = { rx: 0.42 * s };
                pose.leg_br = { rx: 0.42 * s };
                pose.leg_fr = { rx: -0.42 * s };
                pose.leg_bl = { rx: -0.42 * s };
                pose.tail_1 = { ry: 0.28 * Math.sin(t * 2.4 + phase) };
                pose.tail_2 = { ry: 0.34 * Math.sin(t * 2.4 + phase - 0.8) };
                pose.tail_3 = { ry: 0.38 * Math.sin(t * 2.4 + phase - 1.6) };
            }
            return pose;
        }

        if (rigId === 'f73r') {
            var sL = Math.sin(t * 4.2 + phase);
            pose.body = { ty: 0.025 * Math.abs(sL), ry: 0.08 * sL };
            pose.head = { ry: 0.16 * Math.sin(t * 1.6 + phase) };
            pose.leg_fl = { rx: 0.50 * sL };
            pose.leg_br = { rx: 0.50 * sL };
            pose.leg_fr = { rx: -0.50 * sL };
            pose.leg_bl = { rx: -0.50 * sL };
            pose.tail_1 = { rx: 0.16 * Math.sin(t * 2.5 + phase), ry: 0.22 * sL };
            pose.tail_2 = { rx: 0.25 * Math.sin(t * 2.5 + phase - 0.7) };
            return pose;
        }

        if (rigId === 'f116v') {
            var sG = Math.sin(t * 3.0 + phase);
            pose.body = { ty: 0.045 * Math.abs(sG), rx: 0.06 * sG };
            pose.head = { rx: 0.10 * Math.sin(t * 1.9 + phase), ry: 0.14 * Math.sin(t * 1.1 + phase) };
            pose.leg_fl = { rx: 0.46 * sG };
            pose.leg_br = { rx: 0.46 * sG };
            pose.leg_fr = { rx: -0.46 * sG };
            pose.leg_bl = { rx: -0.46 * sG };
            pose.tail_1 = { rx: 0.30 * Math.sin(t * 3.8 + phase) };
            return pose;
        }

        var sA = Math.sin(t * 2.6 + phase);
        pose.body = { ty: 0.03 * Math.abs(sA), ry: 0.08 * sA };
        pose.head = { ry: 0.14 * Math.sin(t * 1.0 + phase) };
        pose.leg_fl = { rx: 0.44 * sA };
        pose.leg_fr = { rx: -0.44 * sA };
        pose.arm_bow = { rx: 0.12 * Math.sin(t * 1.2 + phase) };
        return pose;
    }

    function solveWorldMatrices(rig, pose, rootMat) {
        var worldMats = {};
        var solving = {};
        function getMat(name) {
            if (worldMats[name]) return worldMats[name];
            if (solving[name]) return rootMat;
            solving[name] = true;
            var meta = null;
            for (var i = 0; i < rig.parts.length; i++) {
                if (rig.parts[i].name === name) { meta = rig.parts[i]; break; }
            }
            if (!meta) return rootMat;
            var parentW = meta.parent ? getMat(meta.parent) : rootMat;
            var pp = [0, 0, 0];
            if (meta.parent) {
                for (var j = 0; j < rig.parts.length; j++) {
                    if (rig.parts[j].name === meta.parent) { pp = rig.parts[j].pivot; break; }
                }
            }
            var relX = meta.pivot[0] - pp[0];
            var relY = meta.pivot[1] - pp[1];
            var relZ = meta.pivot[2] - pp[2];
            var pf = pose[name] || {};
            var m = mat4Translate(relX + (pf.tx || 0), relY + (pf.ty || 0), relZ + (pf.tz || 0));
            if (pf.ry) m = mat4Mul(m, mat4RotY(pf.ry));
            if (pf.rx) m = mat4Mul(m, mat4RotX(pf.rx));
            if (pf.rz) m = mat4Mul(m, mat4RotZ(pf.rz));
            worldMats[name] = mat4Mul(parentW, m);
            return worldMats[name];
        }
        for (var k = 0; k < rig.parts.length; k++) {
            getMat(rig.parts[k].name);
        }
        return worldMats;
    }

    function drawRig(ctx3d, gpuRig, pose, rootMat, projMat, viewMat, camPos, shadingMode, animTime) {
        var gl = ctx3d.gl;
        var loc = ctx3d.loc;
        gl.useProgram(ctx3d.prog);
        gl.uniformMatrix4fv(loc.uProj, false, projMat);
        gl.uniformMatrix4fv(loc.uView, false, viewMat);
        gl.uniform3fv(loc.uCamPos, new Float32Array(camPos));
        gl.uniform1i(loc.uShadingMode, shadingMode || 0);
        gl.uniform1f(loc.uTime, animTime || 0.0);

        var mats = solveWorldMatrices(gpuRig.rig, pose, rootMat);
        for (var i = 0; i < gpuRig.rig.parts.length; i++) {
            var pName = gpuRig.rig.parts[i].name;
            var gpuPart = gpuRig.parts[pName];
            gl.uniformMatrix4fv(loc.uModel, false, mats[pName]);

            gl.bindBuffer(gl.ARRAY_BUFFER, gpuPart.pb);
            gl.enableVertexAttribArray(loc.aPos);
            gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);

            gl.bindBuffer(gl.ARRAY_BUFFER, gpuPart.nb);
            gl.enableVertexAttribArray(loc.aNorm);
            gl.vertexAttribPointer(loc.aNorm, 3, gl.FLOAT, false, 0, 0);

            gl.bindBuffer(gl.ARRAY_BUFFER, gpuPart.cb);
            gl.enableVertexAttribArray(loc.aCol);
            gl.vertexAttribPointer(loc.aCol, 3, gl.FLOAT, false, 0, 0);

            if (shadingMode === 2) {
                gl.disable(gl.CULL_FACE);
                gl.uniform1i(loc.uOutlinePass, 0);
                gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gpuPart.wb);
                gl.drawElements(gl.LINES, gpuPart.wireCount, gl.UNSIGNED_SHORT, 0);
            } else {
                gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gpuPart.ib);
                gl.enable(gl.CULL_FACE);
                gl.cullFace(gl.FRONT);
                gl.uniform1i(loc.uOutlinePass, 1);
                gl.drawElements(gl.TRIANGLES, gpuPart.triCount, gl.UNSIGNED_SHORT, 0);

                gl.disable(gl.CULL_FACE);
                gl.uniform1i(loc.uOutlinePass, 0);
                gl.drawElements(gl.TRIANGLES, gpuPart.triCount, gl.UNSIGNED_SHORT, 0);
            }
        }
    }

    var castPromise = null;
    function getCast() {
        if (!castPromise) {
            castPromise = fetch('assets/models/voynich_3d_cast.json')
                .then(function (r) { return r.json(); })
                .then(function (data) { return data && data.rigs ? data.rigs : {}; })
                .catch(function () { return {}; });
        }
        return castPromise;
    }

    function mountDragonStudio(canvas) {
        if (!canvas) return null;
        var ctx3d = createCartoonRenderer(canvas);
        if (!ctx3d) return null;
        var state = {
            yaw: -0.45,
            pitch: 0.22,
            action: 'walk',
            shadingMode: 0,
            dragging: false,
            lastX: 0,
            lastY: 0,
            t: 0
        };
        var gpuDragon = null;
        getCast().then(function (rigs) {
            if (rigs.f25v) {
                gpuDragon = uploadRig(ctx3d, rigs.f25v);
            }
        });

        canvas.addEventListener('pointerdown', function (ev) {
            state.dragging = true;
            state.lastX = ev.clientX;
            state.lastY = ev.clientY;
            if (canvas.setPointerCapture) canvas.setPointerCapture(ev.pointerId);
        });
        canvas.addEventListener('pointermove', function (ev) {
            if (!state.dragging) return;
            state.yaw += (ev.clientX - state.lastX) * 0.012;
            state.pitch = Math.max(-0.55, Math.min(0.85, state.pitch + (ev.clientY - state.lastY) * 0.01));
            state.lastX = ev.clientX;
            state.lastY = ev.clientY;
        });
        var stopDrag = function () { state.dragging = false; };
        canvas.addEventListener('pointerup', stopDrag);
        canvas.addEventListener('pointercancel', stopDrag);

        var lastTs = performance.now();
        function frame(now) {
            var dt = Math.min(0.06, Math.max(0.0, (now - lastTs) / 1000.0));
            lastTs = now;
            state.t += dt;
            if (state.action === 'spin' && !state.dragging) {
                state.yaw += dt * 0.55;
            }
            var rect = canvas.getBoundingClientRect();
            var w = Math.max(240, Math.floor(rect.width || 440));
            var h = Math.max(180, Math.floor(rect.height || 270));
            var dpr = Math.min(2, window.devicePixelRatio || 1);
            if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
                canvas.width = Math.floor(w * dpr);
                canvas.height = Math.floor(h * dpr);
            }
            var gl = ctx3d.gl;
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

            if (gpuDragon) {
                var aspect = w / Math.max(1, h);
                var camPos = [0, 0.72, 2.35];
                var proj = mat4Perspective(0.62, aspect, 0.1, 20.0);
                var view = mat4LookAt(camPos, [0, 0.48, 0], [0, 1, 0]);
                var rootM = mat4Mul(mat4RotX(state.pitch), mat4RotY(state.yaw));
                var animName = state.action === 'spin' ? 'walk' : state.action;
                var pose = computeRigPose('f25v', animName, state.t, 0.0);
                drawRig(ctx3d, gpuDragon, pose, rootM, proj, view, camPos, state.shadingMode, state.t);
            }
            window.requestAnimationFrame(frame);
        }
        window.requestAnimationFrame(frame);

        return {
            setAction: function (act) { state.action = act || 'walk'; },
            setShadingMode: function (m) { state.shadingMode = m; }
        };
    }

    function mountDragonCelStudio(canvas) {
        if (!canvas) return null;
        var ctx = canvas.getContext('2d');
        var state = {
            charId: 'f25v',
            mode: 'walk',
            stepIdx: 0,
            t: 0
        };
        var lastT = performance.now();
        function frame(now) {
            var dt = Math.min(0.08, Math.max(0.0, (now - lastT) / 1000.0));
            lastT = now;
            if (state.mode === 'walk') {
                state.t += dt;
            }
            var rect = canvas.getBoundingClientRect();
            var w = Math.max(240, Math.floor(rect.width || 440));
            var h = Math.max(180, Math.floor(rect.height || 270));
            var dpr = Math.min(2, window.devicePixelRatio || 1);
            if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
                canvas.width = Math.floor(w * dpr);
                canvas.height = Math.floor(h * dpr);
            }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, h);

            var celImg = getCelImage(state.charId);
            if (celImg) {
                var frameNum = state.mode === 'walk'
                    ? resolveCelFrame(state.charId, Math.floor(state.t * 3.2))
                    : (state.mode === 'chomp' ? 1 : resolveCelFrame(state.charId, state.stepIdx));
                var drawH = Math.min(w * 0.72, h * 0.84);
                var drawX = (w - drawH) * 0.5;
                var drawY = h - drawH - 18;
                var bob = state.mode === 'walk' ? Math.abs(Math.sin(state.t * Math.PI * 1.6)) * 2.5 : 0;

                ctx.beginPath();
                ctx.ellipse(w * 0.5, h - 18, drawH * 0.30, 7, 0, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(88, 68, 52, 0.14)';
                ctx.fill();

                ctx.drawImage(celImg, frameNum * 256, 0, 256, 256, drawX, drawY - bob, drawH, drawH);

                ctx.font = '600 11px JetBrains Mono, monospace';
                ctx.fillStyle = '#584C3E';
                ctx.fillText(state.charId + ' · Cel ' + (frameNum + 1) + '/4 (2-D Watercolor & Iron-Gall Ink)', 12, h - 8);
            } else {
                ctx.font = '13px EB Garamond, Georgia, serif';
                ctx.fillStyle = '#584C3E';
                ctx.fillText('Loading painted manuscript cels...', 16, 30);
            }
            window.requestAnimationFrame(frame);
        }
        window.requestAnimationFrame(frame);

        return {
            setCharacter: function (cid) { if (cid) state.charId = cid; },
            setMode: function (m) { state.mode = m || 'walk'; },
            stepFrame: function () {
                state.mode = 'step';
                state.stepIdx = (state.stepIdx + 1) % 4;
            }
        };
    }

    window.Voynich2D = {
        mountDragonCelStudio: mountDragonCelStudio
    };

    window.Voynich3D = {
        getCast: getCast,
        mountDragonStudio: mountDragonStudio
    };

    /* ----------------------------------------------------------------------
       PART III: BOTTOM MARGINALIA 2-D PAINTED CEL PARADE (WITH 3-D FALLBACK)
       ---------------------------------------------------------------------- */
    var stage = null;
    var cel2dCanvas = null;
    var cel2dCtx = null;
    var glCanvas = null;
    var ctx3dStage = null;
    var castRigs = null;
    var lastTs = 0;
    var elapsed = 0;

    function mountStage() {
        mountBathersScene();
        if (!document.body || document.getElementById('mvMarginaliaStage')) return;
        stage = document.createElement('div');
        stage.id = 'mvMarginaliaStage';
        stage.setAttribute('aria-label', 'Animated 2-D Manuscript Sketch Marginalia Parade');

        glCanvas = document.createElement('canvas');
        glCanvas.id = 'mvMarginaliaWebGL';
        stage.appendChild(glCanvas);
        ctx3dStage = createCartoonRenderer(glCanvas);

        cel2dCanvas = document.createElement('canvas');
        cel2dCanvas.id = 'mvMarginaliaCel2D';
        stage.appendChild(cel2dCanvas);
        cel2dCtx = cel2dCanvas.getContext('2d');
        if (cel2dCtx) {
            stage.classList.add('mv-cel2d-on');
        } else if (!ctx3dStage) {
            stage.classList.add('mv-webgl-off');
        }
        Object.keys(CEL_SOURCES).forEach(getCelImage);

        var vw = Math.max(360, window.innerWidth || 1024);
        WALKERS.forEach(function (w, idx) {
            w.x = Math.min(vw - 90, Math.max(32, (vw * (idx + 0.5)) / WALKERS.length));
            w.actingUntil = 0;
            w.hopUntil = 0;
            w.nextIdle = elapsed + 3.5 + idx * 2.2;
            w.yaw = w.dir > 0 ? 1.35 : -1.35;

            var el = document.createElement('div');
            el.className = 'mv-walker';
            el.setAttribute('role', 'link');
            el.setAttribute('tabindex', '0');
            el.setAttribute('title', w.title + ' — click to open Section VIII Bestiary');

            var tag = document.createElement('span');
            tag.className = 'mv-walker-tag';
            tag.textContent = w.label;

            var fallbackImg = document.createElement('img');
            fallbackImg.className = 'mv-walker-fallback';
            fallbackImg.src = CEL_IDLE_SOURCES[w.id] || w.src;
            fallbackImg.alt = w.title;

            el.appendChild(tag);
            el.appendChild(fallbackImg);

            el.addEventListener('mouseenter', function () {
                w.hopUntil = elapsed + 1.1;
            });
            el.addEventListener('click', function () {
                window.location.href = 'bestiary.html#' + w.id;
            });
            el.addEventListener('keydown', function (ev) {
                if (ev.key === 'Enter' || ev.key === ' ') {
                    window.location.href = 'bestiary.html#' + w.id;
                }
            });

            w.el = el;
            stage.appendChild(el);
        });

        document.body.appendChild(stage);
        getCast().then(function (rigs) {
            castRigs = rigs;
        });
        lastTs = performance.now();
        window.requestAnimationFrame(tick);
    }

    function tick(now) {
        var dt = Math.min(0.08, Math.max(0.0, (now - lastTs) / 1000.0));
        lastTs = now;

        var isPaused = document.hidden || document.documentElement.classList.contains('mv-scene-paused');
        if (!isPaused) {
            elapsed += dt;
        }
        renderBathersFrame(isPaused ? 0 : dt, elapsed);

        if (stage) {
            var vw = Math.max(360, window.innerWidth || 1024);
            var sh = Math.max(64, stage.clientHeight || 108);
            var maxX = Math.max(120, vw - 86);
            if (!isPaused) {
                for (var i = 0; i < WALKERS.length; i++) {
                    var w = WALKERS[i];
                    if (!w.el) continue;

                    if (elapsed >= w.nextIdle) {
                        w.actingUntil = elapsed + 1.85;
                        w.nextIdle = elapsed + w.idleEvery;
                    }
                    var isActing = elapsed < w.actingUntil;
                    var isHop = elapsed < w.hopUntil;
                    w.el.classList.toggle('show-tag', isActing || isHop);

                    if (!isActing) {
                        w.x += w.dir * w.speed * dt;
                        if (w.x <= 46) {
                            w.x = 46;
                            w.dir = 1;
                        } else if (w.x >= maxX) {
                            w.x = maxX;
                            w.dir = -1;
                        }
                    }

                    // Smooth 3D yaw interpolation: face movement dir, or face user during idle chomp!
                    var targetYaw = isActing ? (w.dir > 0 ? 0.35 : -0.35) : (w.dir > 0 ? 1.25 : -1.25);
                    w.yaw += (targetYaw - w.yaw) * Math.min(1.0, dt * 6.5);
                    w.el.style.transform = 'translate3d(' + (w.x - 43).toFixed(1) + 'px, 0, 0)';
                }
            }

            var anyCelReady = WALKERS.some(function (wk) {
                return Boolean(getCelImage(wk.id));
            });
            if (!isPaused || anyCelReady) {

                if (anyCelReady && cel2dCanvas && cel2dCtx) {
                    stage.classList.add('mv-cel2d-on');
                    stage.classList.remove('mv-webgl-off');
                    if (glCanvas) glCanvas.style.display = 'none';
                    var dpr2 = Math.min(2, window.devicePixelRatio || 1);
                    if (cel2dCanvas.width !== Math.floor(vw * dpr2) || cel2dCanvas.height !== Math.floor(sh * dpr2)) {
                        cel2dCanvas.width = Math.floor(vw * dpr2);
                        cel2dCanvas.height = Math.floor(sh * dpr2);
                    }
                    cel2dCtx.setTransform(dpr2, 0, 0, dpr2, 0, 0);
                    cel2dCtx.clearRect(0, 0, vw, sh);

                    for (var cwi = 0; cwi < WALKERS.length; cwi++) {
                        var cwk = WALKERS[cwi];
                        var cImg = getCelImage(cwk.id);
                        if (!cImg) continue;
                        var isWAct = elapsed < cwk.actingUntil;
                        var isWHop = elapsed < cwk.hopUntil;
                        var rateHz = cwk.gaitFreq || 3.0;
                        var celIdx2 = isWAct ? 1 : resolveCelFrame(cwk.id, Math.floor(elapsed * rateHz + cwk.phase * 2.0));
                        var spriteSize = Math.min(sh * 0.90, 96) * (cwk.celScale || 1.0);
                        var hopLift = isWHop ? Math.abs(Math.sin(elapsed * 6.5)) * 11 : 0;
                        var bobY = isWAct ? 0 : Math.abs(Math.sin(elapsed * rateHz + cwk.phase)) * 2.0;
                        var baseY = sh - 4 - hopLift - bobY;

                        cel2dCtx.save();
                        cel2dCtx.translate(cwk.x, baseY);
                        cel2dCtx.beginPath();
                        cel2dCtx.ellipse(0, hopLift + bobY + 1, spriteSize * 0.28, 3.6, 0, 0, Math.PI * 2);
                        cel2dCtx.fillStyle = 'rgba(84, 64, 46, 0.16)';
                        cel2dCtx.fill();

                        if (cwk.dir < 0) {
                            cel2dCtx.scale(-1, 1);
                        }
                        cel2dCtx.drawImage(cImg, celIdx2 * 256, 0, 256, 256, -spriteSize * 0.5, -spriteSize, spriteSize, spriteSize);
                        cel2dCtx.restore();
                    }
                } else if (ctx3dStage && castRigs && glCanvas) {
                    glCanvas.style.display = 'block';
                    var dpr = Math.min(2, window.devicePixelRatio || 1);
                    if (glCanvas.width !== Math.floor(vw * dpr) || glCanvas.height !== Math.floor(sh * dpr)) {
                        glCanvas.width = Math.floor(vw * dpr);
                        glCanvas.height = Math.floor(sh * dpr);
                    }
                    var gl = ctx3dStage.gl;
                    gl.viewport(0, 0, glCanvas.width, glCanvas.height);
                    gl.clearColor(0, 0, 0, 0);
                    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

                    var halfH = 0.62;
                    var aspect = vw / Math.max(1, sh);
                    var halfW = halfH * aspect;
                    var proj = mat4OrthoBox(-halfW, halfW, -0.05, halfH * 2.0 - 0.05, -6.0, 6.0);
                    var camPos = [0, 0.55, 3.2];
                    var view = mat4LookAt(camPos, [0, 0.38, 0], [0, 1, 0]);

                    for (var wi = 0; wi < WALKERS.length; wi++) {
                        var wk = WALKERS[wi];
                        var rawRig = castRigs[wk.id];
                        if (!rawRig) continue;
                        var gpuRig = uploadRig(ctx3dStage, rawRig);
                        var worldX = ((wk.x - vw * 0.5) / sh) * (halfH * 2.0);
                        var actMode = (elapsed < wk.hopUntil) ? 'hop' : ((elapsed < wk.actingUntil) ? 'chomp' : 'walk');
                        var pose = computeRigPose(wk.id, actMode, elapsed, wk.phase);
                        var rootMat = mat4Mul(
                            mat4Translate(worldX, 0.0, 0.0),
                            mat4Mul(mat4RotY(wk.yaw), mat4Scale(wk.scale))
                        );
                        drawRig(ctx3dStage, gpuRig, pose, rootMat, proj, view, camPos, 0, elapsed);
                    }
                }
            }
        }
        window.requestAnimationFrame(tick);
    }

    if (document.body) {
        mountStage();
    } else {
        document.addEventListener('DOMContentLoaded', mountStage);
    }
})();
