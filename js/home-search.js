(function () {
    "use strict";
    var input = document.getElementById('wk-home-search');
    var results = document.getElementById('wk-home-results');
    if (!input || !results) return;
    var indexPromise;
    function loadIndex() {
        if (!indexPromise) indexPromise = fetch('/Wiki/search.json').then(function (response) {
            if (!response.ok) throw new Error('Search index unavailable');
            return response.json();
        }).catch(function () { indexPromise = null; return []; });
        return indexPromise;
    }
    function clearResults() { results.replaceChildren(); results.hidden = true; }
    input.addEventListener('input', function () {
        var query = input.value.trim().toLowerCase();
        if (query.length < 2) { clearResults(); return; }
        loadIndex().then(function (pages) {
            if (input.value.trim().toLowerCase() !== query) return;
            var matches = pages.map(function (page) {
                var title = (page.title || '').toLowerCase();
                var body = (page.content || '').toLowerCase();
                var score = title === query ? 0 : title.indexOf(query) === 0 ? 1 : title.indexOf(query) >= 0 ? 2 : body.indexOf(query) >= 0 ? 3 : 99;
                return { page: page, score: score };
            }).filter(function (item) { return item.score < 99; })
              .sort(function (a,b) { return a.score - b.score || a.page.title.localeCompare(b.page.title); })
              .slice(0,10);
            results.replaceChildren();
            if (!matches.length) {
                var empty = document.createElement('div');
                empty.className = 'wk-home-no-results';
                empty.textContent = 'No matching pages found.';
                results.appendChild(empty);
            } else matches.forEach(function (item) {
                var link = document.createElement('a');
                link.className = 'wk-home-result';
                link.href = item.page.url;
                var title = document.createElement('strong');
                title.textContent = item.page.title;
                var excerpt = document.createElement('span');
                excerpt.textContent = (item.page.content || '').replace(/\s+/g,' ').trim().slice(0,150);
                link.appendChild(title); link.appendChild(excerpt); results.appendChild(link);
            });
            results.hidden = false;
        });
    });
    input.addEventListener('keydown', function (event) { if (event.key === 'Escape') clearResults(); });
    document.addEventListener('click', function (event) { if (!event.target.closest('.wk-home-search')) clearResults(); });
})();
