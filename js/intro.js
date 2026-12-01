/* THE MECHANICAL VOYNICH - SECTION 0: INTRODUCTION & CITATION HELPER */
(function () {
    'use strict';

    var CITATIONS = {
        apa: 'Casey, Tammy Lou. (2026). The Mechanical Voynich: Beinecke MS 408 Digital Critical Edition & Paleobotanical Concordance. Independent Codicological Research. https://voynich.ozark-oracle.com',
        bibtex: [
            '@misc{casey2026mechanicalvoynich,',
            '  author = {Casey, Tammy Lou},',
            '  title = {The Mechanical Voynich: Beinecke MS 408 Digital Critical Edition},',
            '  year = {2026},',
            '  howpublished = {https://voynich.ozark-oracle.com}',
            '}'
        ].join('\n'),
        chicago: 'Casey, Tammy Lou. "The Mechanical Voynich: Beinecke MS 408 Digital Critical Edition & Paleobotanical Concordance." Independent Codicological Research, 2026. https://voynich.ozark-oracle.com.'
    };

    function initIntroPage() {
        var box = document.getElementById('introCitationBox');
        var tabs = document.querySelectorAll('.intro-cite-tab');
        var copyBtn = document.getElementById('introCopyCiteBtn');
        var statusEl = document.getElementById('introCopyStatus');
        if (!box) return;

        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                var fmt = tab.getAttribute('data-cite-fmt') || 'apa';
                tabs.forEach(function (t) {
                    t.classList.toggle('active', t === tab);
                });
                box.textContent = CITATIONS[fmt] || CITATIONS.apa;
                if (statusEl) statusEl.textContent = '';
            });
        });

        if (copyBtn) {
            copyBtn.addEventListener('click', function () {
                var txt = box.textContent || CITATIONS.apa;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(txt).then(function () {
                        if (statusEl) statusEl.textContent = 'Citation copied.';
                    }).catch(function () {
                        if (statusEl) statusEl.textContent = 'Select citation box to copy.';
                    });
                } else if (statusEl) {
                    statusEl.textContent = 'Select citation box to copy.';
                }
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initIntroPage);
    } else {
        initIntroPage();
    }
})();
