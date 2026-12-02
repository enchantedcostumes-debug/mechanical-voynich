const ATLAS_DATA = window.ATLAS_DATA || [];
const BOTANICAL_DATA = window.BOTANICAL_DATA || {};
const FOLIO_IMAGES_DATA = window.FOLIO_IMAGES_DATA || {};
const REVERSE_INDEX = window.REVERSE_INDEX || {};
const ARTICLES_DATA = window.ARTICLES_DATA || {};
const LEXICON_DATA = window.LEXICON_DATA || [];
const TRANSCRIPTION_DATA = window.TRANSCRIPTION_DATA || {};


        let activeToken = ATLAS_DATA.find(e => e.token === 'otaiin') ? 'otaiin' : ATLAS_DATA[0].token;
        let currentFilter = 'all';
        let activeArticle = 'monograph';
        let currentLexFilter = 'all';
        let currentFinderTab = 'anchors';

        let currentAstroFolio = null;
        let currentHerbalFolio = null;
        let currentPharmaFolio = null;

        const zoomStates = {
            astro: { scale: 1, x: 0, y: 0, isDragging: false, startX: 0, startY: 0 },
            herbal: { scale: 1, x: 0, y: 0, isDragging: false, startX: 0, startY: 0 },
            pharma: { scale: 1, x: 0, y: 0, isDragging: false, startX: 0, startY: 0 }
        };

        // DOM Elements
        const tokenListEl = document.getElementById('tokenList');
        const searchInput = document.getElementById('searchInput');
        const anchorCountBadge = document.getElementById('anchorCountBadge');
        const activeTokenTitle = document.getElementById('activeTokenTitle');
        const activeTokenDesc = document.getElementById('activeTokenDesc');
        const activeTokenTotalBadge = document.getElementById('activeTokenTotalBadge');
        const triadStatusBadge = document.getElementById('triadStatusBadge');
        const floatingTooltip = document.getElementById('floatingTooltip');

        // Panes
        const astroSvg = document.getElementById('astroSvg');
        const herbalSvg = document.getElementById('herbalSvg');
        const pharmaSvg = document.getElementById('pharmaSvg');

        const astroImg = document.getElementById('astroImg');
        const herbalImg = document.getElementById('herbalImg');
        const pharmaImg = document.getElementById('pharmaImg');

        const astroHotspotsGroup = document.getElementById('astroHotspotsGroup');
        const herbalHotspotsGroup = document.getElementById('herbalHotspotsGroup');
        const pharmaHotspotsGroup = document.getElementById('pharmaHotspotsGroup');

        const astroTabsBar = document.getElementById('astroTabsBar');
        const herbalTabsBar = document.getElementById('herbalTabsBar');
        const pharmaTabsBar = document.getElementById('pharmaTabsBar');

        const astroFolioMeta = document.getElementById('astroFolioMeta');
        const herbalFolioMeta = document.getElementById('herbalFolioMeta');
        const pharmaFolioMeta = document.getElementById('pharmaFolioMeta');

        const astroYaleLink = document.getElementById('astroYaleLink');
        const herbalYaleLink = document.getElementById('herbalYaleLink');
        const pharmaYaleLink = document.getElementById('pharmaYaleLink');

        // Modals
        const reverseFinderModal = document.getElementById('reverseFinderModal');
        const findingAidsModal = document.getElementById('findingAidsModal');
        const timelineModal = document.getElementById('timelineModal');
        const articlesModal = document.getElementById('articlesModal');
        const lexiconModal = document.getElementById('lexiconModal');
        const wordCardModal = document.getElementById('wordCardModal');

        const reverseFolioSelect = document.getElementById('reverseFolioSelect');
        const reverseResultsGrid = document.getElementById('reverseResultsGrid');
        const articleReaderContent = document.getElementById('articleReaderContent');
        const lexiconGrid = document.getElementById('lexiconGrid');
        const lexiconSearchInput = document.getElementById('lexiconSearchInput');
        const lexiconCountBadge = document.getElementById('lexiconCountBadge');

        // Buttons & Listeners
        document.getElementById('btnFilterAll').addEventListener('click', () => setFilter('all'));
        document.getElementById('btnFilterTriads').addEventListener('click', () => setFilter('triads'));
        document.getElementById('btnFilterMultiStar').addEventListener('click', () => setFilter('multistar'));
        searchInput.addEventListener('input', renderSidebar);

        const herbalZonesGroup = document.getElementById('herbalZonesGroup');
        const botanicalDossierModal = document.getElementById('botanicalDossierModal');
        const botanicalGalleryModal = document.getElementById('botanicalGalleryModal');
        const pageMapModal = document.getElementById('pageMapModal');
        const botanicalSearchInput = document.getElementById('botanicalSearchInput');
        const pageMapFolioSelect = document.getElementById('pageMapFolioSelect');
        let currentBotanicalFilter = 'all';
        let currentPageMapFolio = '1r';

        document.getElementById('btnOpenPageMapExplorer').addEventListener('click', openPageMapExplorer);
        document.getElementById('btnOpenBotanicalCatalog').addEventListener('click', openBotanicalGallery);
        botanicalSearchInput.addEventListener('input', renderBotanicalGallery);
        pageMapFolioSelect.addEventListener('change', (e) => loadPageMap(e.target.value));
        document.getElementById('btnOpenReverseFinder').addEventListener('click', openReverseFinder);
        document.getElementById('btnOpenFindingAids').addEventListener('click', () => findingAidsModal.classList.add('active'));
        document.getElementById('btnOpenTimeline').addEventListener('click', () => timelineModal.classList.add('active'));
        document.getElementById('btnOpenArticles').addEventListener('click', () => {
            switchArticle(activeArticle);
            articlesModal.classList.add('active');
        });
        document.getElementById('btnOpenLexicon').addEventListener('click', () => {
            renderLexiconGrid();
            lexiconModal.classList.add('active');
        });
        lexiconSearchInput.addEventListener('input', renderLexiconGrid);

        function setFilter(filterType) {
            currentFilter = filterType;
            document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
            if (filterType === 'all') document.getElementById('btnFilterAll').classList.add('active');
            if (filterType === 'triads') document.getElementById('btnFilterTriads').classList.add('active');
            if (filterType === 'multistar') document.getElementById('btnFilterMultiStar').classList.add('active');
            renderSidebar();
        }

        function toggleHeaderMenu(e) {
            if (e) e.stopPropagation();
            const menu = document.getElementById('headerDropdownMenu');
            if (!menu) return;
            menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
        }

        function closeHeaderMenu() {
            const menu = document.getElementById('headerDropdownMenu');
            if (menu) menu.style.display = 'none';
        }

        document.addEventListener('click', (e) => {
            const menu = document.getElementById('headerDropdownMenu');
            if (!menu || menu.style.display !== 'block') return;
            if (!menu.contains(e.target)) menu.style.display = 'none';
        });

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
        }

        function switchArticle(key) {
            activeArticle = key;
            document.querySelectorAll('.article-tab-btn').forEach(btn => btn.classList.remove('active'));
            const idx = ['scribes', 'monograph', 'translation', 'recipes', 'botanical_index', 'exotic_drugs', 'venetian_trade', 'hypothesis', 'finding_aids', 'anomalies'].indexOf(key);
            if (idx >= 0) document.querySelectorAll('.article-tab-btn')[idx].classList.add('active');
            articleReaderContent.innerHTML = ARTICLES_DATA[key] || '<p>Article content loading...</p>';
        }

        // Setup Zoom & Pan Dragging
        ['astro', 'herbal', 'pharma'].forEach(pane => {
            const svg = document.getElementById(pane + 'Svg');
            const wrapper = document.getElementById(pane + 'SvgWrapper');

            wrapper.addEventListener('wheel', (e) => {
                e.preventDefault();
                const delta = e.deltaY < 0 ? 1.15 : 0.88;
                zoomPane(pane, delta);
            });

            svg.addEventListener('mousedown', (e) => {
                zoomStates[pane].isDragging = true;
                zoomStates[pane].startX = e.clientX - zoomStates[pane].x;
                zoomStates[pane].startY = e.clientY - zoomStates[pane].y;
            });

            window.addEventListener('mousemove', (e) => {
                if (!zoomStates[pane].isDragging) return;
                zoomStates[pane].x = e.clientX - zoomStates[pane].startX;
                zoomStates[pane].y = e.clientY - zoomStates[pane].startY;
                applyTransform(pane);
            });

            window.addEventListener('mouseup', () => {
                zoomStates[pane].isDragging = false;
            });
        });

        function zoomPane(pane, factor) {
            zoomStates[pane].scale = Math.max(0.6, Math.min(5.0, zoomStates[pane].scale * factor));
            applyTransform(pane);
        }

        function resetZoom(pane) {
            zoomStates[pane].scale = 1;
            zoomStates[pane].x = 0;
            zoomStates[pane].y = 0;
            applyTransform(pane);
        }

        function applyTransform(pane) {
            const svg = document.getElementById(pane + 'Svg');
            const state = zoomStates[pane];
            svg.style.transform = `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
        }

        function renderSidebar() {
            const query = searchInput.value.toLowerCase().trim();
            tokenListEl.innerHTML = '';

            let filtered = ATLAS_DATA.filter(entry => {
                if (query && !entry.token.toLowerCase().includes(query)) return false;
                if (currentFilter === 'triads' && !entry.is_triad) return false;
                if (currentFilter === 'multistar' && entry.star_count <= 1) return false;
                return true;
            });

            anchorCountBadge.innerText = filtered.length;

            filtered.forEach(entry => {
                const item = document.createElement('div');
                item.className = `token-item ${entry.token === activeToken ? 'active' : ''}`;
                item.onclick = () => selectToken(entry.token);

                item.innerHTML = `
                    <div class="token-name">${entry.token}</div>
                    <div class="token-pills">
                        <span class="mini-pill star">${entry.star_count}★</span>
                        <span class="mini-pill herbal">${entry.herbal.length}🌿</span>
                        <span class="mini-pill pharma">${entry.pharma.length}🏺</span>
                    </div>
                `;
                tokenListEl.appendChild(item);
            });
        }

        function selectToken(token) {
            activeToken = token;
            renderSidebar();
            const entry = ATLAS_DATA.find(e => e.token === activeToken);
            if (!entry) return;

            currentAstroFolio = entry.stars[0] ? entry.stars[0].folio : null;
            currentHerbalFolio = entry.herbal[0] ? entry.herbal[0].folio : null;
            currentPharmaFolio = entry.pharma[0] ? entry.pharma[0].folio : null;

            renderActiveHUD(entry);
            renderAstroPane(entry);
            renderHerbalPane(entry);
            renderPharmaPane(entry);
        }

        function renderActiveHUD(entry) {
            activeTokenTitle.innerHTML = `
                <span>Active Anchor:</span>
                <span style="color:var(--gold); font-family:'JetBrains Mono';">${entry.token}</span>
                <span class="badge" id="triadStatusBadge" style="${entry.is_triad ? 'background:rgba(52,211,153,0.2); color:#34d399;' : ''}">
                    ${entry.is_triad ? '✓ Full Triad' : 'Dyad Anchor'}
                </span>
            `;
            activeTokenTotalBadge.innerText = `${entry.total_freq} Corpus Occurrences`;

            const signs = [...new Set(entry.stars.map(s => s.sign.split(' (')[0]))].join(', ');
            activeTokenDesc.innerText = `Connecting ${entry.star_count} Celestial Star(s) in ${signs || 'Zodiac'} to ${entry.herbal.length} Herbal Species and ${entry.pharma.length} Apothecary Formulations.`;
        }

        function renderAstroPane(entry) {
            astroTabsBar.innerHTML = '';
            if (entry.stars.length === 0) {
                astroFolioMeta.innerText = 'No direct star label';
                astroImg.setAttribute('href', 'https://collections.library.yale.edu/iiif/2/1006201/full/1024,/0/default.jpg');
                astroHotspotsGroup.innerHTML = '';
                return;
            }

            entry.stars.forEach(st => {
                const tab = document.createElement('button');
                tab.className = `folio-tab ${st.folio === currentAstroFolio ? 'active' : ''}`;
                tab.innerText = `f${st.folio} · ${st.sign.split(' (')[0]}`;
                tab.onclick = () => {
                    currentAstroFolio = st.folio;
                    renderAstroPane(entry);
                };
                astroTabsBar.appendChild(tab);
            });

            const activeStar = entry.stars.find(s => s.folio === currentAstroFolio) || entry.stars[0];
            astroFolioMeta.innerText = `f${activeStar.folio} · ${activeStar.sign} · Month: ${activeStar.month || 'Unnotated'}`;
            astroImg.setAttribute('href', activeStar.img_url);
            astroYaleLink.href = `https://collections.library.yale.edu/catalog/2004031`;

            astroHotspotsGroup.innerHTML = '';
            entry.stars.filter(s => s.folio === activeStar.folio).forEach(s => {
                const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                g.setAttribute('class', 'svg-hotspot astro selected');

                g.innerHTML = `
                    <circle cx="${s.cx}" cy="${s.cy}" r="24" class="hotspot-halo"/>
                    <circle cx="${s.cx}" cy="${s.cy}" r="12" class="hotspot-core"/>
                    <text x="${s.cx + 18}" y="${s.cy + 5}" class="hotspot-text">${entry.token}</text>
                `;

                g.addEventListener('mouseenter', (e) => showTooltip(e, `✨ Star: <b>${entry.token}</b> in ${s.sign}<br>Folio f${s.folio} · Month: ${s.month || 'N/A'}<br>Click to sync concordance`));
                g.addEventListener('mouseleave', hideTooltip);
                g.addEventListener('click', () => selectToken(entry.token));

                astroHotspotsGroup.appendChild(g);
            });
        }

        function renderHerbalPane(entry) {
            herbalTabsBar.innerHTML = '';
            if (entry.herbal.length === 0) {
                herbalFolioMeta.innerText = '0 Botanical Occurrences';
                herbalImg.setAttribute('href', 'https://collections.library.yale.edu/iiif/2/1006080/full/1024,/0/default.jpg');
                herbalHotspotsGroup.innerHTML = '';
                return;
            }

            entry.herbal.forEach(hb => {
                const tab = document.createElement('button');
                tab.className = `folio-tab ${hb.folio === currentHerbalFolio ? 'active' : ''}`;
                tab.innerText = `f${hb.folio} (${hb.count}x)`;
                tab.onclick = () => {
                    currentHerbalFolio = hb.folio;
                    renderHerbalPane(entry);
                };
                herbalTabsBar.appendChild(tab);
            });

            const activeHerb = entry.herbal.find(h => h.folio === currentHerbalFolio) || entry.herbal[0];
            herbalFolioMeta.innerText = `f${activeHerb.folio} · ${activeHerb.count} Occurrence(s) in Plant Text`;
            herbalImg.setAttribute('href', activeHerb.img_url);
            herbalYaleLink.href = `https://collections.library.yale.edu/catalog/2004031`;

            herbalHotspotsGroup.innerHTML = '';

            // Render anatomical zones on Herbal SVG
            if (typeof herbalZonesGroup !== 'undefined' && herbalZonesGroup) {
                herbalZonesGroup.innerHTML = '';
                const fKey = 'f' + String(activeHerb.folio).toLowerCase().replace('f', '').trim();
                const bProfile = BOTANICAL_DATA[fKey] || null;
                const isIdent = bProfile && bProfile.status === 'IDENTIFIED';
                const commonName = bProfile ? bProfile.common_name.split('/')[0] : 'Simplex ' + fKey;

                const zones = [
                    { type: 'flower', name: `[🌸 FLOWER: ${commonName}]`, rect: { x: 120, y: 70, width: 760, height: 350 }, action: () => openBotanicalDossier(activeHerb.folio, 'flower') },
                    { type: 'foliage', name: `[🌿 FOLIAGE: ${bProfile ? bProfile.family : 'Medicinal Flora'}]`, rect: { x: 120, y: 440, width: 760, height: 420 }, action: () => openBotanicalDossier(activeHerb.folio, 'foliage') },
                    { type: 'root', name: `[🥕 ROOTSTOCK: Diagnostic Morphology]`, rect: { x: 120, y: 880, width: 760, height: 400 }, action: () => openBotanicalDossier(activeHerb.folio, 'root') }
                ];

                zones.forEach(z => {
                    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                    g.setAttribute('class', `svg-map-zone ${z.type}`);
                    g.innerHTML = `
                        <rect class="zone-rect" x="${z.rect.x}" y="${z.rect.y}" width="${z.rect.width}" height="${z.rect.height}" rx="8"/>
                        <text class="zone-badge" x="${z.rect.x + 18}" y="${z.rect.y + 30}">${z.name}</text>
                    `;
                    g.onclick = z.action;
                    herbalZonesGroup.appendChild(g);
                });
            }

            activeHerb.hotspots.forEach(hs => {
                const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                g.setAttribute('class', 'svg-hotspot herbal selected');

                g.innerHTML = `
                    <circle cx="${hs.x}" cy="${hs.y}" r="20" class="hotspot-halo"/>
                    <circle cx="${hs.x}" cy="${hs.y}" r="10" class="hotspot-core"/>
                    <text x="${hs.x + 16}" y="${hs.y + 5}" class="hotspot-text">${entry.token} (L.${hs.line})</text>
                `;

                g.addEventListener('mouseenter', (e) => showTooltip(e, `🌿 Herb: <b>${entry.token}</b> on f${activeHerb.folio}<br>Line ${hs.line} · Botanical Formulation`));
                g.addEventListener('mouseleave', hideTooltip);
                g.addEventListener('click', () => selectToken(entry.token));

                herbalHotspotsGroup.appendChild(g);
            });
        }

        function renderPharmaPane(entry) {
            pharmaTabsBar.innerHTML = '';
            if (entry.pharma.length === 0) {
                pharmaFolioMeta.innerText = '0 Apothecary Vessels';
                pharmaImg.setAttribute('href', 'https://collections.library.yale.edu/iiif/2/1006240/full/1024,/0/default.jpg');
                pharmaHotspotsGroup.innerHTML = '';
                return;
            }

            entry.pharma.forEach(ph => {
                const tab = document.createElement('button');
                tab.className = `folio-tab ${ph.folio === currentPharmaFolio ? 'active' : ''}`;
                tab.innerText = `f${ph.folio} (${ph.count}x)`;
                tab.onclick = () => {
                    currentPharmaFolio = ph.folio;
                    renderPharmaPane(entry);
                };
                pharmaTabsBar.appendChild(tab);
            });

            const activePharma = entry.pharma.find(p => p.folio === currentPharmaFolio) || entry.pharma[0];
            pharmaFolioMeta.innerText = `f${activePharma.folio} · ${activePharma.count} Albarello Vessel / Recipe`;
            pharmaImg.setAttribute('href', activePharma.img_url);
            pharmaYaleLink.href = `https://collections.library.yale.edu/catalog/2004031`;

            pharmaHotspotsGroup.innerHTML = '';
            activePharma.hotspots.forEach(hs => {
                const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                g.setAttribute('class', 'svg-hotspot pharma selected');

                g.innerHTML = `
                    <circle cx="${hs.x}" cy="${hs.y}" r="24" class="hotspot-halo"/>
                    <circle cx="${hs.x}" cy="${hs.y}" r="12" class="hotspot-core"/>
                    <text x="${hs.x + 18}" y="${hs.y + 5}" class="hotspot-text">${entry.token} (Jar)</text>
                `;

                g.addEventListener('mouseenter', (e) => showTooltip(e, `🏺 Albarello Jar: <b>${entry.token}</b> on f${activePharma.folio}<br>Compounding formulation label`));
                g.addEventListener('mouseleave', hideTooltip);
                g.addEventListener('click', () => selectToken(entry.token));

                pharmaHotspotsGroup.appendChild(g);
            });
        }

        function showTooltip(e, html) {
            floatingTooltip.innerHTML = html;
            floatingTooltip.style.display = 'block';
            floatingTooltip.style.left = (e.clientX + 14) + 'px';
            floatingTooltip.style.top = (e.clientY + 14) + 'px';
        }
        function hideTooltip() {
            floatingTooltip.style.display = 'none';
        }

        // Folio Quick-Finder & Transcribed Text Logic
        function openReverseFinder() {
            reverseFolioSelect.innerHTML = '';
            const folios = Object.keys(REVERSE_INDEX).sort((a,b) => {
                const an = parseInt(a.replace(/[^0-9]/g, '')) || 0;
                const bn = parseInt(b.replace(/[^0-9]/g, '')) || 0;
                return an - bn;
            });

            folios.forEach(f => {
                const opt = document.createElement('option');
                opt.value = f;
                const tokenCount = (REVERSE_INDEX[f] || []).length;
                const lineCount = (TRANSCRIPTION_DATA[f] || []).length;
                opt.innerText = `Folio f${f} (${tokenCount} anchors · ${lineCount} text lines)`;
                reverseFolioSelect.appendChild(opt);
            });

            renderReverseResults();
            reverseFinderModal.classList.add('active');
        }

        function setFinderTab(tab) {
            currentFinderTab = tab;
            if (tab === 'anchors') {
                document.getElementById('tabFinderAnchors').classList.add('active');
                document.getElementById('tabFinderText').classList.remove('active');
                document.getElementById('finderAnchorsContainer').style.display = 'block';
                document.getElementById('finderTextContainer').style.display = 'none';
            } else {
                document.getElementById('tabFinderAnchors').classList.remove('active');
                document.getElementById('tabFinderText').classList.add('active');
                document.getElementById('finderAnchorsContainer').style.display = 'none';
                document.getElementById('finderTextContainer').style.display = 'block';
            }
            renderReverseResults();
        }

        function renderReverseResults() {
            const f = reverseFolioSelect.value;
            const tokens = REVERSE_INDEX[f] || [];
            reverseResultsGrid.innerHTML = '';

            tokens.forEach(item => {
                const card = document.createElement('div');
                card.className = 'reverse-item-card';
                card.onclick = () => {
                    closeModal('reverseFinderModal');
                    selectToken(item.token);
                };

                card.innerHTML = `
                    <div class="reverse-token">${item.token}</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">
                        Type: <b style="color:#fff;">${item.type}</b> ${item.sign ? '· ' + item.sign : ''}
                    </div>
                    <div style="font-size:0.72rem; color:var(--gold); margin-top:0.25rem;">Click to teleport Triad ➔</div>
                `;
                reverseResultsGrid.appendChild(card);
            });

            // Render Full Folio Transcription Lines
            const transcriptionContainer = document.getElementById('folioTranscriptionList');
            transcriptionContainer.innerHTML = '';
            const lines = TRANSCRIPTION_DATA[f] || [];

            if (lines.length === 0) {
                transcriptionContainer.innerHTML = '<p style="color:var(--text-muted); padding:1rem;">No textual lines transcribed for this folio (illustrated foldout or blank leaf).</p>';
            } else {
                lines.forEach(lObj => {
                    const lineRow = document.createElement('div');
                    lineRow.className = 'transcription-line';

                    let wordsHtml = '';
                    lObj.words.forEach(w => {
                        wordsHtml += `<span class="folio-word-chip" onclick="openWordDetail('${w}')">${w}</span>`;
                    });

                    lineRow.innerHTML = `
                        <span class="line-no">L.${lObj.line}</span>
                        <div class="line-words">${wordsHtml}</div>
                    `;
                    transcriptionContainer.appendChild(lineRow);
                });
            }
        }

        // Master Lexicon Explorer Logic
        function setLexiconFilter(filterType) {
            currentLexFilter = filterType;
            document.querySelectorAll('#lexiconModal .btn-filter').forEach(b => b.classList.remove('active'));
            if (filterType === 'all') document.getElementById('lexFilterAll').classList.add('active');
            if (filterType === 'triads') document.getElementById('lexFilterTriads').classList.add('active');
            if (filterType === 'anchors') document.getElementById('lexFilterAnchors').classList.add('active');
            if (filterType === 'common') document.getElementById('lexFilterCommon').classList.add('active');
            renderLexiconGrid();
        }

        function renderLexiconGrid() {
            const query = (lexiconSearchInput.value || '').toLowerCase().trim();
            lexiconGrid.innerHTML = '';

            let filtered = LEXICON_DATA.filter(item => {
                if (query && !item.w.toLowerCase().includes(query)) return false;
                if (currentLexFilter === 'triads' && !item.t) return false;
                if (currentLexFilter === 'anchors' && !item.a) return false;
                if (currentLexFilter === 'common' && item.f <= 20) return false;
                return true;
            });

            lexiconCountBadge.innerText = `${filtered.length.toLocaleString()} Words`;

            // Display top 150 matching cards for instant snappy rendering
            filtered.slice(0, 150).forEach(item => {
                const card = document.createElement('div');
                card.className = 'lexicon-card';
                card.onclick = () => openWordDetail(item.w);

                const secBadges = item.s.map(s => {
                    let cls = '';
                    if (item.t) cls = 'triad';
                    return `<span class="sec-tag ${cls}">${s.replace('_', ' ')}</span>`;
                }).join('');

                card.innerHTML = `
                    <div class="lexicon-card-header">
                        <span class="lexicon-word">${item.w}</span>
                        <span class="lexicon-freq-badge">${item.f}x</span>
                    </div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">
                        Appears on <b>${item.n}</b> folio(s)
                    </div>
                    <div class="lexicon-sec-tags">
                        ${item.a ? '<span class="sec-tag anchor">★ Zodiac Anchor</span>' : ''}
                        ${secBadges}
                    </div>
                `;
                lexiconGrid.appendChild(card);
            });
        }

        // Single Word Concordance Modal
        function openWordDetail(word) {
            const item = LEXICON_DATA.find(x => x.w === word);
            if (!item) return;

            document.getElementById('wordCardTitle').innerHTML = `
                <span>Lexical Entry:</span>
                <span style="color:var(--gold); font-family:'JetBrains Mono';">${item.w}</span>
            `;

            const foliosListHtml = item.d.map(([fol, cnt]) => `
                <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); padding:0.45rem 0.75rem; border-radius:6px; border:1px solid rgba(255,255,255,0.06);">
                    <span style="font-family:'JetBrains Mono'; color:#fff;">Folio f${fol}</span>
                    <span style="font-size:0.75rem; color:var(--cyan-astro);">${cnt} time(s)</span>
                    <button class="ctrl-btn" style="width:auto; height:auto; padding:0.2rem 0.6rem; font-size:0.7rem;" onclick="jumpToFolio('${fol}', '${item.w}')">Jump To Folio</button>
                </div>
            `).join('');

            document.getElementById('wordCardBody').innerHTML = `
                <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:0.75rem; margin-bottom:1.25rem;">
                    <div style="background:rgba(255,255,255,0.04); padding:0.75rem; border-radius:8px;">
                        <div style="font-size:0.72rem; color:var(--text-muted); text-transform:uppercase;">Corpus Frequency</div>
                        <div style="font-family:'JetBrains Mono'; font-size:1.4rem; color:var(--gold-light); font-weight:700;">${item.f}x</div>
                    </div>
                    <div style="background:rgba(255,255,255,0.04); padding:0.75rem; border-radius:8px;">
                        <div style="font-size:0.72rem; color:var(--text-muted); text-transform:uppercase;">Distinct Folios</div>
                        <div style="font-family:'JetBrains Mono'; font-size:1.4rem; color:var(--cyan-astro); font-weight:700;">${item.n}</div>
                    </div>
                    <div style="background:rgba(255,255,255,0.04); padding:0.75rem; border-radius:8px;">
                        <div style="font-size:0.72rem; color:var(--text-muted); text-transform:uppercase;">Concordance Class</div>
                        <div style="font-family:'JetBrains Mono'; font-size:0.9rem; color:#fff; font-weight:600; margin-top:0.35rem;">
                            ${item.t ? '🌿 Melothesia Triad' : (item.a ? '✨ Star Anchor' : 'Standard Vocabulary')}
                        </div>
                    </div>
                </div>

                <div style="margin-bottom:1rem;">
                    <div style="font-size:0.8rem; font-weight:600; color:#fff; margin-bottom:0.4rem;">Sections Present:</div>
                    <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                        ${item.s.map(s => `<span class="sec-tag">${s.replace('_', ' ')}</span>`).join('')}
                    </div>
                </div>

                <div>
                    <div style="font-size:0.8rem; font-weight:600; color:#fff; margin-bottom:0.6rem;">Full Folio Distribution (${item.d.length} folios):</div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); gap:0.5rem; max-height:35vh; overflow-y:auto; padding-right:0.4rem;">
                        ${foliosListHtml}
                    </div>
                </div>
            `;

            wordCardModal.classList.add('active');
        }

        function jumpToFolio(folio, word) {
            closeModal('wordCardModal');
            closeModal('lexiconModal');
            // Check if word is an anchor in ATLAS_DATA
            const anchor = ATLAS_DATA.find(a => a.token === word);
            if (anchor) {
                selectToken(word);
            } else {
                // Open reverse finder directly on that folio with transcribed text active
                reverseFolioSelect.value = folio;
                setFinderTab('text');
                reverseFinderModal.classList.add('active');
            }
        }

        // --- INTERACTIVE PAGE MAP EXPLORER & BOTANICAL DOSSIER FUNCTIONS ---
        function populatePageMapDropdown() {
            if (!pageMapFolioSelect) return;
            pageMapFolioSelect.innerHTML = '';
            const rawKeys = Object.keys(FOLIO_IMAGES_DATA).filter(k => !k.startsWith('f') || !FOLIO_IMAGES_DATA[k.replace('f', '')]);
            const folios = [...new Set(rawKeys)].sort((a, b) => {
                const numA = parseInt(a.replace(/[^0-9]/g, '')) || 0;
                const numB = parseInt(b.replace(/[^0-9]/g, '')) || 0;
                if (numA !== numB) return numA - numB;
                return a.localeCompare(b);
            });

            folios.forEach(f => {
                const opt = document.createElement('option');
                opt.value = f;
                const cleanFolio = f.toLowerCase().replace('f', '').trim();
                const fKey = 'f' + cleanFolio;
                const b = BOTANICAL_DATA[cleanFolio] || BOTANICAL_DATA[fKey];
                opt.innerText = b ? `${fKey} · ${b.common_name.split('/')[0]}` : fKey;
                pageMapFolioSelect.appendChild(opt);
            });
        }

        function openPageMapExplorer() {
            if (!pageMapModal) return;
            pageMapModal.classList.add('active');
            if (pageMapFolioSelect && !pageMapFolioSelect.children.length) {
                populatePageMapDropdown();
            }
            loadPageMap(currentPageMapFolio || '1r');
        }

        function loadPageMap(rawFolio) {
            if (!rawFolio) rawFolio = '1r';
            currentPageMapFolio = rawFolio;
            const cleanFolio = rawFolio.toLowerCase().replace('f', '').trim();
            const fKey = 'f' + cleanFolio;

            if (pageMapFolioSelect) {
                if (!pageMapFolioSelect.children.length) populatePageMapDropdown();
                pageMapFolioSelect.value = rawFolio;
                if (!pageMapFolioSelect.value) pageMapFolioSelect.value = cleanFolio;
                if (!pageMapFolioSelect.value) pageMapFolioSelect.value = fKey;
            }

            const imgUrl = FOLIO_IMAGES_DATA[rawFolio] || FOLIO_IMAGES_DATA[cleanFolio] || FOLIO_IMAGES_DATA[fKey] || 'https://collections.library.yale.edu/iiif/2/1006076/full/1024,/0/default.jpg';
            const pageMapImg = document.getElementById('pageMapImg');
            if (pageMapImg) {
                pageMapImg.setAttribute('href', imgUrl);
                pageMapImg.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', imgUrl);
            }

            const pageMapYaleLink = document.getElementById('pageMapYaleLink');
            if (pageMapYaleLink) {
                pageMapYaleLink.href = 'https://collections.library.yale.edu/catalog/2004031';
            }

            const num = parseInt(cleanFolio.replace(/[^0-9]/g, '')) || 0;
            let sectionName = 'Quire 1–8 · Herbal Simples Section';
            let scribeName = 'Scribe 1 (Herbalist · Hand A)';
            let scribeBadgeStyle = 'background:rgba(52,211,153,0.18); color:#34d399; border-color:#34d399;';

            if (num >= 67 && num <= 74) {
                sectionName = 'Quire 9–10 · Astronomical & Zodiac Wheels';
                scribeName = 'Collaborative (Scribes 1 & 2 · Zodiac Bridge)';
                scribeBadgeStyle = 'background:rgba(56,189,248,0.18); color:#38bdf8; border-color:#38bdf8;';
            } else if (num >= 75 && num <= 84) {
                sectionName = 'Quire 13 · Balneological Nymphs & Water Conduits';
                scribeName = 'Scribe 2 (Apothecary/Physician · Hand B · Balneology)';
                scribeBadgeStyle = 'background:rgba(192,132,252,0.18); color:#c084fc; border-color:#c084fc;';
            } else if (num >= 85 && num <= 86) {
                sectionName = 'Quire 14 · Rosettes Master Map';
                scribeName = 'Collaborative (Scribes 1 & 2 · Rosettes Master Map)';
                scribeBadgeStyle = 'background:rgba(212,175,55,0.18); color:#d4af37; border-color:#d4af37;';
            } else if (num >= 87 && num <= 102) {
                sectionName = 'Quire 15–16 · Pharmaceutical Albarelli & Recipe Stars';
                scribeName = 'Scribe 2 (Apothecary · Hand B · Albarelli Jars)';
                scribeBadgeStyle = 'background:rgba(251,191,36,0.18); color:#fbbf24; border-color:#fbbf24;';
            } else if (num >= 103) {
                sectionName = 'Quire 17–20 · Continuous Posology Recipe Formularies';
                scribeName = 'Scribe 2 (Physician · Hand B · Continuous Posology)';
                scribeBadgeStyle = 'background:rgba(251,191,36,0.18); color:#fbbf24; border-color:#fbbf24;';
            }

            const pageMapFolioBadge = document.getElementById('pageMapFolioBadge');
            if (pageMapFolioBadge) {
                pageMapFolioBadge.innerHTML = `Folio ${fKey} · ${sectionName} <span class="badge" style="margin-left:0.5rem; ${scribeBadgeStyle}">✍️ ${scribeName}</span>`;
            }

            const zonesGroup = document.getElementById('pageMapZonesGroup');
            const hotspotsGroup = document.getElementById('pageMapHotspotsGroup');
            if (zonesGroup) zonesGroup.innerHTML = '';
            if (hotspotsGroup) hotspotsGroup.innerHTML = '';

            const inventoryList = document.getElementById('inventoryList');
            const inventoryCountText = document.getElementById('inventoryCountText');
            const inventoryStatusPill = document.getElementById('inventoryStatusPill');

            const bProfile = BOTANICAL_DATA[fKey] || BOTANICAL_DATA[cleanFolio] || null;
            const textLines = TRANSCRIPTION_DATA[cleanFolio] || TRANSCRIPTION_DATA[fKey] || [];
            const anchorsOnPage = REVERSE_INDEX[cleanFolio] || REVERSE_INDEX[fKey] || [];

            if (bProfile) {
                if (inventoryStatusPill) {
                    inventoryStatusPill.className = 'dossier-pill identified';
                    inventoryStatusPill.innerText = 'Verified Botanical Simples';
                }
                if (inventoryCountText) {
                    inventoryCountText.innerText = `6 Anatomical Features Catalogued · ${textLines.length} Text Lines`;
                }

                if (zonesGroup) {
                    const zones = [
                        { type: 'flower', name: `[🌸 FLOWER: ${bProfile.common_name.split('/')[0]}]`, rect: { x: 100, y: 60, width: 800, height: 360 } },
                        { type: 'foliage', name: `[🌿 FOLIAGE: ${bProfile.family}]`, rect: { x: 100, y: 440, width: 800, height: 420 } },
                        { type: 'root', name: `[🥕 ROOT: Diagnostic Morphology]`, rect: { x: 100, y: 880, width: 800, height: 420 } }
                    ];
                    zones.forEach(z => {
                        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                        g.setAttribute('class', `svg-map-zone ${z.type}`);
                        g.innerHTML = `
                            <rect class="zone-rect" x="${z.rect.x}" y="${z.rect.y}" width="${z.rect.width}" height="${z.rect.height}" rx="10"/>
                            <text class="zone-badge" x="${z.rect.x + 20}" y="${z.rect.y + 35}">${z.name}</text>
                        `;
                        g.onclick = () => openBotanicalDossier(fKey, z.type);
                        zonesGroup.appendChild(g);
                    });
                }

                if (inventoryList) {
                    inventoryList.innerHTML = `
                        <div class="inventory-item-card" onclick="openBotanicalDossier('${fKey}')" style="border-left:4px solid var(--gold);">
                            <div class="item-title">
                                <span style="color:var(--gold-light);">🌿 Identification: ${bProfile.common_name}</span>
                                <span class="dossier-pill identified" style="font-size:0.7rem;">Verified</span>
                            </div>
                            <div class="item-subtitle"><i>${bProfile.binomial}</i> (${bProfile.family})</div>
                            <div style="margin-top:0.4rem; font-size:0.75rem; color:var(--cyan-astro);">Click to inspect real photographs & anatomical comparison →</div>
                        </div>

                        <div class="inventory-item-card" onclick="openBotanicalDossier('${fKey}', 'root')" style="border-left:4px solid #f97316;">
                            <div class="item-title">
                                <span style="color:#fdba74;">🥕 Diagnostic Taproot Architecture</span>
                                <span style="font-size:0.7rem; color:var(--gold);">Field Morphology</span>
                            </div>
                            <div class="item-subtitle">${bProfile.root_diagnosis}</div>
                        </div>

                        <div class="inventory-item-card" onclick="openBotanicalDossier('${fKey}', 'foliage')" style="border-left:4px solid #34d399;">
                            <div class="item-title"><span style="color:#86efac;">🍃 Foliage & Leaf Margin Analysis</span></div>
                            <div class="item-subtitle">${bProfile.foliage_diagnosis}</div>
                        </div>

                        <div class="inventory-item-card" onclick="openBotanicalDossier('${fKey}', 'flower')" style="border-left:4px solid #f472b6;">
                            <div class="item-title"><span style="color:#fbcfe8;">🌸 Inflorescence & Floral Diagnosis</span></div>
                            <div class="item-subtitle">${bProfile.floral_diagnosis}</div>
                        </div>

                        <div class="inventory-item-card" style="border-left:4px solid var(--cyan-astro);">
                            <div class="item-title"><span style="color:var(--cyan-astro);">📜 Galenic Compounding & Posology</span></div>
                            <div class="item-subtitle">${bProfile.compounding_posology}</div>
                            <div style="font-size:0.72rem; color:var(--text-muted); margin-top:0.3rem;">Cross-references: ${bProfile.pharma_link || 'N/A'} · ${bProfile.recipe_link || 'N/A'}</div>
                        </div>

                        <div class="inventory-item-card" style="border-left:4px solid #a855f7;">
                            <div class="item-title"><span style="color:#d8b4fe;">📖 Verified English Exegesis</span></div>
                            <div class="item-subtitle">${bProfile.english_translation}</div>
                        </div>
                    `;
                }
            } else {
                if (inventoryStatusPill) {
                    inventoryStatusPill.className = 'dossier-pill pending';
                    inventoryStatusPill.innerText = 'Catalogued Manuscript Folio';
                }
                if (inventoryCountText) {
                    inventoryCountText.innerText = `${anchorsOnPage.length} Concordance Anchors · ${textLines.length} Text Lines`;
                }
                if (inventoryList) {
                    let anchorsHtml = anchorsOnPage.map(a => `
                        <span class="folio-word-chip" onclick="closeModal('pageMapModal'); selectToken('${a.token}');" style="font-size:0.82rem; padding:0.25rem 0.55rem; background:rgba(212,175,55,0.15); border:1px solid var(--gold); color:var(--gold-light);">
                            ${a.token} (${a.count}x)
                        </span>
                    `).join('');

                    inventoryList.innerHTML = `
                        <div class="inventory-item-card">
                            <div class="item-title"><span style="color:var(--gold);">Concordance Star Anchors on Page (${anchorsOnPage.length})</span></div>
                            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-top:0.5rem;">
                                ${anchorsHtml || '<span style="color:var(--text-muted); font-size:0.8rem;">No cross-sectional anchor repetitions found on this folio.</span>'}
                            </div>
                        </div>
                        <div class="inventory-item-card">
                            <div class="item-title"><span>Transcribed Lines (${textLines.length})</span></div>
                            <div style="font-family:'JetBrains Mono'; font-size:0.75rem; color:#cbd5e1; max-height:260px; overflow-y:auto; line-height:1.6; margin-top:0.4rem;">
                                ${textLines.map(l => `<div><span style="color:var(--text-muted); margin-right:0.5rem;">L.${l.line}</span>${l.text}</div>`).join('')}
                            </div>
                        </div>
                    `;
                }
            }
        }

        function openActivePlantDossier() {
            if (currentHerbalFolio) {
                openBotanicalDossier(currentHerbalFolio);
            } else {
                openBotanicalDossier('1r');
            }
        }

        function openBotanicalGallery() {
            if (botanicalGalleryModal) {
                botanicalGalleryModal.classList.add('active');
                renderBotanicalGallery();
            }
        }

        function setBotanicalFilter(filterType) {
            currentBotanicalFilter = filterType;
            document.querySelectorAll('#botanicalGalleryModal .btn-filter').forEach(b => b.classList.remove('active'));
            if (filterType === 'all' && document.getElementById('btnBotFilterAll')) document.getElementById('btnBotFilterAll').classList.add('active');
            if (filterType === 'identified' && document.getElementById('btnBotFilterIdentified')) document.getElementById('btnBotFilterIdentified').classList.add('active');
            if (filterType === 'imported' && document.getElementById('btnBotFilterImported')) document.getElementById('btnBotFilterImported').classList.add('active');
            if (filterType === 'pending' && document.getElementById('btnBotFilterPending')) document.getElementById('btnBotFilterPending').classList.add('active');
            renderBotanicalGallery();
        }

        const MATCH_VOTES_KEY = 'mv_botanical_match_votes_v1';
        const DAILY_VOTE_LOCK_KEY = 'mv_botanical_daily_vote_v1';
        const GUESSES_STORAGE_KEY = 'voynich_paleobotany_custom_guesses_v3';
        const LAST_GUESS_KEY = 'voynich_paleobotany_last_guess_timestamp';

        function getTodayDateKey() {
            const d = new Date();
            return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        }

        function getDailyVoteStatus() {
            let rec = null;
            try { rec = JSON.parse(localStorage.getItem(DAILY_VOTE_LOCK_KEY) || 'null'); } catch(e) { rec = null; }
            const today = getTodayDateKey();
            const now = Date.now();
            const oneDayMs = 24 * 60 * 60 * 1000;
            if (rec && rec.timestamp && (rec.date === today || (now - rec.timestamp) < oneDayMs)) {
                const rem = Math.max(60000, oneDayMs - Math.max(0, now - rec.timestamp));
                return { allowed: false, usedToday: true, record: rec, hours: Math.floor(rem / 3600000), mins: Math.floor((rem % 3600000) / 60000) };
            }
            return { allowed: true, usedToday: false, record: null, hours: 0, mins: 0 };
        }

        function getFolioVoteTallies(fKey) {
            let votesMap = {};
            try { votesMap = JSON.parse(localStorage.getItem(MATCH_VOTES_KEY) || '{}'); } catch(e) { votesMap = {}; }
            const rec = votesMap[fKey] || { up: 0, down: 0 };
            const up = Math.max(0, parseInt(rec.up || 0, 10) || 0);
            const down = Math.max(0, parseInt(rec.down || 0, 10) || 0);
            const daily = getDailyVoteStatus();
            const userVoteToday = (daily.usedToday && daily.record && daily.record.folio === fKey) ? daily.record.direction : null;
            return { up, down, net: up - down, userVoteToday };
        }

        function castBotanicalVote(folio, direction, event) {
            if (event) event.stopPropagation();
            const cleanFolio = String(folio).toLowerCase().replace(/^f/, '').trim();
            const fKey = 'f' + cleanFolio;
            const entry = BOTANICAL_DATA[fKey] || BOTANICAL_DATA[cleanFolio] || null;
            if (entry && entry.status === 'IDENTIFIED') return false;

            const daily = getDailyVoteStatus();
            if (!daily.allowed && daily.record) {
                const msg = `Daily vote limit reached (1 vote/day). You voted ${daily.record.direction === 'down' ? 'DOWN' : 'UP'} on Folio ${daily.record.folio} today. Next vote unlocks in ${daily.hours}h ${daily.mins}m.`;
                const banner = document.getElementById('dailyVoteStatusBanner');
                if (banner) {
                    banner.setAttribute('data-notice', msg);
                    renderBotanicalGallery();
                } else {
                    alert(msg);
                }
                return false;
            }

            const dir = direction === 'down' ? 'down' : 'up';
            let votesMap = {};
            try { votesMap = JSON.parse(localStorage.getItem(MATCH_VOTES_KEY) || '{}'); } catch(e) { votesMap = {}; }
            if (!votesMap[fKey]) votesMap[fKey] = { up: 0, down: 0 };
            votesMap[fKey][dir] = (parseInt(votesMap[fKey][dir] || 0, 10) || 0) + 1;
            try {
                localStorage.setItem(MATCH_VOTES_KEY, JSON.stringify(votesMap));
                localStorage.setItem(DAILY_VOTE_LOCK_KEY, JSON.stringify({
                    date: getTodayDateKey(),
                    timestamp: Date.now(),
                    folio: fKey,
                    direction: dir
                }));
            } catch(e) {}
            const banner = document.getElementById('dailyVoteStatusBanner');
            if (banner) banner.removeAttribute('data-notice');
            renderBotanicalGallery();
            if (bestGuessModal && bestGuessModal.classList.contains('active')) openBestGuessModal(fKey);
            return true;
        }

        function getStoredGuesses() {
            try {
                const raw = localStorage.getItem(GUESSES_STORAGE_KEY);
                if (raw) return JSON.parse(raw);
            } catch(e) {}
            return {};
        }

        function saveStoredGuesses(guesses) {
            try {
                localStorage.setItem(GUESSES_STORAGE_KEY, JSON.stringify(guesses));
            } catch(e) {}
        }

        function checkCanSubmitGuess() {
            try {
                const last = localStorage.getItem(LAST_GUESS_KEY);
                if (last) {
                    const lastTime = parseInt(last, 10);
                    const now = Date.now();
                    const elapsedHours = (now - lastTime) / (1000 * 60 * 60);
                    if (elapsedHours < 24) {
                        const remainingHours = Math.ceil(24 - elapsedHours);
                        return { canSubmit: false, remainingHours };
                    }
                }
            } catch(e) {}
            return { canSubmit: true, remainingHours: 0 };
        }

        function renderBotanicalGallery() {
            const grid = document.getElementById('botanicalGalleryGrid');
            if (!grid) return;
            const query = (botanicalSearchInput ? botanicalSearchInput.value : '').toLowerCase().trim();
            const dailyVote = getDailyVoteStatus();
            const banner = document.getElementById('dailyVoteStatusBanner');
            if (banner) {
                const notice = banner.getAttribute('data-notice') || '';
                if (notice) {
                    banner.innerHTML = `<div style="background:rgba(245,158,11,0.14); border:1px solid rgba(245,158,11,0.45); border-radius:8px; padding:0.6rem 0.9rem; color:#fde68a; font-size:0.82rem; font-weight:600;">🔒 ${notice}</div>`;
                } else if (dailyVote.usedToday && dailyVote.record) {
                    banner.innerHTML = `<div style="background:rgba(56,189,248,0.1); border:1px solid rgba(56,189,248,0.35); border-radius:8px; padding:0.6rem 0.9rem; color:#e0f2fe; font-size:0.82rem;">🗳️ <strong>Daily Vote Recorded:</strong> Folio <strong>${dailyVote.record.folio}</strong> (1/day limit — next vote in <strong>${dailyVote.hours}h ${dailyVote.mins}m</strong>).</div>`;
                } else {
                    banner.innerHTML = `<div style="background:rgba(52,211,153,0.1); border:1px solid rgba(52,211,153,0.35); border-radius:8px; padding:0.6rem 0.9rem; color:#d1fae5; font-size:0.82rem;">🗳️ <strong>Daily Match Vote Open:</strong> Verified plants are labeled <strong>VERIFIED · Uncontested</strong>. Unverified matches accept <strong>1 Upvote or Downvote per day</strong>.</div>`;
                }
            }

            let entries = Object.values(BOTANICAL_DATA);
            if (currentBotanicalFilter === 'identified') {
                entries = entries.filter(e => e.status === 'IDENTIFIED');
            } else if (currentBotanicalFilter === 'imported') {
                entries = entries.filter(e => (e.compounding_posology || '').toLowerCase().includes('spice') || (e.common_name || '').toLowerCase().includes('rhubarb') || (e.common_name || '').toLowerCase().includes('ginger') || (e.common_name || '').toLowerCase().includes('spikenard'));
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

            entries.forEach(entry => {
                const cleanFolio = entry.folio.toLowerCase().replace(/^f/, '').trim();
                const fKey = 'f' + cleanFolio;
                const facsImg = FOLIO_IMAGES_DATA[fKey] || FOLIO_IMAGES_DATA[cleanFolio] || 'https://collections.library.yale.edu/iiif/2/1006076/full/1024,/0/default.jpg';
                const isIdent = entry.status === 'IDENTIFIED';
                const tallies = getFolioVoteTallies(fKey);
                const isLocked = !dailyVote.allowed;
                const votedUpHere = tallies.userVoteToday === 'up';
                const votedDownHere = tallies.userVoteToday === 'down';

                const card = document.createElement('div');
                card.className = 'botanical-card';
                card.innerHTML = `
                    <div class="botanical-card-header">
                        <span>Folio ${fKey}</span>
                        <span class="dossier-pill ${isIdent ? 'identified' : 'pending'}" style="font-size:0.68rem; padding:0.15rem 0.45rem; font-weight:700;">
                            ${isIdent ? '✓ VERIFIED · Uncontested' : 'UNVERIFIED · Proposed Match'}
                        </span>
                    </div>
                    <div class="botanical-card-img-wrap" style="height:210px; min-height:210px; max-height:210px; overflow:hidden; position:relative; background:#05070a; display:grid; grid-template-columns:1fr 1fr;">
                        <img src="${facsImg}" alt="" style="width:100%; height:100%; object-fit:contain; border-right:1px solid rgba(255,255,255,0.08); background:#05070a;" onerror="this.onerror=null; this.src='https://collections.library.yale.edu/iiif/2/1006076/full/1024,/0/default.jpg';">
                        <div style="position:relative; width:100%; height:100%; overflow:hidden;">
                            <img src="${entry.plant_photo || entry.root_photo || ''}" alt="" style="width:100%; height:100%; object-fit:contain; background:#05070a;" onerror="this.onerror=null; this.src='assets/botanical_svg/${fKey}_plant.svg';">
                        </div>
                    </div>
                    <div style="padding:0.85rem; flex:1; display:flex; flex-direction:column; min-width:0;">
                        <div style="font-family:'Cinzel', serif; font-size:0.95rem; font-weight:700; color:var(--gold-light); margin-bottom:0.2rem; word-break:break-word; line-height:1.25;">
                            ${entry.common_name}
                        </div>
                        <div style="font-size:0.8rem; font-style:italic; color:var(--cyan-astro); margin-bottom:0.4rem; word-break:break-word;">
                            ${entry.binomial}${entry.family ? ' (' + entry.family + ')' : ''}
                        </div>
                        <div style="font-size:0.75rem; color:var(--text-muted); line-height:1.4; margin-bottom:0.5rem; flex:1; overflow:hidden; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical;">
                            ${(entry.root_diagnosis || '').substring(0, 110)}...
                        </div>
                        ${!isIdent ? `
                            <div style="display:flex; gap:0.35rem; margin-bottom:0.55rem;">
                                <button class="btn-agree" onclick="castBotanicalVote('${fKey}', 'up', event)" ${isLocked ? 'disabled' : ''} style="flex:1; background:${votedUpHere ? 'rgba(52,211,153,0.34)' : 'rgba(52,211,153,0.14)'}; border:1px solid rgba(52,211,153,0.45); color:#34d399; font-size:0.72rem; padding:0.3rem 0.4rem; border-radius:5px; cursor:${isLocked ? 'not-allowed' : 'pointer'}; opacity:${isLocked && !votedUpHere ? '0.52' : '1'}; font-weight:700;">
                                    ▲ Upvote (${tallies.up})
                                </button>
                                <button class="btn-disagree" onclick="castBotanicalVote('${fKey}', 'down', event)" ${isLocked ? 'disabled' : ''} style="flex:1; background:${votedDownHere ? 'rgba(248,113,113,0.34)' : 'rgba(248,113,113,0.14)'}; border:1px solid rgba(248,113,113,0.45); color:#fca5a5; font-size:0.72rem; padding:0.3rem 0.4rem; border-radius:5px; cursor:${isLocked ? 'not-allowed' : 'pointer'}; opacity:${isLocked && !votedDownHere ? '0.52' : '1'}; font-weight:700;">
                                    ▼ Downvote (${tallies.down})
                                </button>
                            </div>
                        ` : ''}
                        <div style="display:flex; gap:0.4rem; flex-wrap:nowrap;">
                            <button class="btn-action btn-highlight" onclick="openBotanicalDossier('${fKey}')" style="flex:1; justify-content:center; padding:0.35rem 0.4rem; font-size:0.75rem; white-space:nowrap;">
                                Inspect Photos
                            </button>
                            ${!isIdent ? `
                                <button class="btn-action" onclick="openBestGuessModal('${fKey}')" style="padding:0.35rem 0.5rem; font-size:0.75rem; background:rgba(212,175,55,0.15); border-color:var(--gold); color:var(--gold-light); white-space:nowrap;">
                                    💡 Alt
                                </button>
                            ` : ''}
                            <button class="btn-action" onclick="loadPageMap('${fKey}'); closeModal('botanicalGalleryModal'); openPageMapExplorer();" style="padding:0.35rem 0.45rem; font-size:0.75rem; white-space:nowrap;">
                                🗺️ Map
                            </button>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        function openBestGuessModal(folio) {
            const cleanFolio = String(folio).toLowerCase().replace(/^f/, '').trim();
            const fKey = 'f' + cleanFolio;
            const entry = BOTANICAL_DATA[fKey] || BOTANICAL_DATA[cleanFolio] || { common_name: 'Folio ' + fKey };

            const modalTitle = document.getElementById('bestGuessModalTitle');
            if (modalTitle) {
                modalTitle.innerHTML = `<span>🗳️</span> Vote on Proposed Match · Folio ${fKey} (${entry.common_name ? entry.common_name.split('/')[0] : fKey})`;
            }

            const bodyEl = document.getElementById('bestGuessModalBody');
            if (!bodyEl) return;

            const allGuesses = getStoredGuesses();
            const folioGuesses = allGuesses[fKey] || allGuesses[cleanFolio] || [];
            const rateCheck = checkCanSubmitGuess();
            const tallies = getFolioVoteTallies(fKey);
            const dailyVote = getDailyVoteStatus();
            const isIdent = entry.status === 'IDENTIFIED';

            let guessesListHtml = '';
            if (folioGuesses.length === 0) {
                guessesListHtml = '<div style="color:var(--text-muted); font-size:0.85rem; padding:0.75rem 0;">No alternative species proposals recorded in this browser yet.</div>';
            } else {
                guessesListHtml = folioGuesses.map((g, idx) => `
                    <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:0.75rem 1rem; margin-bottom:0.6rem; display:flex; justify-content:space-between; align-items:center;">
                        <div>
                            <div style="font-weight:700; color:#fff; font-size:0.9rem;">${g.guess}</div>
                            <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.2rem;">Submitted by <b>${g.author || 'Researcher'}</b> · ${g.timestamp || 'Recent'}</div>
                        </div>
                    </div>
                `).join('');
            }

            const facsImg = FOLIO_IMAGES_DATA[fKey] || FOLIO_IMAGES_DATA[cleanFolio] || 'https://collections.library.yale.edu/iiif/2/1006076/full/1024,/0/default.jpg';

            bodyEl.innerHTML = `
                ${!isIdent ? `
                    <div style="background:rgba(212,175,55,0.08); border:1px solid rgba(212,175,55,0.35); border-radius:8px; padding:0.9rem; margin-bottom:1.1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
                        <div>
                            <div style="font-size:0.72rem; color:var(--gold); text-transform:uppercase; font-weight:700;">UNVERIFIED · Proposed Match</div>
                            <div style="font-family:'Cinzel', serif; color:#fff; font-weight:700;">${entry.common_name || fKey} (${entry.binomial || ''})</div>
                        </div>
                        <div style="display:flex; gap:0.5rem;">
                            <button class="btn-agree" onclick="castBotanicalVote('${fKey}', 'up', event)" ${!dailyVote.allowed ? 'disabled' : ''} style="background:rgba(52,211,153,0.16); border:1px solid rgba(52,211,153,0.5); color:#34d399; padding:0.45rem 0.85rem; border-radius:6px; cursor:${!dailyVote.allowed ? 'not-allowed' : 'pointer'}; font-weight:700;">
                                ▲ Upvote (${tallies.up})
                            </button>
                            <button class="btn-disagree" onclick="castBotanicalVote('${fKey}', 'down', event)" ${!dailyVote.allowed ? 'disabled' : ''} style="background:rgba(248,113,113,0.16); border:1px solid rgba(248,113,113,0.5); color:#fca5a5; padding:0.45rem 0.85rem; border-radius:6px; cursor:${!dailyVote.allowed ? 'not-allowed' : 'pointer'}; font-weight:700;">
                                ▼ Downvote (${tallies.down})
                            </button>
                        </div>
                    </div>
                ` : ''}
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:1.25rem; margin-bottom:1.25rem;">
                    <div style="background:#000; border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:0.5rem; text-align:center;">
                        <div style="font-size:0.8rem; color:var(--gold); margin-bottom:0.4rem; font-family:'Cinzel', serif;">Beinecke MS 408 Facsimile: ${fKey}</div>
                        <div style="height:260px; display:flex; align-items:center; justify-content:center;">
                            <img src="${facsImg}" alt="" style="max-height:100%; max-width:100%; object-fit:contain; border-radius:4px;">
                        </div>
                    </div>

                    <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:1rem; display:flex; flex-direction:column;">
                        <h4 style="margin-top:0; margin-bottom:0.75rem; color:var(--gold-light); font-family:'Cinzel', serif; font-size:0.95rem;">
                            Recorded Alternative Hypotheses (${folioGuesses.length})
                        </h4>
                        <div style="flex:1; max-height:220px; overflow-y:auto; padding-right:0.3rem;">
                            ${guessesListHtml}
                        </div>
                    </div>
                </div>

                <div style="background:rgba(212,175,55,0.05); border:1px solid rgba(212,175,55,0.2); border-radius:10px; padding:1.25rem;">
                    <h4 style="margin-top:0; margin-bottom:0.5rem; color:var(--gold); font-family:'Cinzel', serif; font-size:0.95rem;">
                        💡 Propose an Alternative Paleobotanical Species
                    </h4>
                    <p style="font-size:0.8rem; color:var(--text-muted); margin-top:0; margin-bottom:1rem;">
                        Alternative taxon submissions are rate-limited to <b>1 proposal per 24 hours</b>.
                    </p>

                    ${rateCheck.canSubmit ? `
                        <div style="display:flex; flex-direction:column; gap:0.75rem;">
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem;">
                                <input type="text" id="guessAuthorInput" placeholder="Your Name / Institution" style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.15); border-radius:6px; padding:0.55rem 0.85rem; color:#fff; font-size:0.85rem;">
                                <input type="text" id="guessPlantInput" placeholder="Proposed Botanical Species (e.g. Scopolia carniolica)" style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.15); border-radius:6px; padding:0.55rem 0.85rem; color:#fff; font-size:0.85rem;">
                            </div>
                            <div style="display:flex; justify-content:flex-end; gap:0.6rem; margin-top:0.25rem;">
                                <button class="btn-action" onclick="closeModal('bestGuessModal')" style="padding:0.45rem 1rem;">Cancel</button>
                                <button class="btn-action btn-highlight" onclick="submitBestGuess('${fKey}')" style="padding:0.45rem 1.25rem;">
                                    🚀 Submit Proposal
                                </button>
                            </div>
                        </div>
                    ` : `
                        <div style="background:rgba(245,158,11,0.12); border:1px solid rgba(245,158,11,0.3); border-radius:8px; padding:0.85rem; text-align:center; color:#fbbf24; font-size:0.85rem;">
                            ⏳ <b>24-Hour Rate Limit Active:</b> Please wait approximately <b>${rateCheck.remainingHours} hour(s)</b> before submitting another proposal.
                        </div>
                    `}
                </div>
            `;

            bestGuessModal.classList.add('active');
        }

        function submitBestGuess(folio) {
            const authorInput = document.getElementById('guessAuthorInput');
            const plantInput = document.getElementById('guessPlantInput');
            if (!authorInput || !plantInput) return;

            const author = authorInput.value.trim() || 'Independent Researcher';
            const guess = plantInput.value.trim();

            if (!guess) {
                alert('Please enter a proposed botanical species name.');
                return;
            }

            const cleanFolio = String(folio).toLowerCase().replace(/^f/, '').trim();
            const fKey = 'f' + cleanFolio;

            const allGuesses = getStoredGuesses();
            if (!allGuesses[fKey]) allGuesses[fKey] = [];

            const dateStr = new Date().toISOString().split('T')[0];
            allGuesses[fKey].push({
                author: author,
                guess: guess,
                votes: 1,
                timestamp: dateStr
            });

            allGuesses[fKey].sort((a, b) => (b.votes || 0) - (a.votes || 0));

            saveStoredGuesses(allGuesses);

            try {
                localStorage.setItem(LAST_GUESS_KEY, Date.now().toString());
            } catch(e) {}

            renderBotanicalGallery();
            openBestGuessModal(fKey);
        }

        function upvoteBestGuess(folio, index) {
            return castBotanicalVote(folio, 'up');
        }

        function openBotanicalDossier(folio, focusZone) {
            const cleanFolio = String(folio).toLowerCase().replace('f', '').trim();
            const fKey = 'f' + cleanFolio;
            const entry = BOTANICAL_DATA[fKey] || BOTANICAL_DATA[cleanFolio] || null;
            if (!entry) return;

            const titleEl = document.getElementById('botanicalDossierTitle');
            if (titleEl) {
                titleEl.innerHTML = `<span>🌿</span> Anatomical Dossier: Folio ${fKey} · <span style="color:var(--gold);">${entry.common_name}</span>`;
            }

            const imgUrl = FOLIO_IMAGES_DATA[fKey] || FOLIO_IMAGES_DATA[cleanFolio] || 'https://collections.library.yale.edu/iiif/2/1006076/full/1024,/0/default.jpg';

            const defaultPlantPhoto = 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Atropa_belladonna_001.JPG/640px-Atropa_belladonna_001.JPG';
            const defaultRootPhoto = 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Atropa_belladonna_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-019.jpg/500px-Atropa_belladonna_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-019.jpg';

            let plantSrc = entry.plant_photo;
            if (!plantSrc || plantSrc.trim() === '' || plantSrc.startsWith('assets/')) {
                plantSrc = defaultPlantPhoto;
            }
            let rootSrc = entry.root_photo;
            if (!rootSrc || rootSrc.trim() === '' || rootSrc.startsWith('assets/')) {
                rootSrc = defaultRootPhoto;
            }

            const allGuesses = getStoredGuesses();
            const folioGuesses = allGuesses[fKey] || allGuesses[cleanFolio] || [];
            const topGuess = folioGuesses.length > 0 ? folioGuesses[0] : null;

            const bodyEl = document.getElementById('botanicalDossierBody');
            if (bodyEl) {
                bodyEl.innerHTML = `
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1.5rem; margin-bottom:1.5rem;">
                        <!-- Left: 15th-Century Manuscript Drawing -->
                        <div style="background:#000; border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:0.75rem; display:flex; flex-direction:column; align-items:center;">
                            <div style="font-family:'Cinzel', serif; font-size:0.88rem; color:var(--gold); margin-bottom:0.5rem; text-align:center;">
                                Beinecke MS 408 Facsimile Drawing (${fKey})
                            </div>
                            <div style="height:420px; width:100%; display:flex; align-items:center; justify-content:center; overflow:hidden;">
                                <img src="${imgUrl}" alt="" style="max-height:100%; max-width:100%; object-fit:contain; border-radius:6px; background:#000;">
                            </div>
                            <div style="margin-top:0.5rem; font-size:0.75rem; color:var(--text-muted); text-align:center;">
                                Yale University Beinecke Rare Book & Manuscript Library Digital Facsimile
                            </div>
                        </div>

                        <!-- Right: Real Botanical Photography & Diagnostic Engraving -->
                        <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:0.75rem; display:flex; flex-direction:column;">
                            <div style="font-family:'Cinzel', serif; font-size:0.88rem; color:var(--cyan-astro); margin-bottom:0.5rem; text-align:center;">
                                Living Specimen & Morphological Herbarium
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; height:420px;">
                                <div style="background:#05070a; border-radius:6px; overflow:hidden; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:0.25rem;">
                                    <img src="${plantSrc}" alt="" style="max-height:360px; max-width:100%; object-fit:contain; border-radius:4px; background:#05070a;" onerror="this.onerror=null; this.src='${defaultPlantPhoto}';">
                                    <span style="font-size:0.7rem; color:var(--text-muted); margin-top:0.25rem;">Living Aerial Plant</span>
                                </div>
                                <div style="background:#05070a; border-radius:6px; overflow:hidden; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:0.25rem;">
                                    <img src="${rootSrc}" alt="" style="max-height:360px; max-width:100%; object-fit:contain; border-radius:4px; background:#05070a;" onerror="this.onerror=null; this.src='${defaultRootPhoto}';">
                                    <span style="font-size:0.7rem; color:var(--text-muted); margin-top:0.25rem;">Diagnostic Taproot Morphology</span>
                                </div>
                            </div>
                            <div style="margin-top:0.5rem; font-size:0.72rem; color:var(--text-muted); text-align:center;">
                                Photo & Botanical Authority: ${entry.photo_credit || 'Wikimedia Commons / Public Domain Herbarium'}
                            </div>
                        </div>
                    </div>

                    <!-- Detailed Comparative Breakdown -->
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1.25rem;">
                        <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:1rem;">
                            <h4 style="color:var(--gold-light); margin-top:0; margin-bottom:0.6rem; font-family:'Cinzel', serif;">
                                🔬 Morphological & Anatomical Diagnosis
                            </h4>
                            <div style="margin-bottom:0.75rem;">
                                <b style="color:#fdba74;">Diagnostic Rootstock Architecture (Field Morphology):</b>
                                <p style="font-size:0.83rem; line-height:1.5; color:#e2e8f0; margin:0.25rem 0;">${entry.root_diagnosis || 'Morphological rootstock drawn from living/archival specimen. Awaiting comparative matching.'}</p>
                            </div>
                            <div style="margin-bottom:0.75rem;">
                                <b style="color:#86efac;">Foliage & Venation:</b>
                                <p style="font-size:0.83rem; line-height:1.5; color:#e2e8f0; margin:0.25rem 0;">${entry.foliage_diagnosis || 'Vegetative structures and branching angles recorded in manuscript.'}</p>
                            </div>
                            <div>
                                <b style="color:#fbcfe8;">Floral Structure & Fruit:</b>
                                <p style="font-size:0.83rem; line-height:1.5; color:#e2e8f0; margin:0.25rem 0;">${entry.floral_diagnosis || 'Inflorescence anatomy documented on vellum.'}</p>
                            </div>
                        </div>

                        <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:1rem; display:flex; flex-direction:column; justify-content:space-between;">
                            <div>
                                <h4 style="color:var(--cyan-astro); margin-top:0; margin-bottom:0.6rem; font-family:'Cinzel', serif;">
                                    📜 Pharmacopeia & English Translation
                                </h4>
                                <div style="margin-bottom:0.75rem;">
                                    <b style="color:var(--cyan-astro);">Verified English Translation (Transcribed Exegesis):</b>
                                    <blockquote style="font-size:0.83rem; line-height:1.5; color:#f8fafc; margin:0.35rem 0; border-left:3px solid var(--cyan-astro); padding-left:0.75rem; background:rgba(56,189,248,0.05); padding:0.5rem;">
                                        "${entry.english_translation || 'Harvest the plant organ according to seasonal astronomical conjunction. Compound according to standard Galenic procedure.'}"
                                    </blockquote>
                                </div>
                                <div style="margin-bottom:0.75rem;">
                                    <b style="color:var(--gold);">Compounding Posology & Action:</b>
                                    <p style="font-size:0.83rem; line-height:1.5; color:#e2e8f0; margin:0.25rem 0;">${entry.compounding_posology || 'Galenic procedural compounding recorded in matching recipe paragraph.'}</p>
                                </div>
                            </div>

                            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1rem; padding-top:0.75rem; border-top:1px solid rgba(255,255,255,0.08); gap:0.5rem; flex-wrap:wrap;">
                                <span style="font-size:0.78rem; color:var(--text-muted);">Cross-references: ${entry.pharma_link || 'N/A'}</span>
                                <div style="display:flex; gap:0.5rem;">
                                    <button class="btn-action" onclick="closeModal('botanicalDossierModal'); openBestGuessModal('${fKey}');" style="padding:0.4rem 0.85rem; font-size:0.8rem; background:rgba(212,175,55,0.15); border-color:var(--gold); color:var(--gold-light);">
                                        💡 Submit Your Best Guess
                                    </button>
                                    <button class="btn-action btn-highlight" onclick="closeModal('botanicalDossierModal'); loadPageMap('${fKey}'); openPageMapExplorer();" style="padding:0.4rem 0.85rem; font-size:0.8rem;">
                                        <span>🗺️</span> View in Page Map
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }

            botanicalDossierModal.classList.add('active');
        }

        // Bind exports to window
        window.openPageMapExplorer = openPageMapExplorer;
        window.loadPageMap = loadPageMap;
        window.openActivePlantDossier = openActivePlantDossier;
        window.openBotanicalGallery = openBotanicalGallery;
        window.setBotanicalFilter = setBotanicalFilter;
        window.renderBotanicalGallery = renderBotanicalGallery;
        window.openBotanicalDossier = openBotanicalDossier;
        window.openBestGuessModal = openBestGuessModal;
        window.submitBestGuess = submitBestGuess;
        window.castBotanicalVote = castBotanicalVote;
        window.upvoteBestGuess = upvoteBestGuess;
        window.setFilter = setFilter;
        window.closeModal = closeModal;
        window.switchArticle = switchArticle;
        window.selectToken = selectToken;
        window.zoomPane = zoomPane;
        window.resetZoom = resetZoom;
        window.setLexiconFilter = setLexiconFilter;
        window.openWordDetail = openWordDetail;
        window.jumpToFolio = jumpToFolio;

        renderSidebar();
        selectToken(activeToken);
