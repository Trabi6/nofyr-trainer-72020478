/* Zentrale Versionsangabe – bei jeder Änderung hier Version und Stichpunkte anpassen. */
var NOFYR_VERSION = "v1.9.13";
var NOFYR_CHANGES = [
    "Tapeband-Übersicht: Zeichnungen unverzerrt und mit mehr Zeilenhöhe",
    "Lesbare Zeitstempel und horizontales Scrollen innerhalb der Zeile; Zoom bleibt unverändert"
];
var NOFYR_TESTSTAND = [
    { title: "Bisherige Änderungen ab v1.9", items: [
        "v1.9-Baseline: Saubere Ausgangsbasis mit bestehendem Einsatzablauf, Timer, Funk, Spracherkennung und Szenarien.",
        "Bereich B – Atemfrequenz-Zählung (Mini-Prompt 1): 10s/15s/30s-Buttons, Stopp-Option, vergrößerte Thorax-Animation im B-Bereich sowie priorisierter Sprach-Abbruch und Zahlenübernahme („Ich habe … gezählt“).",
        "Bereich A – Manueller Abschluss (Mini-Prompt 2): Button „A unter Kontrolle“ in der Taschenkarte inkl. akustischer Buddy-Bestätigung (im Testbetrieb).",
        "Weißes Tapeband: vertikale xABCDE-Vorlage mit drei einzelnen Zeilen pro Buchstabe, Tap-to-Zoom-Fingerzeichnung ohne OCR, anhängbaren/ersetzbaren Zeitstempeln, direkter Einblendung bei der RTW-Übergabe sowie unverzerrter Übersicht mit mehr Zeilenhöhe und horizontalem Scrollen.",
        "Button-Layout: „Tape“-Button sauber unterhalb der Übergabe-Aktionen platziert, damit Beschriftungen wie „Einsatzübernahme“ und „Übergabe an den RTW“ nicht gequetscht werden.",
        "Changelog & Teststand-Info: Übersichtliche Historie und Fokus für Tester."
    ] },
    { title: "Aktueller Fokus für Tester", items: [
        "Atemzählung in Bereich B, „A unter Kontrolle“-Button und weißes Tapeband (inkl. Zeilen-Zeitstempel und Übersicht) im Praxistest prüfen.",
        "Einschätzen, ob eine Tapeband-Einblendung im Debriefing sinnvoll ist oder eher unnötige Komplexität bringt.",
        "Weiterhin im Blick: Spracherkennung (mit/ohne Headset), Funkdisziplin und Szenarien."
    ] },
    { title: "Fahrplan / Nächste Schritte", items: [
        "Feedback aus der Testrunde auswerten und ggf. Debriefing-Ansicht prüfen.",
        "Beschreibbare Patientenkarte (Button neben „Tape“) als weitere Dokumentationsoption umsetzen.",
        "Weitere Bugfixes, Szenario-Varianten und Offline-Fähigkeit (PWA)."
    ] }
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
            '#versionInfo ul{margin:8px 0 0;padding:10px 10px 10px 26px;background:var(--card,#0b0f17);border:1px solid var(--border,#1b2434);border-radius:8px;color:var(--text,#f1f5f9);line-height:1.5}' +
            '#teststandToggle{display:block;margin:10px auto 0;padding:7px 12px;font-size:12px;min-height:36px;color:var(--muted,#7c8ba1);box-shadow:none}' +
            '#teststandPanel{margin:12px 0 0;padding:14px;background:var(--card,#0b0f17);border:1px solid var(--border,#1b2434);border-radius:10px;color:var(--text,#f1f5f9);font-size:13px;line-height:1.5;text-align:left}' +
            '#teststandPanel[hidden]{display:none}' +
            '#teststandPanel h2{margin:0 0 10px;font-size:15px}#teststandPanel h3{margin:10px 0 4px;font-size:13px}' +
            '#teststandPanel ul{margin:4px 0;padding-left:20px}#teststandPanel li{margin:4px 0}' +
            '#teststandPanel p{margin:10px 0;color:var(--muted,#7c8ba1)}#teststandClose{padding:7px 12px;font-size:12px;min-height:36px}';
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
        var toggle = document.createElement('button');
        toggle.id = 'teststandToggle';
        toggle.type = 'button';
        toggle.className = 'secondary';
        toggle.textContent = 'Changelog / Teststand';
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-controls', 'teststandPanel');
        var panel = document.createElement('section');
        panel.id = 'teststandPanel';
        panel.hidden = true;
        panel.setAttribute('aria-labelledby', 'teststandTitle');
        var title = document.createElement('h2');
        title.id = 'teststandTitle';
        title.textContent = 'Änderungshistorie / Teststand · ' + NOFYR_VERSION;
        panel.appendChild(title);
        NOFYR_TESTSTAND.forEach(function (group) {
            var heading = document.createElement('h3');
            heading.textContent = group.title;
            panel.appendChild(heading);
            var list = document.createElement('ul');
            group.items.forEach(function (text) {
                var item = document.createElement('li');
                item.textContent = text;
                list.appendChild(item);
            });
            panel.appendChild(list);
        });
        var note = document.createElement('p');
        note.textContent = 'Diese Teststand-Anzeige ändert keine bestehende Einsatz-, Audio-, Mikrofon-/Spracherkennungs-, Timer-, Funk- oder Taschenkartenlogik. Das Training läuft beim Öffnen und Schließen unverändert weiter.';
        panel.appendChild(note);
        var close = document.createElement('button');
        close.id = 'teststandClose';
        close.type = 'button';
        close.className = 'secondary';
        close.textContent = 'Teststand schließen';
        panel.appendChild(close);
        toggle.addEventListener('click', function () {
            panel.hidden = !panel.hidden;
            toggle.setAttribute('aria-expanded', String(!panel.hidden));
        });
        close.addEventListener('click', function () {
            panel.hidden = true;
            toggle.setAttribute('aria-expanded', 'false');
            toggle.focus();
        });
        var footer = document.querySelector('.version-footer');
        if (footer) {
            footer.appendChild(toggle);
            footer.appendChild(panel);
        }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
