/**
 * THE MECHANICAL VOYNICH · MASTER BOTANICAL INDEX & DOSSIER ENGINE
 * Author: Tammy Lou Casey · Independent Codicological Research
 */
let currentBotanicalFilter = 'all';

function setBotanicalFilter(filterType) {
    currentBotanicalFilter = filterType;
    document.querySelectorAll('.btn-bot-filter').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById('btnBotFilter' + filterType.charAt(0).toUpperCase() + filterType.slice(1));
    if (btn) btn.classList.add('active');
    renderBotanicalGallery();
}

function updateBotanicalCountsAndBanner(entriesAll) {
    const verifiedCount = entriesAll.filter(e => e.status === 'IDENTIFIED').length;
    const unverifiedCount = entriesAll.filter(e => e.status !== 'IDENTIFIED').length;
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
            banner.innerHTML = `<div style="background:rgba(245,158,11,0.14); border:1px solid rgba(245,158,11,0.45); border-radius:8px; padding:0.7rem 1rem; color:#fde68a; font-size:0.84rem; font-weight:600;">🔒 ${notice}</div>`;
        } else if (daily.usedToday && daily.record) {
            const dirLabel = daily.record.direction === 'down' ? 'downvoted ▼' : 'upvoted ▲';
            banner.innerHTML = `<div style="background:rgba(56,189,248,0.10); border:1px solid rgba(56,189,248,0.35); border-radius:8px; padding:0.7rem 1rem; color:#e0f2fe; font-size:0.84rem;">🗳️ <strong>Daily Vote Recorded:</strong> You ${dirLabel} Folio <strong>${daily.record.folio}</strong> today (1/day limit — next vote in <strong>${daily.hours}h ${daily.mins}m</strong>).</div>`;
        } else {
            banner.innerHTML = `<div style="background:rgba(52,211,153,0.10); border:1px solid rgba(52,211,153,0.35); border-radius:8px; padding:0.7rem 1rem; color:#d1fae5; font-size:0.84rem;">🗳️ <strong>Daily Match Vote Open:</strong> Verified plants are marked <strong>VERIFIED · Uncontested</strong>. Unverified matches accept <strong>1 Upvote or Downvote per day</strong>.</div>`;
        }
    }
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
        entries = entries.filter(e => e.status !== 'IDENTIFIED');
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
        const facsImg = folioImages[fKey] || folioImages[cleanFolio] || 'https://collections.library.yale.edu/iiif/2/1006076/full/1024,/0/default.jpg';
        const card = document.createElement('div');
        card.className = 'botanical-card';

        const isIdentified = entry.status === 'IDENTIFIED';

        if (isIdentified) {
            card.innerHTML = `
                <div class="botanical-card-header">
                    <span>Folio ${fKey}</span>
                    <span class="dossier-pill identified" style="font-size:0.68rem; padding:0.15rem 0.45rem; font-weight:700;">
                        ✓ VERIFIED · Uncontested
                    </span>
                </div>
                <div class="botanical-card-img-wrap" style="display:grid; grid-template-columns:1fr 1fr; background:#05070a; position:relative;">
                    <img src="${facsImg}" alt="${fKey} Drawing" style="height:100%; width:100%; object-fit:contain; border-right:1px solid rgba(255,255,255,0.08);" loading="lazy">
                    <img src="${entry.plant_photo || entry.root_photo || ''}" alt="${entry.common_name}" style="height:100%; width:100%; object-fit:contain;" loading="lazy" onerror="this.onerror=null; this.src='assets/botanical_svg/${fKey}_plant.svg';">
                </div>
                <div style="padding:0.85rem; flex:1; display:flex; flex-direction:column;">
                    <div style="font-family:'Cinzel', serif; font-size:0.95rem; font-weight:700; color:var(--gold-light); margin-bottom:0.2rem;">
                        ${entry.common_name}
                    </div>
                    <div style="font-size:0.8rem; font-style:italic; color:var(--cyan-astro); margin-bottom:0.4rem;">
                        ${entry.binomial} (${entry.family})
                    </div>
                    <div style="font-size:0.75rem; color:var(--text-muted); line-height:1.4; margin-bottom:0.75rem; flex:1;">
                        ${(entry.root_diagnosis || '').substring(0, 115)}...
                    </div>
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
                    <span class="dossier-pill pending" style="font-size:0.68rem; padding:0.15rem 0.45rem; background:rgba(212,175,55,0.18); border-color:var(--gold); color:var(--gold-light); font-weight:700;">
                        UNVERIFIED · Proposed Match
                    </span>
                </div>
                <div class="botanical-card-img-wrap" style="display:grid; grid-template-columns:1fr 1fr; background:#05070a; position:relative;">
                    <img src="${facsImg}" alt="${fKey} Drawing" style="height:100%; width:100%; object-fit:contain; border-right:1px solid rgba(255,255,255,0.08);" loading="lazy">
                    <img src="${entry.plant_photo || entry.root_photo || ''}" alt="${entry.common_name}" style="height:100%; width:100%; object-fit:contain;" loading="lazy" onerror="this.onerror=null; this.src='assets/botanical_svg/${fKey}_plant.svg';">
                </div>
                <div style="padding:0.85rem; flex:1; display:flex; flex-direction:column;">
                    <div style="font-family:'Cinzel', serif; font-size:0.95rem; font-weight:700; color:var(--gold-light); margin-bottom:0.2rem;">
                        ${entry.common_name}
                    </div>
                    <div style="font-size:0.8rem; font-style:italic; color:var(--cyan-astro); margin-bottom:0.4rem;">
                        ${entry.binomial}${entry.family ? ' (' + entry.family + ')' : ''}
                    </div>
                    <div style="font-size:0.75rem; color:var(--text-muted); line-height:1.4; margin-bottom:0.65rem; flex:1;">
                        ${(entry.root_diagnosis || '').substring(0, 115)}...
                    </div>
                    <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.10); border-radius:6px; padding:0.45rem 0.55rem; margin-bottom:0.6rem;">
                        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.68rem; color:var(--text-muted); margin-bottom:0.35rem;">
                            <span style="font-weight:700; color:var(--gold-light);">Our Proposed Match</span>
                            <span>${voteHint}</span>
                        </div>
                        <div style="display:flex; gap:0.35rem;">
                            <button class="btn-agree" onclick="castBotanicalVote('${fKey}', 'up', event)" ${isLocked ? 'disabled' : ''} style="flex:1; background:${votedUpHere ? 'rgba(52,211,153,0.34)' : 'rgba(52,211,153,0.14)'}; border:1px solid rgba(52,211,153,${votedUpHere ? '0.9' : '0.45'}); color:#34d399; font-size:0.72rem; padding:0.32rem 0.45rem; border-radius:5px; cursor:${isLocked ? 'not-allowed' : 'pointer'}; opacity:${isLocked && !votedUpHere ? '0.52' : '1'}; font-weight:700; display:flex; align-items:center; justify-content:center; gap:0.25rem;" title="Upvote proposed plant match (1 vote per day)">
                                <span>▲</span> Upvote (${tallies.up})
                            </button>
                            <button class="btn-disagree" onclick="castBotanicalVote('${fKey}', 'down', event)" ${isLocked ? 'disabled' : ''} style="flex:1; background:${votedDownHere ? 'rgba(248,113,113,0.34)' : 'rgba(248,113,113,0.14)'}; border:1px solid rgba(248,113,113,${votedDownHere ? '0.9' : '0.45'}); color:#fca5a5; font-size:0.72rem; padding:0.32rem 0.45rem; border-radius:5px; cursor:${isLocked ? 'not-allowed' : 'pointer'}; opacity:${isLocked && !votedDownHere ? '0.52' : '1'}; font-weight:700; display:flex; align-items:center; justify-content:center; gap:0.25rem;" title="Downvote proposed plant match (1 vote per day)">
                                <span>▼</span> Downvote (${tallies.down})
                            </button>
                        </div>
                    </div>
                    <div style="display:flex; gap:0.35rem;">
                        <button class="btn-action btn-highlight" onclick="openBotanicalDossier('${fKey}')" style="flex:1; justify-content:center; padding:0.35rem; font-size:0.75rem;">
                            Inspect Photos
                        </button>
                        <button class="btn-action" onclick="openBestGuessModal('${fKey}')" style="padding:0.35rem 0.55rem; font-size:0.74rem; border-color:var(--gold); color:var(--gold-light);" title="Propose alternative taxon">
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

    const titleEl = document.getElementById('botanicalDossierTitle');
    if (titleEl) {
        titleEl.innerHTML = `<span>🌿</span> Forensic Botanical Identification Dossier · Folio ${fKey}`;
    }

    const facsImg = folioImages[fKey] || folioImages[cleanFolio] || 'https://collections.library.yale.edu/iiif/2/1006076/full/1024,/0/default.jpg';
    const isPending = entry.status !== 'IDENTIFIED';
    const tallies = typeof getFolioVoteTallies === 'function' ? getFolioVoteTallies(fKey) : { up: 0, down: 0, net: 0 };
    const dailyVote = typeof getDailyVoteStatus === 'function' ? getDailyVoteStatus() : { allowed: true };

    const modalBody = document.getElementById('botanicalDossierBody');
    if (modalBody) {
        const dossierMap = window.FOLIO_DOSSIER_MAP || {};
        const bKey = String(entry.binomial || '').toLowerCase().trim().split(' ').filter(Boolean).slice(0, 2).join(' ');
        const dossierRef = dossierMap[fKey] || dossierMap[cleanFolio] || dossierMap[bKey] || null;
        const dossierBtnHtml = dossierRef
            ? `<div style="margin-top:1rem;"><a href="dossier.html?slug=${encodeURIComponent(dossierRef.slug)}" class="btn-action btn-highlight" style="display:inline-block; padding:0.65rem 1.2rem; text-decoration:none;">⚗️ Open Full 10-Section Spagyric Dossier &rarr;</a></div>`
            : '';

        const dossierVoteBlock = !isPending ? '' : `
            <div style="margin-top:1rem; padding:0.85rem 1rem; background:rgba(212,175,55,0.08); border:1px solid rgba(212,175,55,0.35); border-radius:8px; display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
                <div style="font-size:0.82rem; color:#fde68a;">
                    <strong>Vote on Proposed Match (1/day):</strong> Does Folio ${fKey} match <em>${entry.binomial || entry.common_name}</em>?
                </div>
                <div style="display:flex; gap:0.45rem;">
                    <button class="btn-agree" onclick="castBotanicalVote('${fKey}', 'up', event)" ${!dailyVote.allowed ? 'disabled' : ''} style="background:rgba(52,211,153,0.16); border:1px solid rgba(52,211,153,0.5); color:#34d399; padding:0.4rem 0.75rem; border-radius:6px; cursor:${!dailyVote.allowed ? 'not-allowed' : 'pointer'}; opacity:${!dailyVote.allowed ? '0.5' : '1'}; font-weight:700;">
                        ▲ Upvote (${tallies.up})
                    </button>
                    <button class="btn-disagree" onclick="castBotanicalVote('${fKey}', 'down', event)" ${!dailyVote.allowed ? 'disabled' : ''} style="background:rgba(248,113,113,0.16); border:1px solid rgba(248,113,113,0.5); color:#fca5a5; padding:0.4rem 0.75rem; border-radius:6px; cursor:${!dailyVote.allowed ? 'not-allowed' : 'pointer'}; opacity:${!dailyVote.allowed ? '0.5' : '1'}; font-weight:700;">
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
                    <div style="font-size:0.78rem; text-transform:uppercase; color:var(--gold); margin-bottom:0.4rem; font-weight:700;">
                        1. Yale MS 408 High-Res Facsimile (${fKey})
                    </div>
                    <div class="dossier-img-card">
                        <img src="${facsImg}" alt="${fKey} Drawing">
                    </div>
                </div>
                <div>
                    <div style="font-size:0.78rem; text-transform:uppercase; color:var(--cyan-astro); margin-bottom:0.4rem; font-weight:700;">
                        2. Comparative Botanical Photograph (${entry.common_name})
                    </div>
                    <div class="dossier-img-card">
                        <img src="${entry.plant_photo || entry.root_photo || ''}" alt="${entry.common_name}" onerror="this.onerror=null; this.src='assets/botanical_svg/${fKey}_plant.svg';">
                    </div>
                </div>
                <div>
                    <div style="font-size:0.78rem; text-transform:uppercase; color:var(--emerald-herbal); margin-bottom:0.4rem; font-weight:700;">
                        3. Microscopic Root / Specimen Morphology
                    </div>
                    <div class="dossier-img-card">
                        <img src="${entry.root_photo || entry.plant_photo || ''}" alt="${entry.common_name} Root" onerror="this.onerror=null; this.src='assets/botanical_svg/${fKey}_root.svg';">
                    </div>
                </div>
            </div>

            <div style="margin-top:1.5rem; background:rgba(0,0,0,0.4); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:1.25rem;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.75rem; flex-wrap:wrap; gap:0.5rem;">
                    <div>
                        <h2 style="font-family:'Cinzel', serif; color:var(--gold-light); margin:0 0 0.2rem 0; font-size:1.4rem;">
                            ${entry.common_name}
                        </h2>
                        <div style="font-size:0.95rem; font-style:italic; color:var(--cyan-astro);">
                            ${entry.binomial}${entry.family ? ' (' + entry.family + ')' : ''}
                        </div>
                    </div>
                    <span class="dossier-pill ${isPending ? 'pending' : 'identified'}">
                        ${isPending ? 'UNVERIFIED · Proposed Match (Open to Vote)' : '✓ VERIFIED · Uncontested Identification'}
                    </span>
                </div>

                <div style="font-size:0.88rem; line-height:1.6; color:#e2e8f0; margin-bottom:1rem;">
                    <strong style="color:var(--gold);">Codicological Diagnosis:</strong> ${entry.root_diagnosis}
                </div>

                <div style="background:rgba(255,255,255,0.02); border-left:3px solid var(--emerald-herbal); padding:0.75rem 1rem; border-radius:4px; font-size:0.84rem; color:#cbd5e1;">
                    <strong style="color:#fff;">Galenic Compounding &amp; Posology:</strong> ${entry.compounding_posology || 'Apothecary Simplex used in classical compounding.'}
                </div>
                ${dossierVoteBlock}
                ${dossierBtnHtml}
            </div>
        `;
    }

    const modal = document.getElementById('botanicalDossierModal');
    if (modal) modal.classList.add('active');
}

// Window Exports
window.setBotanicalFilter = setBotanicalFilter;
window.renderBotanicalGallery = renderBotanicalGallery;
window.openBotanicalGallery = openBotanicalGallery;
window.openBotanicalCatalog = openBotanicalCatalog;
window.openBotanicalDossier = openBotanicalDossier;
