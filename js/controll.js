// Cards are normal links (crawlable, shareable). With JavaScript they open in a modal.
(function () {
    var modal = document.querySelector('.modal');
    if (!modal || !window.fetch || !window.history.pushState) return;

    var title = document.getElementById('modal-title');
    var content = modal.querySelector('.modal-content');
    var homeTitle = document.title;
    var opener = null;
    var current = 0;

    function show(url, heading) {
        var request = ++current;
        title.textContent = heading;
        content.textContent = 'Please wait…';
        modal.style.display = 'block';
        modal.scrollTop = 0;
        document.body.classList.add('modal-open');
        document.getElementById('close-modal').focus();

        fetch(url)
            .then(function (res) {
                if (!res.ok) throw new Error(res.status);
                return res.text();
            })
            .then(function (html) {
                if (request !== current) return;
                var doc = new DOMParser().parseFromString(html, 'text/html');
                var page = doc.getElementById('page-content');
                if (!page) throw new Error('no content');
                content.innerHTML = page.outerHTML;
                document.title = doc.title;
                content.querySelectorAll('video[autoplay]').forEach(function (v) {
                    v.muted = true;
                    v.play().catch(function () {});
                });
            })
            .catch(function () {
                if (request === current) window.location.assign(url);
            });
    }

    function hide() {
        current++;
        modal.style.display = 'none';
        content.textContent = '';
        document.body.classList.remove('modal-open');
        document.title = homeTitle;
        if (opener) opener.focus();
    }

    function close() {
        if (history.state && history.state.modal) history.back();
        else hide();
    }

    document.addEventListener('click', function (e) {
        var link = e.target.closest('a[data-modal]');
        if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (link.pathname === window.location.pathname) return;
        e.preventDefault();
        var heading = link.getAttribute('data-modal');
        if (!modal.contains(link)) opener = link;
        history.pushState({ modal: true, heading: heading }, '', link.href);
        show(link.href, heading);
    });

    document.getElementById('close-modal').addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.style.display === 'block') close();
    });
    window.addEventListener('popstate', function (e) {
        if (e.state && e.state.modal) show(window.location.href, e.state.heading);
        else if (modal.style.display === 'block') hide();
    });
})();
