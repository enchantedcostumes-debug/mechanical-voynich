/**
 * THE MECHANICAL VOYNICH · MASTER BOTANICAL INDEX & DOSSIER ENGINE
 * Independent Researcher: Tammy Lou Casey
 */
let currentBotanicalFilter = 'all';
const BOTANICAL_ASSET_VER = '20261215l';
function withBotanicalVer(u) {
    if (!u || /^(https?:|data:|blob:)/i.test(u)) return u || '';
    return u.indexOf('?') === -1 ? (u + '?v=' + BOTANICAL_ASSET_VER) : u;
}

function setBotanicalFilter(filterType) {
    currentBotanicalFilter = filterType;
    document.querySelectorAll('.btn-bot-filter').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById('btnBotFilter' + filterType.charAt(0).toUpperCase() + filterType.slice(1));
    if (btn) btn.classList.add('active');
    renderBotanicalGallery();
}

function updateBotanicalCountsAndBanner(entriesAll) {
    const verifiedCount = entriesAll.filter(e => e.status === 'IDENTIFIED').length;
    const unverifiedCount = entriesAll.filter(e => e.status !== 'IDENTIFIED' && e.status !== 'MISSING_FOLIO').length;
    const keywords = ['venetian', 'trade', 'import', 'spice', 'theriac', 'rhubarb', 'spikenard', 'ginger', 'gamboge', 'resin', 'gum', 'silphium', 'asafoetida', 'siler', 'alexipharmic', 'albarello', 'exotic', 'oriental'];
    const importedCount = entriesAll.filter(e => {
        if (e.status === 'IMPORTED_SPICE_TRADE' || e.is_imported) return true;
        const txt = ((e.common_name || '') + ' ' + (e.binomial || '') + ' ' + (e.compounding_posology || '') + ' ' + (e.english_translation || '') + ' ' + (e.root_diagnosis || '') + ' ' + (e.photo_credit || '') + ' ' + (e.pharma_link || '')).toLowerCase();
        return keywords.some(kw => txt.includes(kw));
    }).length;

    const btnAll = document.getElementById('btnBotFilterAll');
    const btnId = document.getElementById('btnBotFilterIdentified');
    const btnImp = document.getElementById('btnBotFilterImported');
    const btnPend = document.getElementById('btnBotFilterPending');
    if (btnAll) btnAll.textContent = `All Folios (${entriesAll.length})`;
    if (btnId) btnId.textContent = `✓ Verified · Uncontested (${verifiedCount})`;
    if (btnImp) btnImp.textContent = `Venetian Spices & Exotics (${importedCount})`;
    if (btnPend) btnPend.textContent = `Unverified · Open to Vote (${unverifiedCount})`;

    const bTotal = document.getElementById('badgeTotalFolios');
    const bVer = document.getElementById('badgeVerifiedFolios');
    const bUnv = document.getElementById('badgeUnverifiedFolios');
    if (bTotal) bTotal.textContent = `${entriesAll.length} Folios Catalogued`;
    if (bVer) bVer.textContent = `${verifiedCount} Verified · Uncontested`;
    if (bUnv) bUnv.textContent = `${unverifiedCount} Unverified · Open to Vote`;

    const banner = document.getElementById('dailyVoteStatusBanner');
    if (banner && typeof getDailyVoteStatus === 'function') {
        const notice = banner.getAttribute('data-notice') || '';
        const daily = getDailyVoteStatus();
        if (notice) {
            banner.innerHTML = `<div style="background:var(--ochre-soft); border:1px solid var(--ochre); border-radius:6px; padding:0.7rem 1rem; color:var(--rubric); font-size:0.86rem; font-weight:600;">🔒 ${notice}</div>`;
        } else if (daily.usedToday && daily.record) {
            const dirLabel = daily.record.direction === 'down' ? 'downvoted ▼' : 'upvoted ▲';
            banner.innerHTML = `<div style="background:var(--azurite-soft); border:1px solid var(--azurite); border-radius:6px; padding:0.7rem 1rem; color:var(--azurite); font-size:0.86rem;">🗳️ <strong>Daily Vote Recorded:</strong> You ${dirLabel} Folio <strong>${daily.record.folio}</strong> today (1/day limit — next vote unlocks in <strong>${daily.hours}h ${daily.mins}m</strong>).</div>`;
        } else {
            banner.innerHTML = `<div style="background:var(--verdigris-soft); border:1px solid var(--verdigris); border-radius:6px; padding:0.7rem 1rem; color:var(--verdigris); font-size:0.86rem;">🗳️ <strong>Daily Match Vote Open:</strong> Verified plants are marked <strong>VERIFIED · Uncontested</strong>. Unverified matches accept <strong>1 Upvote or Downvote per day</strong>.</div>`;
        }
    }
}

const BOTANICAL_COMPOSITE_SVGS = {
    '88v': '88v_and_89r.svg',
    '89r': '88v_and_89r.svg',
    '89v': '89v_(part).svg',
    '90v': '90v_(part).svg',
    '94v': '94v_and_95r.svg',
    '95r': '94v_and_95r.svg',
    '100v': '100v_and_101r.svg',
    '101r': '100v_and_101r.svg',
    '101v': '101v_(part).svg',
    '102r': '101v_(part)_and_102r.svg',
    '102v': '102v_(part).svg'
};

const BOTANICAL_LOST_FOLIOS = {
    '12r': 1, '12v': 1, '59r': 1, '59v': 1, '60r': 1, '60v': 1,
    '61r': 1, '61v': 1, '62r': 1, '62v': 1, '63r': 1, '63v': 1,
    '64r': 1, '64v': 1, '74r': 1, '74v': 1, '91r': 1, '91v': 1,
    '92r': 1, '92v': 1, '97r': 1, '97v': 1, '98r': 1, '98v': 1,
    '109r': 1, '109v': 1, '110r': 1, '110v': 1
};

function resolveBotanicalFolioImg(cleanFolio, fKey, folioImages) {
    if (BOTANICAL_LOST_FOLIOS[cleanFolio]) {
        return { isLost: true, src: '', iiif: '' };
    }
    const svgName = BOTANICAL_COMPOSITE_SVGS[cleanFolio] || (cleanFolio + '.svg');
    const localSvg = 'assets/images/' + svgName;
    const iiif = (folioImages && (folioImages[fKey] || folioImages[cleanFolio] || folioImages[cleanFolio + ' (part)'])) || '';
    return { isLost: false, src: localSvg, iiif: iiif };
}

function renderBotanicalGallery() {
    const grid = document.getElementById('botanicalGalleryGrid');
    if (!grid) return;
    const searchInput = document.getElementById('botanicalSearchInput');
    const query = (searchInput ? searchInput.value : '').toLowerCase().trim();

    const botanicalData = window.BOTANICAL_DATA || {};
    const folioImages = window.FOLIO_IMAGES_DATA || {};

    const allEntries = Object.values(botanicalData);
    updateBotanicalCountsAndBanner(allEntries);

    let entries = allEntries;
    if (currentBotanicalFilter === 'identified') {
        entries = entries.filter(e => e.status === 'IDENTIFIED');
    } else if (currentBotanicalFilter === 'imported') {
        const keywords = ['venetian', 'trade', 'import', 'spice', 'theriac', 'rhubarb', 'spikenard', 'ginger', 'gamboge', 'resin', 'gum', 'silphium', 'asafoetida', 'siler', 'alexipharmic', 'albarello', 'exotic', 'oriental'];
        entries = entries.filter(e => {
            if (e.status === 'IMPORTED_SPICE_TRADE' || e.is_imported) return true;
            const txt = ((e.common_name || '') + ' ' + (e.binomial || '') + ' ' + (e.compounding_posology || '') + ' ' + (e.english_translation || '') + ' ' + (e.root_diagnosis || '') + ' ' + (e.photo_credit || '') + ' ' + (e.pharma_link || '')).toLowerCase();
            return keywords.some(kw => txt.includes(kw));
        });
    } else if (currentBotanicalFilter === 'pending') {
        entries = entries.filter(e => e.status !== 'IDENTIFIED' && e.status !== 'MISSING_FOLIO');
    }

    if (query) {
        entries = entries.filter(e =>
            e.folio.toLowerCase().includes(query) ||
            (e.binomial || '').toLowerCase().includes(query) ||
            (e.common_name || '').toLowerCase().includes(query) ||
            (e.family || '').toLowerCase().includes(query)
        );
    }

    grid.innerHTML = '';
    if (entries.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1 / -1; text-align:center; padding:3rem; color:var(--text-muted);">No botanical profiles matched "${query}".</div>`;
        return;
    }

    const dailyVote = typeof getDailyVoteStatus === 'function'
        ? getDailyVoteStatus()
        : { allowed: true, usedToday: false, record: null, hours: 0, mins: 0 };

    entries.forEach(entry => {
        const cleanFolio = entry.folio.toLowerCase().replace(/^f/, '').trim();
        const fKey = 'f' + cleanFolio;
        const facsInfo = resolveBotanicalFolioImg(cleanFolio, fKey, folioImages);
        const plantPhotoSrc = (entry.plant_photo && entry.plant_photo !== '') ? withBotanicalVer(entry.plant_photo) : '';
        const animGifSrc = getBotanicalAnimGifSrc(fKey);
        const animGifBadgeHtml = animGifSrc
            ? `<img src="${animGifSrc}" alt="${entry.common_name} Animated Cel" title="Living 2D Watercolor Cel (${fKey})" loading="lazy" style="position:absolute; right:6px; bottom:6px; width:54px; height:54px; object-fit:contain; background:rgba(248,243,232,0.92); border:1px solid rgba(139,30,30,0.45); border-radius:6px; padding:2px; box-shadow:0 2px 6px rgba(0,0,0,0.45); pointer-events:none;">`
            : '';
        const noPhotoCellHtml = `<div style="display:flex; align-items:center; justify-content:center; text-align:center; height:100%; width:100%; padding:0.5rem; background:#1E1914; color:#C4B69C; font-size:0.74rem; line-height:1.35;">No verified photograph on file</div>`;
        const plantCellHtml = plantPhotoSrc
            ? `<img src="${plantPhotoSrc}" alt="${entry.common_name}" style="height:100%; width:100%; object-fit:contain;" loading="lazy" onerror="this.onerror=null; this.outerHTML='<div style=&quot;display:flex;align-items:center;justify-content:center;text-align:center;height:100%;width:100%;padding:0.5rem;background:#1E1914;color:#C4B69C;font-size:0.74rem;line-height:1.35;&quot;>No verified photograph on file</div>';">`
            : noPhotoCellHtml;
        const facsCellHtml = facsInfo.isLost
            ? `<div style="display:flex; align-items:center; justify-content:center; text-align:center; height:100%; width:100%; padding:0.5rem; background:#1E1914; color:#F3ECE0; font-size:0.74rem; line-height:1.35; border-right:1px solid rgba(206,191,164,0.28);">Lost Folio ${fKey}<br>(pre-1912)</div>`
            : `<img src="${facsInfo.src}" alt="${fKey} Drawing" style="height:100%; width:100%; object-fit:contain; border-right:1px solid rgba(206,191,164,0.28);" loading="lazy">`;
        const diagRaw = entry.root_diagnosis || '';
        const diagShort = diagRaw.length > 115 ? (diagRaw.substring(0, 115) + '...') : diagRaw;
        const card = document.createElement('div');
        card.className = 'botanical-card';

        const isIdentified = entry.status === 'IDENTIFIED';
        const isMissingFolio = entry.status === 'MISSING_FOLIO';

        if (isIdentified || isMissingFolio) {
            const pillClass = isIdentified ? 'identified' : 'pending';
            const pillLabel = isIdentified ? '✓ VERIFIED · Uncontested' : 'MISSING LEAF · Pre-1912';
            card.innerHTML = `
                <div class="botanical-card-header">
                    <span>Folio ${fKey}</span>
                    <span class="dossier-pill ${pillClass}" style="font-size:0.68rem; padding:0.15rem 0.45rem; font-weight:700;">
                        ${pillLabel}
                    </span>
                </div>
                <div class="botanical-card-img-wrap" style="display:grid; grid-template-columns:1fr 1fr; background:#1E1914; position:relative;">
                    ${facsCellHtml}
                    ${plantCellHtml}
                    ${animGifBadgeHtml}
                </div>
                <div style="padding:0.85rem; flex:1; display:flex; flex-direction:column;">
                    <div style="font-family:'Cinzel', serif; font-size:0.95rem; font-weight:700; color:var(--rubric); margin-bottom:0.2rem;">
                        ${entry.common_name}
                    </div>
                    <div style="font-size:0.8rem; font-style:italic; color:var(--azurite); margin-bottom:0.4rem;">
                        ${entry.binomial} (${entry.family})
                    </div>
                    <div style="font-size:0.78rem; color:var(--ink-muted); line-height:1.45; margin-bottom:0.75rem; flex:1;">
                        ${diagShort}
                    </div>
                    ${(window.MV_CART && window.MV_CART.renderGermplasmPanel) ? window.MV_CART.renderGermplasmPanel({ folioKey: fKey, scientificName: entry.binomial, safetyTier: 'STANDARD_MEDICINAL', compact: true }) : ''}
                    <div style="display:flex; gap:0.35rem;">
                        <button class="btn-action btn-highlight" onclick="openBotanicalDossier('${fKey}')" style="flex:1; justify-content:center; padding:0.35rem; font-size:0.75rem;">
                            Inspect Photos
                        </button>
                        <button class="btn-action" onclick="if(typeof loadPageMap==='function'){loadPageMap('${fKey}'); closeModal('botanicalGalleryModal'); openPageMapExplorer();}else{window.location.href='page-map.html?f=${fKey}';}" style="padding:0.35rem 0.5rem; font-size:0.75rem;" title="Page Map">
                            🗺️
                        </button>
                        <button class="btn-action" onclick="window.location.href='forensics.html?folio=${cleanFolio}';" style="padding:0.35rem 0.5rem; font-size:0.75rem;" title="Inspect in XVI. Multispectral &amp; RTI Lab">
                            🔬
                        </button>
                    </div>
                </div>
            `;
        } else {
            const tallies = typeof getFolioVoteTallies === 'function'
                ? getFolioVoteTallies(fKey)
                : { up: 0, down: 0, net: 0, userVoteToday: null };
            const isLocked = !dailyVote.allowed;
            const votedUpHere = tallies.userVoteToday === 'up';
            const votedDownHere = tallies.userVoteToday === 'down';
            const voteHint = isLocked
                ? (votedUpHere || votedDownHere ? 'Voted today' : `1/day lock (${dailyVote.hours}h ${dailyVote.mins}m)`)
                : '1 vote / day';

            card.innerHTML = `
                <div class="botanical-card-header">
                    <span>Folio ${fKey}</span>
                    <span class="dossier-pill pending" style="font-size:0.68rem; padding:0.15rem 0.45rem; font-weight:700;">
                        UNVERIFIED · Proposed Match
                    </span>
                </div>
                <div class="botanical-card-img-wrap" style="display:grid; grid-template-columns:1fr 1fr; background:#1E1914; position:relative;">
                    ${facsCellHtml}
                    ${plantCellHtml}
                    ${animGifBadgeHtml}
                </div>
                <div style="padding:0.85rem; flex:1; display:flex; flex-direction:column;">
                    <div style="font-family:'Cinzel', serif; font-size:0.95rem; font-weight:700; color:var(--rubric); margin-bottom:0.2rem;">
                        ${entry.common_name}
                    </div>
                    <div style="font-size:0.8rem; font-style:italic; color:var(--azurite); margin-bottom:0.4rem;">
                        ${entry.binomial}${entry.family ? ' (' + entry.family + ')' : ''}
                    </div>
                    <div style="font-size:0.78rem; color:var(--ink-muted); line-height:1.45; margin-bottom:0.65rem; flex:1;">
                        ${diagShort}
                    </div>
                    ${(window.MV_CART && window.MV_CART.renderGermplasmPanel) ? window.MV_CART.renderGermplasmPanel({ folioKey: fKey, scientificName: entry.binomial, safetyTier: 'STANDARD_MEDICINAL', compact: true }) : ''}
                    <div style="background:var(--vellum-inset); border:1px solid var(--vellum-border); border-radius:4px; padding:0.45rem 0.55rem; margin-bottom:0.6rem;">
                        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.7rem; color:var(--ink-muted); margin-bottom:0.35rem;">
                            <span style="font-weight:700; color:var(--ochre);">Our Proposed Match</span>
                            <span>${voteHint}</span>
                        </div>
                        <div style="display:flex; gap:0.35rem;">
                            <button class="btn-agree" onclick="castBotanicalVote('${fKey}', 'up', event)" ${isLocked ? 'disabled' : ''} style="flex:1; background:${votedUpHere ? 'rgba(43,89,66,0.22)' : 'var(--verdigris-soft)'}; border:1px solid var(--verdigris); color:var(--verdigris); font-size:0.72rem; padding:0.32rem 0.45rem; border-radius:4px; cursor:${isLocked ? 'not-allowed' : 'pointer'}; opacity:${isLocked && !votedUpHere ? '0.52' : '1'}; font-weight:700; display:flex; align-items:center; justify-content:center; gap:0.25rem;" title="Upvote proposed plant match (1 vote per day)">
                                <span>▲</span> Upvote (${tallies.up})
                            </button>
                            <button class="btn-disagree" onclick="castBotanicalVote('${fKey}', 'down', event)" ${isLocked ? 'disabled' : ''} style="flex:1; background:${votedDownHere ? 'rgba(139,38,29,0.22)' : 'var(--rubric-soft)'}; border:1px solid var(--rubric); color:var(--rubric); font-size:0.72rem; padding:0.32rem 0.45rem; border-radius:4px; cursor:${isLocked ? 'not-allowed' : 'pointer'}; opacity:${isLocked && !votedDownHere ? '0.52' : '1'}; font-weight:700; display:flex; align-items:center; justify-content:center; gap:0.25rem;" title="Downvote proposed plant match (1 vote per day)">
                                <span>▼</span> Downvote (${tallies.down})
                            </button>
                        </div>
                    </div>
                    <div style="display:flex; gap:0.35rem;">
                        <button class="btn-action btn-highlight" onclick="openBotanicalDossier('${fKey}')" style="flex:1; justify-content:center; padding:0.35rem; font-size:0.75rem;">
                            Inspect Photos
                        </button>
                        <button class="btn-action" onclick="openBestGuessModal('${fKey}')" style="padding:0.35rem 0.55rem; font-size:0.74rem; border-color:var(--ochre); color:var(--ochre);" title="Propose alternative taxon">
                            💡 Alt
                        </button>
                        <button class="btn-action" onclick="if(typeof loadPageMap==='function'){loadPageMap('${fKey}'); closeModal('botanicalGalleryModal'); openPageMapExplorer();}else{window.location.href='page-map.html?f=${fKey}';}" style="padding:0.35rem 0.45rem; font-size:0.75rem;" title="Page Map">
                            🗺️
                        </button>
                        <button class="btn-action" onclick="window.location.href='forensics.html?folio=${cleanFolio}';" style="padding:0.35rem 0.45rem; font-size:0.75rem;" title="Inspect in XVI. Multispectral &amp; RTI Lab">
                            🔬
                        </button>
                    </div>
                </div>
            `;
        }

        grid.appendChild(card);
    });
}

function openBotanicalGallery() {
    const modal = document.getElementById('botanicalGalleryModal');
    if (modal) {
        modal.classList.add('active');
        renderBotanicalGallery();
    } else {
        window.location.href = 'botanical.html';
    }
}

var ANIM_BOTANICAL_FOLIOS = {
    f1v: 1, f2r: 1, f2v: 1, f3r: 1, f3v: 1, f4r: 1, f4v: 1, f5r: 1, f5v: 1,
    f6r: 1, f6v: 1, f7r: 1, f7v: 1, f8r: 1, f8v: 1, f9r: 1, f9v: 1, f10r: 1,
    f10v: 1, f11r: 1, f13r: 1, f13v: 1, f14r: 1, f14v: 1, f15r: 1, f15v: 1,
    f16r: 1, f16v: 1, f17v: 1, f18r: 1, f18v: 1, f19r: 1, f19v: 1, f20r: 1,
    f25r: 1, f25v: 1, f26v: 1, f33v: 1, f38v: 1, f41v: 1, f51v: 1, f65r: 1, f93r: 1
};

function getBotanicalAnimGifSrc(fKey) {
    return ANIM_BOTANICAL_FOLIOS[fKey] ? ('assets/plants_anim/' + fKey + '.gif') : '';
}

function openBotanicalCatalog() {
    openBotanicalGallery();
}

function openBotanicalDossier(folio, focusZone) {
    const cleanFolio = String(folio).toLowerCase().replace(/^f/, '').trim();
    const fKey = 'f' + cleanFolio;
    const botanicalData = window.BOTANICAL_DATA || {};
    const folioImages = window.FOLIO_IMAGES_DATA || {};
    const entry = botanicalData[fKey] || botanicalData[cleanFolio] || null;
    if (!entry) return;

    const animGifSrc = getBotanicalAnimGifSrc(fKey);
    const animTitleBadge = animGifSrc
        ? `<img src="${animGifSrc}" alt="${entry.common_name} Animated Cel" style="width:52px; height:52px; object-fit:contain; background:rgba(248,243,232,0.92); border:1px solid rgba(139,30,30,0.35); border-radius:6px; padding:2px;">`
        : '';
    const titleEl = document.getElementById('botanicalDossierTitle');
    if (titleEl) {
        titleEl.innerHTML = `<span style="display:inline-flex; align-items:center; gap:0.55rem;"><span>🌿</span><span>Forensic Botanical Identification Dossier · Folio ${fKey}</span>${animTitleBadge}</span>`;
    }

    const facsInfo = resolveBotanicalFolioImg(cleanFolio, fKey, folioImages);
    const plantPhotoSrc = (entry.plant_photo && entry.plant_photo !== '') ? withBotanicalVer(entry.plant_photo) : '';
    const rootPhotoSrc = (entry.root_photo && entry.root_photo !== '') ? withBotanicalVer(entry.root_photo) : '';
    const missingPhotoCardHtml = `<div style="display:flex; align-items:center; justify-content:center; height:100%; min-height:220px; background:#1E1914; color:#C4B69C; text-align:center; padding:1rem; font-size:0.84rem;">No verified photograph on file</div>`;
    const dossierPlantBody = plantPhotoSrc
        ? `<img src="${plantPhotoSrc}" alt="${entry.common_name}" onerror="this.onerror=null; this.outerHTML='<div style=&quot;display:flex;align-items:center;justify-content:center;height:100%;min-height:220px;background:#1E1914;color:#C4B69C;text-align:center;padding:1rem;font-size:0.84rem;&quot;>No verified photograph on file</div>';">`
        : missingPhotoCardHtml;
    const dossierRootBody = rootPhotoSrc
        ? `<img src="${rootPhotoSrc}" alt="${entry.common_name} Root" onerror="this.onerror=null; this.outerHTML='<div style=&quot;display:flex;align-items:center;justify-content:center;height:100%;min-height:220px;background:#1E1914;color:#C4B69C;text-align:center;padding:1rem;font-size:0.84rem;&quot;>No verified photograph on file</div>';">`
        : missingPhotoCardHtml;
    const dossierFacsBody = facsInfo.isLost
        ? `<div style="display:flex; align-items:center; justify-content:center; height:100%; min-height:220px; background:#1E1914; color:#F3ECE0; text-align:center; padding:1rem; font-size:0.88rem;">Lost Folio ${fKey} (missing prior to 1912)</div>`
        : `<img src="${facsInfo.src}" alt="${fKey} Drawing">`;
    const isPending = entry.status !== 'IDENTIFIED' && entry.status !== 'MISSING_FOLIO';
    const tallies = typeof getFolioVoteTallies === 'function' ? getFolioVoteTallies(fKey) : { up: 0, down: 0, net: 0 };
    const dailyVote = typeof getDailyVoteStatus === 'function' ? getDailyVoteStatus() : { allowed: true };

    const modalBody = document.getElementById('botanicalDossierBody');
    if (modalBody) {
        const dossierMap = window.FOLIO_DOSSIER_MAP || {};
        const bKey = String(entry.binomial || '').toLowerCase().trim().split(' ').filter(Boolean).slice(0, 2).join(' ');
        const dossierRef = dossierMap[fKey] || dossierMap[cleanFolio] || dossierMap[bKey] || null;
        const dossierBtnHtml = dossierRef
            ? `<div style="margin-top:1rem; display:flex; gap:0.6rem; flex-wrap:wrap; align-items:center;"><a href="dossier.html?slug=${encodeURIComponent(dossierRef.slug)}&v=${BOTANICAL_ASSET_VER}" class="btn-action btn-highlight" style="display:inline-block; padding:0.65rem 1.2rem; text-decoration:none;">⚗️ Open Full 10-Section Spagyric Dossier &rarr;</a><button type="button" onclick="if(window.MV_CART){window.MV_CART.quickPick('${fKey}');}" class="btn-action" style="padding:0.65rem 1rem; border-color:var(--rubric); color:var(--rubric); font-weight:700;">Order Print / 2D Cel (${fKey})</button></div>`
            : `<div style="margin-top:1rem;"><button type="button" onclick="if(window.MV_CART){window.MV_CART.quickPick('${fKey}');}" class="btn-action" style="padding:0.6rem 1rem; border-color:var(--rubric); color:var(--rubric); font-weight:700;">Order Print / 2D Cel (${fKey})</button></div>`;

        const dossierVoteBlock = !isPending ? '' : `
            <div style="margin-top:1rem; padding:0.85rem 1rem; background:var(--ochre-soft); border:1px solid var(--ochre); border-radius:6px; display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
                <div style="font-size:0.84rem; color:var(--ink);">
                    <strong>Vote on Proposed Match (1/day):</strong> Does Folio ${fKey} match <em>${entry.binomial || entry.common_name}</em>?
                </div>
                <div style="display:flex; gap:0.45rem;">
                    <button class="btn-agree" onclick="castBotanicalVote('${fKey}', 'up', event)" ${!dailyVote.allowed ? 'disabled' : ''} style="background:var(--verdigris-soft); border:1px solid var(--verdigris); color:var(--verdigris); padding:0.4rem 0.75rem; border-radius:4px; cursor:${!dailyVote.allowed ? 'not-allowed' : 'pointer'}; opacity:${!dailyVote.allowed ? '0.5' : '1'}; font-weight:700;">
                        ▲ Upvote (${tallies.up})
                    </button>
                    <button class="btn-disagree" onclick="castBotanicalVote('${fKey}', 'down', event)" ${!dailyVote.allowed ? 'disabled' : ''} style="background:var(--rubric-soft); border:1px solid var(--rubric); color:var(--rubric); padding:0.4rem 0.75rem; border-radius:4px; cursor:${!dailyVote.allowed ? 'not-allowed' : 'pointer'}; opacity:${!dailyVote.allowed ? '0.5' : '1'}; font-weight:700;">
                        ▼ Downvote (${tallies.down})
                    </button>
                    <button class="btn-action" onclick="closeModal('botanicalDossierModal'); openBestGuessModal('${fKey}');" style="padding:0.4rem 0.75rem; font-size:0.8rem;">
                        💡 Propose Alternative
                    </button>
                </div>
            </div>
        `;

        modalBody.innerHTML = `
            <div class="dossier-grid">
                <div>
                    <div style="font-size:0.78rem; text-transform:uppercase; color:var(--rubric); margin-bottom:0.4rem; font-weight:700;">
                        1. Yale MS 408 High-Res Facsimile (${fKey})
                    </div>
                    <div class="dossier-img-card">
                        ${dossierFacsBody}
                    </div>
                </div>
                <div>
                    <div style="font-size:0.78rem; text-transform:uppercase; color:var(--azurite); margin-bottom:0.4rem; font-weight:700;">
                        2. Comparative Botanical Photograph (${entry.common_name})
                    </div>
                    <div class="dossier-img-card">
                        ${dossierPlantBody}
                    </div>
                </div>
                <div>
                    <div style="font-size:0.78rem; text-transform:uppercase; color:var(--verdigris); margin-bottom:0.4rem; font-weight:700;">
                        3. Microscopic Root / Specimen Morphology
                    </div>
                    <div class="dossier-img-card">
                        ${dossierRootBody}
                    </div>
                </div>
            </div>

            <div style="margin-top:1.5rem; background:var(--vellum-plate); border:1px solid var(--vellum-border-strong); border-radius:6px; padding:1.25rem;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.75rem; flex-wrap:wrap; gap:0.5rem;">
                    <div>
                        <h2 style="font-family:'Cinzel', serif; color:var(--rubric); margin:0 0 0.2rem 0; font-size:1.4rem;">
                            ${entry.common_name}
                        </h2>
                        <div style="font-size:0.95rem; font-style:italic; color:var(--azurite);">
                            ${entry.binomial}${entry.family ? ' (' + entry.family + ')' : ''}
                        </div>
                    </div>
                    <span class="dossier-pill ${entry.status === 'MISSING_FOLIO' ? 'pending' : (isPending ? 'pending' : 'identified')}">
                        ${entry.status === 'MISSING_FOLIO' ? 'MISSING LEAF · Pre-1912' : (isPending ? 'UNVERIFIED · Proposed Match (Open to Vote)' : '✓ VERIFIED · Uncontested Identification')}
                    </span>
                </div>

                <div style="font-size:0.92rem; line-height:1.6; color:var(--ink); margin-bottom:1rem;">
                    <strong style="color:var(--ochre);">Codicological Diagnosis:</strong> ${entry.root_diagnosis}
                </div>

                <div style="background:var(--vellum-inset); border-left:3px solid var(--verdigris); padding:0.75rem 1rem; border-radius:4px; font-size:0.88rem; color:var(--ink);">
                    <strong style="color:var(--verdigris);">Galenic Compounding &amp; Posology:</strong> ${entry.compounding_posology || 'Apothecary Simplex used in classical compounding.'}
                </div>
                ${(window.MV_CART && window.MV_CART.renderGermplasmPanel) ? '<div style="margin-top:0.85rem;">' + window.MV_CART.renderGermplasmPanel({ folioKey: fKey, scientificName: entry.binomial, safetyTier: 'STANDARD_MEDICINAL', compact: false }) + '</div>' : ''}
                ${dossierVoteBlock}
                ${dossierBtnHtml}
            </div>
        `;
    }

    const modal = document.getElementById('botanicalDossierModal');
    if (modal) modal.classList.add('active');
}

window.setBotanicalFilter = setBotanicalFilter;
window.renderBotanicalGallery = renderBotanicalGallery;
window.openBotanicalGallery = openBotanicalGallery;
window.openBotanicalCatalog = openBotanicalCatalog;
window.openBotanicalDossier = openBotanicalDossier;
window.addEventListener('mvCartUpdated', function () {
    if (document.getElementById('botanicalGalleryGrid')) renderBotanicalGallery();
});
