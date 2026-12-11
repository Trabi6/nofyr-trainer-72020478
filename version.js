/* Zentrale Versionsangabe – bei jeder Änderung hier Version und Stichpunkte anpassen. */
var NOFYR_VERSION = "v1.9.4";
var NOFYR_CHANGES = [
    "Buddy erkennt „ich suche“ und „ich untersuche“ nach der Frage nach weiteren Blutungen",
    "Keine wiederholte Hals-Rückfrage nach Hands on Red und Druckverband",
    "Blutdruckmessung nennt ausschließlich den Wert in mmHg",
    "Einsatzprotokoll mit eigener Überschrift und abgesetztem Kästchen"
];
(function () {
    function init() {
        document.querySelectorAll("[data-current-version]").forEach(function(el) { el.textContent = NOFYR_VERSION; });
        var header = document.querySelector('header');
        if (!header || document.getElementById('versionInfo')) return;
        var st = document.createElement('style');
        st.textContent = '#versionInfo{margin:6px 0 10px;font-size:12px;color:var(--muted,#7c8ba1)}' +
            '#versionInfo summary{cursor:pointer;list-style:none;display:inline-flex;gap:8px;align-items:center}' +
            '#versionInfo summary::-webkit-details-marker{display:none}' +
            '#versionInfo .vbadge{border:1px solid var(--border,#1b2434);border-radius:999px;padding:2px 8px;color:var(--text,#f1f5f9);font-weight:600}' +
            '#versionInfo ul{margin:8px 0 0;padding:10px 10px 10px 26px;background:var(--card,#0b0f17);border:1px solid var(--border,#1b2434);border-radius:8px;color:var(--text,#f1f5f9);line-height:1.5}';
        document.head.appendChild(st);
        var d = document.createElement('details');
        d.id = 'versionInfo';
        var s = document.createElement('summary');
        s.innerHTML = '<span class="vbadge"></span><span class="vtitle"></span>';
        s.firstChild.textContent = NOFYR_VERSION;
        s.lastChild.textContent = 'Was ist neu in ' + NOFYR_VERSION + '?';
        var ul = document.createElement('ul');
        NOFYR_CHANGES.forEach(function (c) { var li = document.createElement('li'); li.textContent = c; ul.appendChild(li); });
        d.appendChild(s); d.appendChild(ul);
        header.parentNode.insertBefore(d, header.nextSibling);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
