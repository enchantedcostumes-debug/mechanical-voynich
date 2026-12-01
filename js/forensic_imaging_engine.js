/**
 * Advanced Scientific Paleographical & Multispectral Imaging Engine for Voynich MS 408
 * Author & Architect: Tammy Lou Casey · Independent Codicological Research
 * 
 * Implements State-of-the-Art Forensic Document Recovery:
 * 1. NASA / USGS D-Stretch (Principal Component Decorrelation Stretch via 3x3 Jacobi Eigendecomposition)
 * 2. Virtual Raking Light / Reflectance Transformation Imaging (RTI with dynamic 2.5D normal mapping)
 * 3. Optical Density False-Color Concentration Heatmap (Ink Deposition & Retouching Detection)
 * 4. CLAHE (Contrast-Limited Adaptive Histogram Equalization - 8x8 tiled grid)
 * 5. Sauvola Adaptive Local Variance Binarization
 * 6. Optical Density Spectral Deconvolution (Beer-Lambert Law Channel Peeling)
 * 7. Interactive Before/After Split Wipe Curtain
 * 8. 3.5x Forensic Inspection Loupe with Reticle and Live Crosshair Readouts
 */

(function (global) {
    'use strict';

    const ForensicEngine = {
        rawCanvas: document.createElement('canvas'),
        procCanvas: document.createElement('canvas'),
        normalCanvas: document.createElement('canvas'),
        loupeCanvas: document.createElement('canvas'),

        currentImage: null,
        activeMode: 'raw',
        splitPercent: 50,
        splitActive: false,
        loupeActive: false,
        loupeZoom: 3.5,
        loupeSize: 220,

        // Raking light (RTI) parameters
        rakingLightActive: false,
        lightX: 0.5,
        lightY: 0.5,
        lightZ: 60.0,
        normalMapReady: false,

        mouseX: 0,
        mouseY: 0,
        hasPointerPos: false,
        corsBlocked: false,
        onZoomChange: null,
        isDraggingSplit: false,

        init: function (imgElement, containerElement) {
            this.imgElement = imgElement;
            this.container = containerElement;
            this.setupDOM();
            this.bindEvents();
        },

        setupDOM: function () {
            let wrapper = document.getElementById('forensic-display-wrapper');
            if (!wrapper) {
                wrapper = document.createElement('div');
                wrapper.id = 'forensic-display-wrapper';
                wrapper.style.position = 'relative';
                wrapper.style.width = '100%';
                wrapper.style.height = '100%';
                wrapper.style.overflow = 'hidden';
                wrapper.style.display = 'flex';
                wrapper.style.justifyContent = 'center';
                wrapper.style.alignItems = 'flex-start';

                this.imgElement.draggable = false;
                this.imgElement.parentNode.insertBefore(wrapper, this.imgElement);
                wrapper.appendChild(this.imgElement);

                this.displayCanvas = document.createElement('canvas');
                this.displayCanvas.id = 'forensic-display-canvas';
                this.displayCanvas.style.position = 'absolute';
                this.displayCanvas.style.top = '0';
                this.displayCanvas.style.left = '50%';
                this.displayCanvas.style.transform = 'translateX(-50%)';
                this.displayCanvas.style.pointerEvents = 'none';
                wrapper.appendChild(this.displayCanvas);

                // Split wipe divider bar
                const splitBar = document.createElement('div');
                splitBar.id = 'forensic-split-bar';
                splitBar.style.position = 'absolute';
                splitBar.style.top = '0';
                splitBar.style.bottom = '0';
                splitBar.style.width = '3px';
                splitBar.style.background = '#d4af37';
                splitBar.style.boxShadow = '0 0 10px rgba(212, 175, 55, 0.8), 0 0 2px #000';
                splitBar.style.cursor = 'ew-resize';
                splitBar.style.zIndex = '30';
                splitBar.style.display = 'none';

                const handle = document.createElement('div');
                handle.style.position = 'absolute';
                handle.style.top = '50%';
                handle.style.left = '50%';
                handle.style.transform = 'translate(-50%, -50%)';
                handle.style.width = '28px';
                handle.style.height = '28px';
                handle.style.borderRadius = '50%';
                handle.style.background = '#d4af37';
                handle.style.color = '#000';
                handle.style.display = 'flex';
                handle.style.alignItems = 'center';
                handle.style.justifyContent = 'center';
                handle.style.fontSize = '12px';
                handle.style.fontWeight = '900';
                handle.style.boxShadow = '0 2px 8px rgba(0,0,0,0.8)';
                handle.innerHTML = '⇄';
                splitBar.appendChild(handle);
                wrapper.appendChild(splitBar);

                // Forensic Loupe
                const loupe = document.createElement('div');
                loupe.id = 'forensic-loupe';
                loupe.style.position = 'absolute';
                loupe.style.width = this.loupeSize + 'px';
                loupe.style.height = this.loupeSize + 'px';
                loupe.style.borderRadius = '50%';
                loupe.style.border = '3px solid #d4af37';
                loupe.style.boxShadow = '0 0 25px rgba(0,0,0,0.85), inset 0 0 15px rgba(0,0,0,0.5)';
                loupe.style.overflow = 'hidden';
                loupe.style.pointerEvents = 'none';
                loupe.style.zIndex = '40';
                loupe.style.display = 'none';
                loupe.style.background = '#0a0f1d';

                const reticle = document.createElement('div');
                reticle.style.position = 'absolute';
                reticle.style.top = '0';
                reticle.style.left = '0';
                reticle.style.width = '100%';
                reticle.style.height = '100%';
                reticle.style.pointerEvents = 'none';
                reticle.style.backgroundImage = 'radial-gradient(circle, transparent 45%, rgba(0,0,0,0.4) 100%), linear-gradient(rgba(212,175,55,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.2) 1px, transparent 1px)';
                reticle.style.backgroundSize = '100% 100%, 20px 20px, 20px 20px';
                reticle.style.backgroundPosition = 'center center';

                this.loupeCanvas.style.width = '100%';
                this.loupeCanvas.style.height = '100%';
                loupe.appendChild(this.loupeCanvas);
                loupe.appendChild(reticle);

                const coordBadge = document.createElement('div');
                coordBadge.id = 'loupe-coords';
                coordBadge.style.position = 'absolute';
                coordBadge.style.bottom = '8px';
                coordBadge.style.left = '50%';
                coordBadge.style.transform = 'translateX(-50%)';
                coordBadge.style.background = 'rgba(0,0,0,0.85)';
                coordBadge.style.color = '#38bdf8';
                coordBadge.style.fontSize = '10px';
                coordBadge.style.whiteSpace = 'nowrap';
                coordBadge.style.zIndex = '3';
                coordBadge.style.fontFamily = 'monospace';
                coordBadge.style.padding = '2px 6px';
                coordBadge.style.borderRadius = '3px';
                coordBadge.style.border = '1px solid rgba(56,189,248,0.4)';
                loupe.appendChild(coordBadge);

                wrapper.appendChild(loupe);
            }
        },

        bindEvents: function () {
            const self = this;
            const wrapper = document.getElementById('forensic-display-wrapper');
            const splitBar = document.getElementById('forensic-split-bar');

            window.addEventListener('resize', () => {
                self.syncOverlaySize();
                if (self.splitActive) self.renderSplit();
                if (self.loupeActive) self.updateLoupe();
            });

            function handlePointer(clientX, clientY) {
                const wrapperRect = wrapper.getBoundingClientRect();
                self.mouseX = clientX - wrapperRect.left;
                self.mouseY = clientY - wrapperRect.top;
                self.hasPointerPos = true;

                const imgRect = self.imgElement ? self.imgElement.getBoundingClientRect() : null;

                if (self.isDraggingSplit && imgRect && imgRect.width > 0) {
                    const pct = ((clientX - imgRect.left) / imgRect.width) * 100;
                    self.splitPercent = Math.max(2, Math.min(98, pct));
                    self.renderSplit();
                    if (self.loupeActive) {
                        self.updateLoupe();
                    }
                }

                if (self.rakingLightActive && imgRect && imgRect.width > 0 && imgRect.height > 0) {
                    const lx = ((clientX - imgRect.left) / imgRect.width) * 2.0 - 1.0;
                    const ly = ((clientY - imgRect.top) / imgRect.height) * 2.0 - 1.0;
                    self.lightX = Math.max(-1.2, Math.min(1.2, lx));
                    self.lightY = Math.max(-1.2, Math.min(1.2, ly));
                    self.renderRakingLight();
                }

                if (self.loupeActive) {
                    self.updateLoupe();
                }
            }

            wrapper.addEventListener('mousemove', (e) => {
                handlePointer(e.clientX, e.clientY);
            });

            wrapper.addEventListener('touchmove', (e) => {
                if (!e.touches || !e.touches.length) return;
                if (self.isDraggingSplit || self.loupeActive) {
                    e.preventDefault();
                }
                handlePointer(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: false });

            wrapper.addEventListener('wheel', (e) => {
                if (!self.loupeActive) return;
                e.preventDefault();
                const step = e.deltaY < 0 ? 0.5 : -0.5;
                self.loupeZoom = Math.max(2.0, Math.min(8.0, Math.round((self.loupeZoom + step) * 10) / 10));
                self.updateLoupe();
                if (typeof self.onZoomChange === 'function') {
                    self.onZoomChange(self.loupeZoom);
                }
            }, { passive: false });

            splitBar.addEventListener('mousedown', (e) => {
                e.preventDefault();
                self.isDraggingSplit = true;
            });

            splitBar.addEventListener('touchstart', (e) => {
                e.preventDefault();
                self.isDraggingSplit = true;
            }, { passive: false });

            window.addEventListener('mouseup', () => {
                self.isDraggingSplit = false;
            });

            window.addEventListener('touchend', () => {
                self.isDraggingSplit = false;
            });

            window.addEventListener('touchcancel', () => {
                self.isDraggingSplit = false;
            });
        },

        syncOverlaySize: function () {
            const img = this.imgElement;
            if (!img || !this.displayCanvas) return;
            if (img.clientWidth > 0 && img.clientHeight > 0) {
                this.displayCanvas.style.width = img.clientWidth + 'px';
                this.displayCanvas.style.height = img.clientHeight + 'px';
            }
        },

        loadCurrentFolioImage: function (callback) {
            const img = this.imgElement;
            this.corsBlocked = false;
            if (!img) return false;

            const natW = img.naturalWidth || img.clientWidth;
            const natH = img.naturalHeight || img.clientHeight;
            if (!natW || !natH) return false;

            const maxDim = 1400;
            let w = natW;
            let h = natH;
            if (w > maxDim || h > maxDim) {
                const ratio = Math.min(maxDim / w, maxDim / h);
                w = Math.max(1, Math.round(w * ratio));
                h = Math.max(1, Math.round(h * ratio));
            }

            this.rawCanvas.width = w;
            this.rawCanvas.height = h;
            const ctx = this.rawCanvas.getContext('2d', { willReadFrequently: true });
            ctx.drawImage(img, 0, 0, w, h);

            try {
                ctx.getImageData(0, 0, 1, 1);
            } catch (corsErr) {
                this.corsBlocked = true;
                this.syncOverlaySize();
                if (this.loupeActive) this.updateLoupe();
                if (this.activeMode !== 'raw' && typeof this.onError === 'function') {
                    this.onError('CORS pixel read blocked for remote image. Switch to Upload Scan / Local Plate or use a CORS-enabled scan.');
                }
                return false;
            }

            this.procCanvas.width = w;
            this.procCanvas.height = h;
            const pCtx = this.procCanvas.getContext('2d');
            pCtx.drawImage(this.rawCanvas, 0, 0, w, h);

            this.displayCanvas.width = w;
            this.displayCanvas.height = h;
            this.syncOverlaySize();

            this.normalMapReady = false;

            if (callback) callback();
            return true;
        },

        // === 1. NASA / USGS DECORRELATION STRETCH (D-STRETCH) ===
        // Rotates RGB channels along principal component covariance eigenvectors to separate faint pigments
        applyDStretch: function () {
            const ctx = this.rawCanvas.getContext('2d');
            const imgData = ctx.getImageData(0, 0, this.rawCanvas.width, this.rawCanvas.height);
            const data = imgData.data;
            const N = data.length / 4;

            // 1. Calculate channel means
            let meanR = 0, meanG = 0, meanB = 0;
            for (let i = 0; i < data.length; i += 4) {
                meanR += data[i];
                meanG += data[i + 1];
                meanB += data[i + 2];
            }
            meanR /= N; meanG /= N; meanB /= N;

            // 2. Calculate 3x3 Covariance Matrix
            let crr = 0, cgg = 0, cbb = 0, crg = 0, crb = 0, cgb = 0;
            for (let i = 0; i < data.length; i += 4) {
                const dr = data[i] - meanR;
                const dg = data[i + 1] - meanG;
                const db = data[i + 2] - meanB;
                crr += dr * dr;
                cgg += dg * dg;
                cbb += db * db;
                crg += dr * dg;
                crb += dr * db;
                cgb += dg * db;
            }
            crr /= N; cgg /= N; cbb /= N;
            crg /= N; crb /= N; cgb /= N;

            // Symmetric 3x3 matrix:
            // [A, B, C]   [crr, crg, crb]
            // [B, D, E] = [crg, cgg, cgb]
            // [C, E, F]   [crb, cgb, cbb]
            let A = crr, B = crg, C = crb;
            let D = cgg, E = cgb, F = cbb;

            // Eigenvector matrix V (initially identity)
            let V = [
                [1, 0, 0],
                [0, 1, 0],
                [0, 0, 1]
            ];

            // 3. Jacobi 3x3 Eigendecomposition iterations (5 iterations for convergence)
            for (let iter = 0; iter < 5; iter++) {
                // Eliminate B (r-g)
                if (Math.abs(B) > 1e-5) {
                    const phi = 0.5 * Math.atan2(2 * B, D - A);
                    const c = Math.cos(phi), s = Math.sin(phi);
                    const nA = c * c * A - 2 * s * c * B + s * s * D;
                    const nD = s * s * A + 2 * s * c * B + c * c * D;
                    const nC = c * C - s * E;
                    const nE = s * C + c * E;
                    A = nA; D = nD; B = 0; C = nC; E = nE;
                    for (let k = 0; k < 3; k++) {
                        const v0 = V[k][0], v1 = V[k][1];
                        V[k][0] = c * v0 - s * v1;
                        V[k][1] = s * v0 + c * v1;
                    }
                }
                // Eliminate C (r-b)
                if (Math.abs(C) > 1e-5) {
                    const phi = 0.5 * Math.atan2(2 * C, F - A);
                    const c = Math.cos(phi), s = Math.sin(phi);
                    const nA = c * c * A - 2 * s * c * C + s * s * F;
                    const nF = s * s * A + 2 * s * c * C + c * c * F;
                    const nB = c * B - s * E;
                    const nE = s * B + c * E;
                    A = nA; F = nF; C = 0; B = nB; E = nE;
                    for (let k = 0; k < 3; k++) {
                        const v0 = V[k][0], v2 = V[k][2];
                        V[k][0] = c * v0 - s * v2;
                        V[k][2] = s * v0 + c * v2;
                    }
                }
                // Eliminate E (g-b)
                if (Math.abs(E) > 1e-5) {
                    const phi = 0.5 * Math.atan2(2 * E, F - D);
                    const c = Math.cos(phi), s = Math.sin(phi);
                    const nD = c * c * D - 2 * s * c * E + s * s * F;
                    const nF = s * s * D + 2 * s * c * E + c * c * F;
                    const nB = c * B - s * C;
                    const nC = s * B + c * C;
                    D = nD; F = nF; E = 0; B = nB; C = nC;
                    for (let k = 0; k < 3; k++) {
                        const v1 = V[k][1], v2 = V[k][2];
                        V[k][1] = c * v1 - s * v2;
                        V[k][2] = s * v1 + c * v2;
                    }
                }
            }

            // Eigenvalues
            const lambda0 = Math.max(1.0, A);
            const lambda1 = Math.max(1.0, D);
            const lambda2 = Math.max(1.0, F);

            // Stretch scale factors: force equal target variance on all 3 orthogonal axes
            const targetStd = 65.0;
            const s0 = targetStd / Math.sqrt(lambda0);
            const s1 = targetStd / Math.sqrt(lambda1);
            const s2 = targetStd / Math.sqrt(lambda2);

            const outImgData = ctx.createImageData(this.rawCanvas.width, this.rawCanvas.height);
            const out = outImgData.data;

            // 4. Project into eigenspace, stretch variances, and rotate back to RGB
            for (let i = 0; i < data.length; i += 4) {
                const dr = data[i] - meanR;
                const dg = data[i + 1] - meanG;
                const db = data[i + 2] - meanB;

                // Eigenspace projection: y = V^T * d
                const y0 = V[0][0] * dr + V[1][0] * dg + V[2][0] * db;
                const y1 = V[0][1] * dr + V[1][1] * dg + V[2][1] * db;
                const y2 = V[0][2] * dr + V[1][2] * dg + V[2][2] * db;

                // Stretch
                const sy0 = y0 * s0;
                const sy1 = y1 * s1;
                const sy2 = y2 * s2;

                // Inverse rotation: x = V * sy + 128
                const rOut = V[0][0] * sy0 + V[0][1] * sy1 + V[0][2] * sy2 + 128;
                const gOut = V[1][0] * sy0 + V[1][1] * sy1 + V[1][2] * sy2 + 128;
                const bOut = V[2][0] * sy0 + V[2][1] * sy1 + V[2][2] * sy2 + 128;

                out[i] = Math.min(255, Math.max(0, Math.round(rOut)));
                out[i + 1] = Math.min(255, Math.max(0, Math.round(gOut)));
                out[i + 2] = Math.min(255, Math.max(0, Math.round(bOut)));
                out[i + 3] = 255;
            }

            const pCtx = this.procCanvas.getContext('2d');
            pCtx.putImageData(outImgData, 0, 0);
            this.renderOutput();
        },

        // === 2. VIRTUAL RAKING LIGHT / REFLECTANCE TRANSFORMATION (RTI) ===
        // Builds 2.5D surface normal vector map from Sobel gradient fields and computes dynamic grazing illumination
        generateNormalMap: function () {
            const w = this.rawCanvas.width;
            const h = this.rawCanvas.height;
            const ctx = this.rawCanvas.getContext('2d');
            const imgData = ctx.getImageData(0, 0, w, h);
            const data = imgData.data;

            // Grayscale buffer
            const gray = new Float32Array(w * h);
            for (let i = 0, j = 0; i < data.length; i += 4, j++) {
                gray[j] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            }

            this.normalData = new Float32Array(w * h * 3);
            const normals = this.normalData;

            // Sobel convolution for gradient vector (Gx, Gy)
            const strength = 1.6;
            for (let y = 1; y < h - 1; y++) {
                const ym1 = (y - 1) * w;
                const y0 = y * w;
                const yp1 = (y + 1) * w;

                for (let x = 1; x < w - 1; x++) {
                    const p00 = gray[ym1 + x - 1], p01 = gray[ym1 + x], p02 = gray[ym1 + x + 1];
                    const p10 = gray[y0 + x - 1], p12 = gray[y0 + x + 1];
                    const p20 = gray[yp1 + x - 1], p21 = gray[yp1 + x], p22 = gray[yp1 + x + 1];

                    const gx = (p02 + 2 * p12 + p22) - (p00 + 2 * p10 + p20);
                    const gy = (p20 + 2 * p21 + p22) - (p00 + 2 * p01 + p02);

                    const nx = -gx * strength / 255.0;
                    const ny = -gy * strength / 255.0;
                    const nz = 1.0;
                    const len = Math.sqrt(nx * nx + ny * ny + nz * nz);

                    const idx = (y * w + x) * 3;
                    normals[idx] = nx / len;
                    normals[idx + 1] = ny / len;
                    normals[idx + 2] = nz / len;
                }
            }
            this.normalMapReady = true;
        },

        renderRakingLight: function () {
            if (!this.normalMapReady) {
                this.generateNormalMap();
            }

            const w = this.rawCanvas.width;
            const h = this.rawCanvas.height;
            const ctx = this.rawCanvas.getContext('2d');
            const imgData = ctx.getImageData(0, 0, w, h);
            const src = imgData.data;

            const outImgData = ctx.createImageData(w, h);
            const out = outImgData.data;

            // Light position unit vector from mouse offset
            const lx = this.lightX;
            const ly = this.lightY;
            const lz = 0.55;
            const lLen = Math.sqrt(lx * lx + ly * ly + lz * lz);
            const normLx = lx / lLen;
            const normLy = ly / lLen;
            const normLz = lz / lLen;

            const normals = this.normalData;

            for (let y = 1; y < h - 1; y++) {
                const row = y * w;
                for (let x = 1; x < w - 1; x++) {
                    const pIdx = row + x;
                    const nIdx = pIdx * 3;
                    const p4 = pIdx * 4;

                    const nx = normals[nIdx];
                    const ny = normals[nIdx + 1];
                    const nz = normals[nIdx + 2];

                    // Lambertian dot product: N . L
                    const dot = Math.max(0, nx * normLx + ny * normLy + nz * normLz);
                    const shade = 0.35 + 0.95 * dot;

                    out[p4] = Math.min(255, Math.round(src[p4] * shade));
                    out[p4 + 1] = Math.min(255, Math.round(src[p4 + 1] * shade));
                    out[p4 + 2] = Math.min(255, Math.round(src[p4 + 2] * shade));
                    out[p4 + 3] = 255;
                }
            }

            const pCtx = this.procCanvas.getContext('2d');
            pCtx.putImageData(outImgData, 0, 0);
            this.renderOutput();
        },

        // === 3. INK DEPOSITION FALSE-COLOR HEATMAP ===
        // Maps Beer-Lambert optical density to Turbo scientific false-color gradient to analyze quill pressure
        applyInkHeatmap: function () {
            const ctx = this.rawCanvas.getContext('2d');
            const imgData = ctx.getImageData(0, 0, this.rawCanvas.width, this.rawCanvas.height);
            const data = imgData.data;

            const outImgData = ctx.createImageData(this.rawCanvas.width, this.rawCanvas.height);
            const out = outImgData.data;

            for (let i = 0; i < data.length; i += 4) {
                const r = Math.max(1, data[i]);
                const g = Math.max(1, data[i + 1]);
                const b = Math.max(1, data[i + 2]);

                // Optical density: iron-gall peak absorption in green/blue
                const od = -Math.log10(g / 255.0);
                const normOD = Math.min(1.0, Math.max(0.0, (od - 0.15) * 2.2));

                // Scientific Spectral Turbo gradient approximation
                // 0.0 (Vellum) -> Navy/Cyan -> Yellow -> Red -> 1.0 (Heavy Ink Deposit)
                let cR = 0, cG = 0, cB = 0;
                if (normOD < 0.25) {
                    const t = normOD / 0.25;
                    cR = Math.round(15 + 20 * t);
                    cG = Math.round(20 + 90 * t);
                    cB = Math.round(40 + 150 * t);
                } else if (normOD < 0.55) {
                    const t = (normOD - 0.25) / 0.30;
                    cR = Math.round(35 + 180 * t);
                    cG = Math.round(110 + 130 * t);
                    cB = Math.round(190 - 150 * t);
                } else if (normOD < 0.80) {
                    const t = (normOD - 0.55) / 0.25;
                    cR = Math.round(215 + 40 * t);
                    cG = Math.round(240 - 140 * t);
                    cB = Math.round(40 - 20 * t);
                } else {
                    const t = (normOD - 0.80) / 0.20;
                    cR = Math.round(255 - 40 * t);
                    cG = Math.round(100 - 80 * t);
                    cB = Math.round(20 + 20 * t);
                }

                out[i] = cR;
                out[i + 1] = cG;
                out[i + 2] = cB;
                out[i + 3] = 255;
            }

            const pCtx = this.procCanvas.getContext('2d');
            pCtx.putImageData(outImgData, 0, 0);
            this.renderOutput();
        },

        // === 4. CLAHE ===
        applyCLAHE: function (tilesX = 8, tilesY = 8, clipLimit = 2.8) {
            const ctx = this.rawCanvas.getContext('2d');
            const imgData = ctx.getImageData(0, 0, this.rawCanvas.width, this.rawCanvas.height);
            const data = imgData.data;
            const w = this.rawCanvas.width;
            const h = this.rawCanvas.height;

            const Y = new Float32Array(w * h);
            for (let i = 0, j = 0; i < data.length; i += 4, j++) {
                Y[j] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            }

            const tileW = Math.floor(w / tilesX);
            const tileH = Math.floor(h / tilesY);
            const numBins = 256;
            const cdf = new Float32Array(tilesX * tilesY * numBins);

            for (let ty = 0; ty < tilesY; ty++) {
                for (let tx = 0; tx < tilesX; tx++) {
                    const startX = tx * tileW;
                    const startY = ty * tileH;
                    const endX = (tx === tilesX - 1) ? w : startX + tileW;
                    const endY = (ty === tilesY - 1) ? h : startY + tileH;
                    const numPixels = (endX - startX) * (endY - startY);

                    const hist = new Int32Array(numBins);
                    for (let y = startY; y < endY; y++) {
                        let rowIdx = y * w;
                        for (let x = startX; x < endX; x++) {
                            const val = Math.min(255, Math.max(0, Math.round(Y[rowIdx + x])));
                            hist[val]++;
                        }
                    }

                    const clipVal = Math.round(clipLimit * (numPixels / numBins));
                    let excess = 0;
                    for (let b = 0; b < numBins; b++) {
                        if (hist[b] > clipVal) {
                            excess += (hist[b] - clipVal);
                            hist[b] = clipVal;
                        }
                    }
                    const addPerBin = Math.floor(excess / numBins);
                    for (let b = 0; b < numBins; b++) {
                        hist[b] += addPerBin;
                    }

                    let sum = 0;
                    const tileOffset = (ty * tilesX + tx) * numBins;
                    for (let b = 0; b < numBins; b++) {
                        sum += hist[b];
                        cdf[tileOffset + b] = (sum / numPixels) * 255;
                    }
                }
            }

            const outImgData = ctx.createImageData(w, h);
            const out = outImgData.data;

            for (let y = 0; y < h; y++) {
                const subY = (y - tileH / 2) / tileH;
                const ty1 = Math.max(0, Math.min(tilesY - 1, Math.floor(subY)));
                const ty2 = Math.max(0, Math.min(tilesY - 1, ty1 + 1));
                const dy = Math.max(0, Math.min(1, subY - ty1));

                for (let x = 0; x < w; x++) {
                    const subX = (x - tileW / 2) / tileW;
                    const tx1 = Math.max(0, Math.min(tilesX - 1, Math.floor(subX)));
                    const tx2 = Math.max(0, Math.min(tilesX - 1, tx1 + 1));
                    const dx = Math.max(0, Math.min(1, subX - tx1));

                    const pixIdx = y * w + x;
                    const val = Math.min(255, Math.max(0, Math.round(Y[pixIdx])));

                    const c11 = cdf[(ty1 * tilesX + tx1) * numBins + val];
                    const c21 = cdf[(ty1 * tilesX + tx2) * numBins + val];
                    const c12 = cdf[(ty2 * tilesX + tx1) * numBins + val];
                    const c22 = cdf[(ty2 * tilesX + tx2) * numBins + val];

                    const newY = (1 - dy) * ((1 - dx) * c11 + dx * c21) + dy * ((1 - dx) * c12 + dx * c22);
                    const oldY = Y[pixIdx] || 1;
                    const ratio = newY / oldY;

                    const p4 = pixIdx * 4;
                    out[p4] = Math.min(255, Math.max(0, data[p4] * ratio));
                    out[p4 + 1] = Math.min(255, Math.max(0, data[p4 + 1] * ratio));
                    out[p4 + 2] = Math.min(255, Math.max(0, data[p4 + 2] * ratio));
                    out[p4 + 3] = 255;
                }
            }

            const pCtx = this.procCanvas.getContext('2d');
            pCtx.putImageData(outImgData, 0, 0);
            this.renderOutput();
        },

        // === 5. SAUVOLA ADAPTIVE BINARIZATION ===
        applySauvola: function (windowSize = 25, k = 0.22, R = 128) {
            const ctx = this.rawCanvas.getContext('2d');
            const imgData = ctx.getImageData(0, 0, this.rawCanvas.width, this.rawCanvas.height);
            const data = imgData.data;
            const w = this.rawCanvas.width;
            const h = this.rawCanvas.height;

            const gray = new Float32Array(w * h);
            for (let i = 0, j = 0; i < data.length; i += 4, j++) {
                gray[j] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            }

            const intImg = new Float64Array((w + 1) * (h + 1));
            const intImgSq = new Float64Array((w + 1) * (h + 1));

            for (let y = 0; y < h; y++) {
                let sum = 0, sumSq = 0;
                const rowOffset = (y + 1) * (w + 1);
                const prevRowOffset = y * (w + 1);
                for (let x = 0; x < w; x++) {
                    const val = gray[y * w + x];
                    sum += val;
                    sumSq += val * val;
                    intImg[rowOffset + x + 1] = intImg[prevRowOffset + x + 1] + sum;
                    intImgSq[rowOffset + x + 1] = intImgSq[prevRowOffset + x + 1] + sumSq;
                }
            }

            const halfW = Math.floor(windowSize / 2);
            const outImgData = ctx.createImageData(w, h);
            const out = outImgData.data;

            for (let y = 0; y < h; y++) {
                const y1 = Math.max(0, y - halfW);
                const y2 = Math.min(h, y + halfW + 1);

                for (let x = 0; x < w; x++) {
                    const x1 = Math.max(0, x - halfW);
                    const x2 = Math.min(w, x + halfW + 1);
                    const count = (x2 - x1) * (y2 - y1);

                    const A = y1 * (w + 1) + x1;
                    const B = y1 * (w + 1) + x2;
                    const C = y2 * (w + 1) + x1;
                    const D = y2 * (w + 1) + x2;

                    const sum = intImg[D] - intImg[B] - intImg[C] + intImg[A];
                    const sumSq = intImgSq[D] - intImgSq[B] - intImgSq[C] + intImgSq[A];

                    const mean = sum / count;
                    const variance = Math.max(0, (sumSq / count) - (mean * mean));
                    const stdDev = Math.sqrt(variance);

                    const threshold = mean * (1.0 + k * ((stdDev / R) - 1.0));
                    const isInk = gray[y * w + x] <= threshold;
                    const p4 = (y * w + x) * 4;

                    if (isInk) {
                        out[p4] = 20;
                        out[p4 + 1] = 16;
                        out[p4 + 2] = 12;
                    } else {
                        out[p4] = 246;
                        out[p4 + 1] = 244;
                        out[p4 + 2] = 236;
                    }
                    out[p4 + 3] = 255;
                }
            }

            const pCtx = this.procCanvas.getContext('2d');
            pCtx.putImageData(outImgData, 0, 0);
            this.renderOutput();
        },

        // === 6. SPECTRAL DECONVOLUTION ===
        applySpectralDeconvolution: function (channel = 'ink_only') {
            const ctx = this.rawCanvas.getContext('2d');
            const imgData = ctx.getImageData(0, 0, this.rawCanvas.width, this.rawCanvas.height);
            const data = imgData.data;
            const w = this.rawCanvas.width;
            const h = this.rawCanvas.height;

            const outImgData = ctx.createImageData(w, h);
            const out = outImgData.data;

            const vInk = [0.55, 0.65, 0.52];
            const vGreen = [0.78, 0.22, 0.58];
            const vVellum = [0.28, 0.44, 0.85];

            for (let i = 0; i < data.length; i += 4) {
                const r = Math.max(1, data[i]);
                const g = Math.max(1, data[i + 1]);
                const b = Math.max(1, data[i + 2]);

                const odR = -Math.log10(r / 255.0);
                const odG = -Math.log10(g / 255.0);
                const odB = -Math.log10(b / 255.0);

                const inkOD = odR * vInk[0] + odG * vInk[1] + odB * vInk[2];
                const greenOD = odR * vGreen[0] + odG * vGreen[1] + odB * vGreen[2];
                const vellumOD = odR * vVellum[0] + odG * vVellum[1] + odB * vVellum[2];

                if (channel === 'ink_only') {
                    const pureInk = Math.max(0, inkOD - 0.45 * greenOD - 0.25 * vellumOD);
                    const val = Math.min(255, Math.max(0, Math.round(255 * Math.pow(10, -pureInk * 2.8))));
                    out[i] = val;
                    out[i + 1] = Math.round(val * 0.96);
                    out[i + 2] = Math.round(val * 0.90);
                } else if (channel === 'bleed_cancel') {
                    const density = (inkOD > 0.35) ? inkOD * 1.5 : (inkOD * 0.3);
                    const val = Math.min(255, Math.max(0, Math.round(255 * Math.pow(10, -density))));
                    out[i] = val;
                    out[i + 1] = Math.round(val * 0.98);
                    out[i + 2] = Math.round(val * 0.92);
                }
                out[i + 3] = 255;
            }

            const pCtx = this.procCanvas.getContext('2d');
            pCtx.putImageData(outImgData, 0, 0);
            this.renderOutput();
        },

        renderSplit: function () {
            if (!this.displayCanvas || !this.procCanvas.width) return;

            const w = this.displayCanvas.width;
            const h = this.displayCanvas.height;
            const dCtx = this.displayCanvas.getContext('2d');

            dCtx.clearRect(0, 0, w, h);

            if (this.splitActive) {
                const splitX = Math.round((this.splitPercent / 100) * w);

                dCtx.drawImage(
                    this.procCanvas,
                    splitX, 0, w - splitX, h,
                    splitX, 0, w - splitX, h
                );

                const splitBar = document.getElementById('forensic-split-bar');
                const img = this.imgElement;
                if (splitBar && img) {
                    splitBar.style.display = 'block';
                    const rect = img.getBoundingClientRect();
                    const wrapperRect = img.parentNode.getBoundingClientRect();
                    const leftOffset = (rect.left - wrapperRect.left) + (rect.width * (this.splitPercent / 100));
                    splitBar.style.left = leftOffset + 'px';
                }
            } else {
                dCtx.drawImage(this.procCanvas, 0, 0, w, h);
                const splitBar = document.getElementById('forensic-split-bar');
                if (splitBar) splitBar.style.display = 'none';
            }
        },

        _drawSourceIntoLoupe: function (lCtx, source, srcTotalW, srcTotalH, imgRect, relX, relY) {
            if (!source || !srcTotalW || !srcTotalH || !imgRect.width || !imgRect.height) return;

            const winW = (this.loupeSize / this.loupeZoom) * (srcTotalW / imgRect.width);
            const winH = (this.loupeSize / this.loupeZoom) * (srcTotalH / imgRect.height);
            const centerX = (relX / imgRect.width) * srcTotalW;
            const centerY = (relY / imgRect.height) * srcTotalH;

            const wantX = centerX - winW / 2;
            const wantY = centerY - winH / 2;

            const sx = Math.max(0, wantX);
            const sy = Math.max(0, wantY);
            const sx2 = Math.min(srcTotalW, wantX + winW);
            const sy2 = Math.min(srcTotalH, wantY + winH);
            const sw = sx2 - sx;
            const sh = sy2 - sy;

            if (sw <= 0 || sh <= 0) return;

            const dx = ((sx - wantX) / winW) * this.loupeSize;
            const dy = ((sy - wantY) / winH) * this.loupeSize;
            const dw = (sw / winW) * this.loupeSize;
            const dh = (sh / winH) * this.loupeSize;

            lCtx.drawImage(source, sx, sy, sw, sh, dx, dy, dw, dh);
        },

        updateLoupe: function () {
            const loupe = document.getElementById('forensic-loupe');
            if (!loupe || !this.loupeActive || !this.imgElement) {
                if (loupe) loupe.style.display = 'none';
                return;
            }

            const img = this.imgElement;
            const wrapper = img.parentNode;
            if (!wrapper) return;

            const imgRect = img.getBoundingClientRect();
            const wrapperRect = wrapper.getBoundingClientRect();
            if (imgRect.width <= 0 || imgRect.height <= 0) return;

            if (!this.hasPointerPos) {
                this.mouseX = (imgRect.left - wrapperRect.left) + imgRect.width * 0.5;
                this.mouseY = (imgRect.top - wrapperRect.top) + imgRect.height * 0.5;
            }

            loupe.style.display = 'block';
            loupe.style.left = (this.mouseX - this.loupeSize / 2) + 'px';
            loupe.style.top = (this.mouseY - this.loupeSize / 2) + 'px';

            const relX = this.mouseX - (imgRect.left - wrapperRect.left);
            const relY = this.mouseY - (imgRect.top - wrapperRect.top);

            const hasImgReady = Boolean(img.complete && (img.naturalWidth > 0 || img.clientWidth > 0));
            const rawSource = hasImgReady ? img : (this.rawCanvas.width > 0 ? this.rawCanvas : null);
            const rawW = img.naturalWidth || this.rawCanvas.width || Math.round(imgRect.width);
            const rawH = img.naturalHeight || this.rawCanvas.height || Math.round(imgRect.height);

            const hasProcessed = (this.activeMode !== 'raw') && !this.corsBlocked && this.procCanvas.width > 0 && this.procCanvas.height > 0;

            if (this.loupeCanvas.width !== this.loupeSize || this.loupeCanvas.height !== this.loupeSize) {
                this.loupeCanvas.width = this.loupeSize;
                this.loupeCanvas.height = this.loupeSize;
            }
            const lCtx = this.loupeCanvas.getContext('2d');
            lCtx.fillStyle = '#14110e';
            lCtx.fillRect(0, 0, this.loupeSize, this.loupeSize);
            lCtx.imageSmoothingEnabled = true;
            lCtx.imageSmoothingQuality = 'high';

            let modeTag = 'RAW';
            if (!hasProcessed) {
                if (rawSource) {
                    this._drawSourceIntoLoupe(lCtx, rawSource, rawW, rawH, imgRect, relX, relY);
                }
            } else if (this.splitActive) {
                const splitRelX = imgRect.width * (this.splitPercent / 100);
                const loupeSplitX = (this.loupeSize * 0.5) + (splitRelX - relX) * this.loupeZoom;
                if (loupeSplitX >= this.loupeSize) {
                    if (rawSource) {
                        this._drawSourceIntoLoupe(lCtx, rawSource, rawW, rawH, imgRect, relX, relY);
                    }
                    modeTag = 'RAW';
                } else if (loupeSplitX <= 0) {
                    this._drawSourceIntoLoupe(lCtx, this.procCanvas, this.procCanvas.width, this.procCanvas.height, imgRect, relX, relY);
                    modeTag = this.activeMode.toUpperCase();
                } else {
                    if (rawSource) {
                        lCtx.save();
                        lCtx.beginPath();
                        lCtx.rect(0, 0, loupeSplitX, this.loupeSize);
                        lCtx.clip();
                        this._drawSourceIntoLoupe(lCtx, rawSource, rawW, rawH, imgRect, relX, relY);
                        lCtx.restore();
                    }
                    lCtx.save();
                    lCtx.beginPath();
                    lCtx.rect(loupeSplitX, 0, this.loupeSize - loupeSplitX, this.loupeSize);
                    lCtx.clip();
                    this._drawSourceIntoLoupe(lCtx, this.procCanvas, this.procCanvas.width, this.procCanvas.height, imgRect, relX, relY);
                    lCtx.restore();

                    lCtx.strokeStyle = '#d4af37';
                    lCtx.lineWidth = 1.5;
                    lCtx.beginPath();
                    lCtx.moveTo(loupeSplitX, 0);
                    lCtx.lineTo(loupeSplitX, this.loupeSize);
                    lCtx.stroke();
                    modeTag = 'RAW|' + this.activeMode.toUpperCase();
                }
            } else {
                this._drawSourceIntoLoupe(lCtx, this.procCanvas, this.procCanvas.width, this.procCanvas.height, imgRect, relX, relY);
                modeTag = this.activeMode.toUpperCase();
            }

            const origX = Math.max(0, Math.min(rawW, Math.round((relX / imgRect.width) * rawW)));
            const origY = Math.max(0, Math.min(rawH, Math.round((relY / imgRect.height) * rawH)));
            const coords = document.getElementById('loupe-coords');
            if (coords) {
                coords.textContent = `X:${origX} Y:${origY} | ${this.loupeZoom.toFixed(1)}x ${modeTag}`;
            }
        },

        renderOutput: function () {
            this.renderSplit();
            if (this.loupeActive) {
                this.updateLoupe();
            }
        },

        setMode: function (modeName) {
            this.activeMode = modeName;
            this.rakingLightActive = (modeName === 'raking_light');

            if (modeName === 'raw') {
                this.splitActive = false;
                if (this.displayCanvas) {
                    const dCtx = this.displayCanvas.getContext('2d');
                    dCtx.clearRect(0, 0, this.displayCanvas.width, this.displayCanvas.height);
                }
                const sBar = document.getElementById('forensic-split-bar');
                if (sBar) sBar.style.display = 'none';
                this.loadCurrentFolioImage();
                if (this.loupeActive) {
                    this.updateLoupe();
                }
                return;
            }

            this.loadCurrentFolioImage(() => {
                switch (modeName) {
                    case 'd_stretch':
                        this.splitActive = true;
                        this.applyDStretch();
                        break;
                    case 'raking_light':
                        this.splitActive = false;
                        this.renderRakingLight();
                        break;
                    case 'ink_heatmap':
                        this.splitActive = true;
                        this.applyInkHeatmap();
                        break;
                    case 'clahe':
                        this.splitActive = true;
                        this.applyCLAHE(8, 8, 2.8);
                        break;
                    case 'sauvola':
                        this.splitActive = true;
                        this.applySauvola(25, 0.22, 128);
                        break;
                    case 'ink_peel':
                        this.splitActive = true;
                        this.applySpectralDeconvolution('ink_only');
                        break;
                    case 'bleed_cancel':
                        this.splitActive = true;
                        this.applySpectralDeconvolution('bleed_cancel');
                        break;
                    default:
                        this.applyCLAHE(8, 8, 2.5);
                }
            });
        },

        toggleLoupe: function () {
            this.loupeActive = !this.loupeActive;
            const wrapper = document.getElementById('forensic-display-wrapper');
            if (wrapper) {
                wrapper.style.cursor = this.loupeActive ? 'crosshair' : '';
            }
            const loupe = document.getElementById('forensic-loupe');
            if (loupe) {
                loupe.style.display = this.loupeActive ? 'block' : 'none';
            }
            if (this.loupeActive) {
                this.updateLoupe();
            }
            return this.loupeActive;
        },

        exportPNG: function () {
            const srcCanvas = (this.activeMode === 'raw' && this.rawCanvas.width > 0) ? this.rawCanvas : this.procCanvas;
            if (!srcCanvas || !srcCanvas.width) return;
            const link = document.createElement('a');
            link.download = `voynich_forensic_${this.activeMode}_${Date.now()}.png`;
            link.href = srcCanvas.toDataURL('image/png');
            link.click();
        }
    };

    global.ForensicEngine = ForensicEngine;

})(window);
