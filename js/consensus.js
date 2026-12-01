/**
 * THE MECHANICAL VOYNICH · PALEOBOTANY MATCH VOTING & HYPOTHESIS ENGINE
 * Rule P40 Strict Real Data · Daily Rate-Limit (1 vote / day, 1 alternative guess / day)
 * Author: Tammy Lou Casey · Independent Codicological Research
 */
var LAST_GUESS_KEY = 'voynich_paleobotany_last_guess_timestamp';
var CUSTOM_GUESSES_KEY = 'voynich_paleobotany_custom_guesses_v3';
var MATCH_VOTES_KEY = 'mv_botanical_match_votes_v1';
var DAILY_VOTE_LOCK_KEY = 'mv_botanical_daily_vote_v1';

var CURATED_PALEOMEDICAL_GENERA = [
    "Aconitum (Monkshood)", "Alchemilla (Lady's Mantle)", "Allium (Garlic/Leek)", "Anemone (Windflower)",
    "Aristolochia (Birthwort)", "Artemisia (Wormwood/Mugwort)", "Asarum (Asarabacca)", "Atropa (Belladonna)",
    "Bryonia (White Bryony)", "Carduus (Thistle)", "Centaurea (Knapweed)", "Chelidonium (Celandine)",
    "Cichorium (Chicory)", "Colchicum (Autumn Crocus)", "Conium (Hemlock)", "Convolvulus (Bindweed)",
    "Cyclamen (Sowbread)", "Datura (Thornapple)", "Digitalis (Foxglove)", "Dracunculus (Dragon Arum)",
    "Eryngium (Sea Holly)", "Euphorbia (Spurge)", "Gentiana (Gentian)", "Helleborus (Hellebore)",
    "Hyoscyamus (Henbane)", "Inula (Elecampane)", "Iris (Orris Root)", "Malva (Mallow)",
    "Mandragora (Mandrake)", "Mentha (Mint)", "Nymphaea (Water Lily)", "Paeonia (Peony)",
    "Papaver (Poppy)", "Plantago (Plantain)", "Polygonatum (Solomon's Seal)", "Polygonum (Bistort/Snakeweed)",
    "Ranunculus (Buttercup)", "Rubia (Madder)", "Salvia (Sage)", "Sambucus (Elder)", "Scrophularia (Figwort)",
    "Solanum (Nightshade)", "Symphytum (Comfrey)", "Taraxacum (Dandelion)", "Valeriana (Valerian)",
    "Veratrum (White Hellebore)", "Viola (Violet)"
];

function _normalizeFolioKey(fKey) {
    const clean = String(fKey || '').toLowerCase().replace(/^f/, '').trim();
    return 'f' + clean;
}

function getTodayDateKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function getDailyVoteStatus() {
    let rec = null;
    try {
        rec = JSON.parse(localStorage.getItem(DAILY_VOTE_LOCK_KEY) || 'null');
    } catch (e) {
        rec = null;
    }
    const today = getTodayDateKey();
    const now = Date.now();
    const oneDayMs = 24 * 60 * 60 * 1000;
    if (rec && rec.timestamp && (rec.date === today || (now - rec.timestamp) < oneDayMs)) {
        const untilTomorrow = Math.max(60000, oneDayMs - Math.max(0, now - rec.timestamp));
        const hours = Math.floor(untilTomorrow / (60 * 60 * 1000));
        const mins = Math.floor((untilTomorrow % (60 * 60 * 1000)) / (60 * 1000));
        return { allowed: false, usedToday: true, record: rec, hours, mins };
    }
    return { allowed: true, usedToday: false, record: null, hours: 0, mins: 0 };
}

function getFolioVoteTallies(fKey) {
    const key = _normalizeFolioKey(fKey);
    let votesMap = {};
    try {
        votesMap = JSON.parse(localStorage.getItem(MATCH_VOTES_KEY) || '{}');
    } catch (e) {
        votesMap = {};
    }
    const rec = votesMap[key] || { up: 0, down: 0 };
    const up = Math.max(0, parseInt(rec.up || 0, 10) || 0);
    const down = Math.max(0, parseInt(rec.down || 0, 10) || 0);
    const daily = getDailyVoteStatus();
    const userVoteToday = (daily.usedToday && daily.record && daily.record.folio === key) ? daily.record.direction : null;
    return { up, down, net: up - down, userVoteToday };
}

function getFolioGuesses(fKey) {
    const key = _normalizeFolioKey(fKey);
    let customMap = {};
    try {
        customMap = JSON.parse(localStorage.getItem(CUSTOM_GUESSES_KEY) || '{}');
    } catch (e) {
        customMap = {};
    }
    const combined = Array.isArray(customMap[key]) ? [...customMap[key]] : [];
    combined.sort((a, b) => (b.votes || 0) - (a.votes || 0));
    return combined;
}

function getTopGuessForFolio(fKey) {
    const list = getFolioGuesses(fKey);
    return list.length > 0 ? list[0] : null;
}

function checkCanSubmitGuess() {
    const last = parseInt(localStorage.getItem(LAST_GUESS_KEY) || '0', 10);
    const now = Date.now();
    const oneDayMs = 24 * 60 * 60 * 1000;
    if (last > 0 && (now - last) < oneDayMs) {
        const diff = oneDayMs - (now - last);
        const hours = Math.floor(diff / (60 * 60 * 1000));
        const mins = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
        return { allowed: false, hours, mins };
    }
    return { allowed: true, hours: 0, mins: 0 };
}

function castBotanicalVote(fKey, direction, event) {
    if (event) event.stopPropagation();
    const key = _normalizeFolioKey(fKey);
    const clean = key.replace(/^f/, '');
    const dir = direction === 'down' ? 'down' : 'up';

    const botanicalData = window.BOTANICAL_DATA || {};
    const entry = botanicalData[key] || botanicalData[clean] || null;
    if (entry && entry.status === 'IDENTIFIED') {
        return false;
    }

    const daily = getDailyVoteStatus();
    if (!daily.allowed && daily.record) {
        const msg = `Daily vote limit reached (1 vote/day). You voted ${daily.record.direction === 'down' ? 'DOWN' : 'UP'} on Folio ${daily.record.folio} today. Next vote unlocks in ${daily.hours}h ${daily.mins}m.`;
        const banner = document.getElementById('dailyVoteStatusBanner');
        if (banner) {
            banner.setAttribute('data-notice', msg);
            if (typeof renderBotanicalGallery === 'function') renderBotanicalGallery();
        } else {
            alert(msg);
        }
        return false;
    }

    let votesMap = {};
    try {
        votesMap = JSON.parse(localStorage.getItem(MATCH_VOTES_KEY) || '{}');
    } catch (e) {
        votesMap = {};
    }
    if (!votesMap[key] || typeof votesMap[key] !== 'object') {
        votesMap[key] = { up: 0, down: 0 };
    }
    if (dir === 'down') {
        votesMap[key].down = (parseInt(votesMap[key].down || 0, 10) || 0) + 1;
    } else {
        votesMap[key].up = (parseInt(votesMap[key].up || 0, 10) || 0) + 1;
    }
    localStorage.setItem(MATCH_VOTES_KEY, JSON.stringify(votesMap));

    localStorage.setItem(DAILY_VOTE_LOCK_KEY, JSON.stringify({
        date: getTodayDateKey(),
        timestamp: Date.now(),
        folio: key,
        direction: dir
    }));

    const banner = document.getElementById('dailyVoteStatusBanner');
    if (banner) banner.removeAttribute('data-notice');

    if (typeof renderBotanicalGallery === 'function') {
        renderBotanicalGallery();
    }
    const guessModal = document.getElementById('bestGuessModal');
    if (guessModal && guessModal.classList.contains('active')) {
        openBestGuessModal(key);
    }
    const dossierModal = document.getElementById('botanicalDossierModal');
    if (dossierModal && dossierModal.classList.contains('active') && typeof openBotanicalDossier === 'function') {
        openBotanicalDossier(key);
    }
    return true;
}

function upvoteBestGuess(fKey, event) {
    return castBotanicalVote(fKey, 'up', event);
}

function downvoteBestGuess(fKey, event) {
    return castBotanicalVote(fKey, 'down', event);
}

function openBestGuessModal(fKey) {
    const key = _normalizeFolioKey(fKey);
    const clean = key.replace(/^f/, '');
    const botanicalData = window.BOTANICAL_DATA || {};
    const folioImages = window.FOLIO_IMAGES_DATA || {};
    const entry = botanicalData[key] || botanicalData[clean] || { common_name: 'Simplex ' + key, binomial: 'Unresolved Taxon' };
    const facsImg = folioImages[key] || folioImages[clean] || 'https://collections.library.yale.edu/iiif/2/1006076/full/1024,/0/default.jpg';

    const modalTitle = document.getElementById('bestGuessModalTitle');
    if (modalTitle) {
        modalTitle.innerHTML = `<span>🗳️</span> Vote on Proposed Plant Match · Folio ${key}`;
    }

    const voteStatus = getDailyVoteStatus();
    const tallies = getFolioVoteTallies(key);
    const limitCheck = checkCanSubmitGuess();
    const hypotheses = getFolioGuesses(key);
    const isVerified = entry.status === 'IDENTIFIED';

    let voteBanner = '';
    if (isVerified) {
        voteBanner = `
            <div style="background:rgba(52,211,153,0.12); border:1px solid rgba(52,211,153,0.45); border-radius:8px; padding:0.75rem 1rem; margin-bottom:1.1rem; font-size:0.84rem; color:#a7f3d0;">
                <strong>✓ VERIFIED · Uncontested:</strong> This taxon is established in the master corpus and closed to unverified match voting.
            </div>
        `;
    } else if (!voteStatus.allowed && voteStatus.record) {
        voteBanner = `
            <div class="rate-limit-banner">
                <span style="font-size:1.3rem;">🔒</span>
                <div>
                    <strong>Daily Vote Limit Reached (1 Vote / Day)</strong><br>
                    You voted <strong>${voteStatus.record.direction === 'down' ? '▼ Downvote' : '▲ Upvote'}</strong> on Folio <strong>${voteStatus.record.folio}</strong> today. Next vote unlocks in <strong style="color:var(--gold-light);">${voteStatus.hours}h ${voteStatus.mins}m</strong>.
                </div>
            </div>
        `;
    } else {
        voteBanner = `
            <div style="background:rgba(52,211,153,0.1); border:1px solid rgba(52,211,153,0.3); border-radius:8px; padding:0.75rem 1rem; margin-bottom:1.1rem; font-size:0.8rem; color:#a7f3d0; display:flex; align-items:center; gap:0.6rem;">
                <span style="font-size:1.2rem;">🗳️</span>
                <div>
                    <strong>Daily Match Vote Open:</strong> Cast <strong>1 vote per day</strong> (▲ Upvote or ▼ Downvote) on our proposed botanical match below.
                </div>
            </div>
        `;
    }

    const matchVoteBox = isVerified ? '' : `
        <div style="background:rgba(212,175,55,0.08); border:1px solid rgba(212,175,55,0.35); border-radius:8px; padding:0.9rem; margin-bottom:1rem;">
            <div style="font-size:0.72rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--gold); font-weight:700; margin-bottom:0.35rem;">
                UNVERIFIED · Proposed Comparative Match
            </div>
            <div style="font-family:'Cinzel', serif; font-weight:700; color:#fff; font-size:1rem;">${entry.common_name || key}</div>
            <div style="font-size:0.82rem; color:var(--cyan-astro); font-style:italic; margin-bottom:0.5rem;">${entry.binomial || ''}</div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
                <button class="btn-agree" onclick="castBotanicalVote('${key}', 'up', event)" ${!voteStatus.allowed ? 'disabled style="opacity:0.45; cursor:not-allowed; background:rgba(52,211,153,0.12); border:1px solid rgba(52,211,153,0.35); color:#34d399; padding:0.45rem 0.85rem; border-radius:6px; font-weight:700;"' : 'style="background:rgba(52,211,153,0.18); border:1px solid rgba(52,211,153,0.55); color:#34d399; padding:0.45rem 0.85rem; border-radius:6px; cursor:pointer; font-weight:700;"'}>
                    ▲ Upvote Match (${tallies.up})
                </button>
                <button class="btn-disagree" onclick="castBotanicalVote('${key}', 'down', event)" ${!voteStatus.allowed ? 'disabled style="opacity:0.45; cursor:not-allowed; background:rgba(248,113,113,0.12); border:1px solid rgba(248,113,113,0.35); color:#fca5a5; padding:0.45rem 0.85rem; border-radius:6px; font-weight:700;"' : 'style="background:rgba(248,113,113,0.18); border:1px solid rgba(248,113,113,0.55); color:#fca5a5; padding:0.45rem 0.85rem; border-radius:6px; cursor:pointer; font-weight:700;"'}>
                    ▼ Downvote Match (${tallies.down})
                </button>
                <span style="font-size:0.75rem; color:var(--text-muted); margin-left:auto;">Net Score: ${tallies.net >= 0 ? '+' + tallies.net : tallies.net}</span>
            </div>
        </div>
    `;

    let rateLimitBanner = '';
    if (!limitCheck.allowed) {
        rateLimitBanner = `
            <div class="rate-limit-banner">
                <span style="font-size:1.2rem;">⏳</span>
                <div>
                    <strong>Alternative Species Submission Locked (1/day):</strong> Next alternative species proposal unlocks in <span style="color:var(--gold-light); font-weight:700;">${limitCheck.hours}h ${limitCheck.mins}m</span>.
                </div>
            </div>
        `;
    }

    let hypothesesListHtml = hypotheses.length === 0
        ? `<div style="font-size:0.8rem; color:var(--text-muted); padding:0.5rem 0;">No alternative species proposals recorded in this browser yet.</div>`
        : hypotheses.map((h, idx) => `
            <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:0.85rem; margin-bottom:0.65rem;">
                <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.25rem;">
                    <span style="font-size:0.8rem; color:var(--gold); font-weight:bold;">#${idx + 1}</span>
                    <span style="font-family:'Cinzel', serif; font-weight:700; color:#fff; font-size:0.95rem;">${h.genus} ${h.species}</span>
                    <span style="font-size:0.8rem; color:var(--cyan-astro); font-style:italic;">(${h.vernacular})</span>
                </div>
                <div style="font-size:0.75rem; color:#cbd5e1; margin-bottom:0.35rem; line-height:1.4;">
                    ${h.rationale || ''}
                </div>
                <div style="font-size:0.7rem; color:var(--text-muted); display:flex; gap:0.75rem; flex-wrap:wrap;">
                    <span><strong>Diagnostic:</strong> ${(h.traits || []).join(', ')}</span>
                    ${h.source ? `<a href="${h.source}" target="_blank" rel="noopener" style="color:var(--gold-light); text-decoration:underline;">Archival Citation ↗</a>` : ''}
                </div>
            </div>
        `).join('');

    const modalBody = document.getElementById('bestGuessModalBody');
    if (modalBody) {
        modalBody.innerHTML = `
            ${voteBanner}
            ${matchVoteBox}
            ${rateLimitBanner}

            <div class="mv-guess-modal-grid" style="display:grid; grid-template-columns: 240px 1fr; gap:1.5rem; margin-bottom:1.5rem;">
                <div style="background:#000; border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:0.5rem; display:flex; flex-direction:column; align-items:center;">
                    <div style="font-size:0.75rem; color:var(--gold); margin-bottom:0.4rem; font-family:'JetBrains Mono';">Folio ${key} Vellum Plate</div>
                    <img src="${facsImg}" alt="${key} plate" style="max-height:280px; max-width:100%; object-fit:contain; border-radius:4px;">
                    <button class="btn-action" onclick="closeModal('bestGuessModal'); openBotanicalDossier('${key}');" style="margin-top:0.6rem; font-size:0.72rem; padding:0.3rem 0.6rem; width:100%; justify-content:center;">
                        🔍 Full Codicological Scan
                    </button>
                </div>

                <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:1.25rem;">
                    <h4 style="font-family:'Cinzel', serif; color:var(--gold-light); margin-top:0; margin-bottom:0.75rem;">
                        Propose an Alternative Identification
                    </h4>

                    <form id="bestGuessForm" onsubmit="submitBestGuess('${key}', event)">
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.75rem; margin-bottom:0.75rem;">
                            <div>
                                <label style="display:block; font-size:0.75rem; color:var(--text-muted); margin-bottom:0.25rem;">1. Genus Candidate *</label>
                                <select id="guessGenus" required style="width:100%; background:rgba(0,0,0,0.5); border:1px solid rgba(255,255,255,0.2); border-radius:6px; padding:0.5rem; color:#fff; font-size:0.8rem;">
                                    <option value="">Select Curated Flora Genus...</option>
                                    ${CURATED_PALEOMEDICAL_GENERA.map(g => `<option value="${g.split(' ')[0]}">${g}</option>`).join('')}
                                </select>
                            </div>
                            <div>
                                <label style="display:block; font-size:0.75rem; color:var(--text-muted); margin-bottom:0.25rem;">2. Species Epithet *</label>
                                <input type="text" id="guessSpecies" placeholder="e.g. dioica, bistorta, officinalis" required style="width:100%; background:rgba(0,0,0,0.5); border:1px solid rgba(255,255,255,0.2); border-radius:6px; padding:0.5rem; color:#fff; font-size:0.8rem;">
                            </div>
                        </div>

                        <div style="margin-bottom:0.75rem;">
                            <label style="display:block; font-size:0.75rem; color:var(--text-muted); margin-bottom:0.25rem;">3. Vernacular Common Name *</label>
                            <input type="text" id="guessVernacular" placeholder="e.g. Snakeweed, White Bryony, Black Henbane" required style="width:100%; background:rgba(0,0,0,0.5); border:1px solid rgba(255,255,255,0.2); border-radius:6px; padding:0.5rem; color:#fff; font-size:0.8rem;">
                        </div>

                        <div style="margin-bottom:0.75rem;">
                            <label style="display:block; font-size:0.75rem; color:var(--text-muted); margin-bottom:0.35rem;">4. Diagnostic Botanical Traits Observed on Folio *</label>
                            <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(170px, 1fr)); gap:0.4rem; font-size:0.72rem; color:#e2e8f0;">
                                <label><input type="checkbox" name="guessTrait" value="Swollen Tuberous Root"> Swollen Tuber Root</label>
                                <label><input type="checkbox" name="guessTrait" value="Creeping Rhizome"> Creeping Rhizome</label>
                                <label><input type="checkbox" name="guessTrait" value="Twice-Twisted Serpentine Root"> Serpentine/Dragon Root</label>
                                <label><input type="checkbox" name="guessTrait" value="Fusiform Taproot"> Fusiform Taproot</label>
                                <label><input type="checkbox" name="guessTrait" value="Basal Rosette"> Basal Rosette</label>
                                <label><input type="checkbox" name="guessTrait" value="Palmate Lobed Leaves"> Palmate Lobed Leaves</label>
                                <label><input type="checkbox" name="guessTrait" value="Dentate Leaf Margin"> Dentate Leaf Margin</label>
                                <label><input type="checkbox" name="guessTrait" value="Campanulate Corolla"> Bell/Campanulate Corolla</label>
                                <label><input type="checkbox" name="guessTrait" value="Umbellate Inflorescence"> Umbellate Head</label>
                            </div>
                        </div>

                        <div style="margin-bottom:0.75rem;">
                            <label style="display:block; font-size:0.75rem; color:var(--text-muted); margin-bottom:0.25rem;">5. Herbarium / Archival Reference URL (POWO, GBIF, BnF, Wikipedia)</label>
                            <input type="url" id="guessSource" placeholder="https://powo.science.kew.org/taxon/..." style="width:100%; background:rgba(0,0,0,0.5); border:1px solid rgba(255,255,255,0.2); border-radius:6px; padding:0.5rem; color:#fff; font-size:0.8rem;">
                        </div>

                        <div style="margin-bottom:1rem;">
                            <label style="display:block; font-size:0.75rem; color:var(--text-muted); margin-bottom:0.25rem;">6. Codicological Rationale (Max 180 chars) *</label>
                            <input type="text" id="guessRationale" maxlength="180" placeholder="e.g. Bifurcated tuber and palmate leaves match Circa Instans drawings of Bryonia." required style="width:100%; background:rgba(0,0,0,0.5); border:1px solid rgba(255,255,255,0.2); border-radius:6px; padding:0.5rem; color:#fff; font-size:0.8rem;">
                        </div>

                        <button type="submit" class="btn-action btn-highlight" ${!limitCheck.allowed ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} style="width:100%; justify-content:center; padding:0.65rem; font-size:0.88rem; font-weight:700;">
                            <span>💡</span> Submit Alternative Taxon Proposal (1/day)
                        </button>
                    </form>
                </div>
            </div>

            <div style="border-top:1px solid rgba(255,255,255,0.08); padding-top:1.25rem;">
                <h4 style="font-family:'Cinzel', serif; color:var(--gold); margin-bottom:0.75rem;">
                    Recorded Alternative Proposals for Folio ${key} (${hypotheses.length})
                </h4>
                ${hypothesesListHtml}
            </div>
        `;
    }

    const modal = document.getElementById('bestGuessModal');
    if (modal) modal.classList.add('active');
}

function submitBestGuess(fKey, event) {
    if (event) event.preventDefault();
    const key = _normalizeFolioKey(fKey);

    const limitCheck = checkCanSubmitGuess();
    if (!limitCheck.allowed) {
        alert(`Daily limit reached: You can submit 1 alternative botanical proposal per day. Next submission opens in ${limitCheck.hours}h ${limitCheck.mins}m.`);
        return;
    }

    const genus = document.getElementById('guessGenus').value.trim();
    const species = document.getElementById('guessSpecies').value.trim();
    const vernacular = document.getElementById('guessVernacular').value.trim();
    const source = document.getElementById('guessSource').value.trim();
    const rationale = document.getElementById('guessRationale').value.trim();

    const traitBoxes = document.querySelectorAll('input[name="guessTrait"]:checked');
    const traits = Array.from(traitBoxes).map(b => b.value);
    if (traits.length === 0) {
        traits.push('Observed Folio Morphology');
    }

    const newGuess = {
        genus,
        species,
        vernacular,
        source: source || 'https://powo.science.kew.org',
        rationale,
        traits,
        votes: 1,
        timestamp: Date.now()
    };

    let customMap = {};
    try {
        customMap = JSON.parse(localStorage.getItem(CUSTOM_GUESSES_KEY) || '{}');
    } catch (e) {
        customMap = {};
    }
    if (!customMap[key]) {
        customMap[key] = [];
    }
    customMap[key].unshift(newGuess);
    localStorage.setItem(CUSTOM_GUESSES_KEY, JSON.stringify(customMap));
    localStorage.setItem(LAST_GUESS_KEY, Date.now().toString());

    closeModal('bestGuessModal');
    if (typeof renderBotanicalGallery === 'function') {
        renderBotanicalGallery();
    }
}

window.openBestGuessModal = openBestGuessModal;
window.submitBestGuess = submitBestGuess;
window.castBotanicalVote = castBotanicalVote;
window.upvoteBestGuess = upvoteBestGuess;
window.downvoteBestGuess = downvoteBestGuess;
window.getFolioVoteTallies = getFolioVoteTallies;
window.getDailyVoteStatus = getDailyVoteStatus;
window.checkCanSubmitGuess = checkCanSubmitGuess;
window.getFolioGuesses = getFolioGuesses;
window.getTopGuessForFolio = getTopGuessForFolio;
