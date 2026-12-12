/* Isoliertes weißes Tapeband: keine Aufrufe in Trainer-, Audio- oder Einsatzlogik. */
(function () {
    'use strict';

    var SECTIONS = ['X', 'A', 'B', 'C', 'D', 'E'];
    var CANVAS_WIDTH = 1200;
    var CANVAS_HEIGHT = 500;
    var LINES_PER_SECTION = 3;
    var timestamps = {};
    var timeLabels = {};
    var editorTimes;
    var timeChoice;
    var sources = {};
    var thumbnails = {};
    var previewRatios = {};
    var sectionButtons = {};
    var hasInk = {};
    var activeSection = null;
    var drawing = false;
    var lastPoint = null;
    var previousOverflow = '';
    var overlay;
    var toggle;
    var compactView;
    var editorView;
    var editorHost;
    var editorTitle;
    var statusText;

    function element(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function context2d(canvas) {
        return canvas.getContext('2d');
    }

    function clearCanvas(canvas) {
        var ctx = context2d(canvas);
        if (!ctx) return;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    function updateThumbnail(section) {
        var thumbnail = thumbnails[section];
        var source = sources[section];
        if (!thumbnail || !source) return;
        var ctx = context2d(thumbnail);
        if (!ctx) return;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, thumbnail.width, thumbnail.height);
        ctx.drawImage(source, 0, 0, thumbnail.width, thumbnail.height);
        // Preserve the visible drawing proportions, including the existing mobile editor size.
        // Read before the editor canvas is detached; never resize or rotate that canvas.
        var rect = source.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) previewRatios[section] = rect.width / rect.height;
        var ratio = previewRatios[section] || source.width / source.height;
        var height = hasInk[section] ? 96 : 24;
        thumbnail.style.width = (height * ratio) + 'px';
        thumbnail.style.height = height + 'px';
        sectionButtons[section].classList.toggle('tape-section-filled', !!hasInk[section]);
        timeLabels[section].textContent = timestamps[section].join(' | ');
    }

    function pointFromEvent(canvas, event) {
        var rect = canvas.getBoundingClientRect();
        var width = rect.width || canvas.width;
        var height = rect.height || canvas.height;
        return {
            x: (event.clientX - rect.left) * canvas.width / width,
            y: (event.clientY - rect.top) * canvas.height / height
        };
    }

    function stopDrawing(event) {
        if (!drawing) return;
        drawing = false;
        lastPoint = null;
        if (event && event.pointerId !== undefined && event.currentTarget.hasPointerCapture &&
            event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
    }

    function attachDrawing(canvas, section) {
        canvas.addEventListener('pointerdown', function (event) {
            if (activeSection !== section || editorView.hidden) return;
            event.preventDefault();
            var ctx = context2d(canvas);
            if (!ctx) return;
            drawing = true;
            hasInk[section] = true;
            lastPoint = pointFromEvent(canvas, event);
            if (canvas.setPointerCapture && event.pointerId !== undefined) {
                canvas.setPointerCapture(event.pointerId);
            }
            ctx.fillStyle = '#111111';
            ctx.beginPath();
            ctx.arc(lastPoint.x, lastPoint.y, 3.5, 0, Math.PI * 2);
            ctx.fill();
        });
        canvas.addEventListener('pointermove', function (event) {
            if (!drawing || activeSection !== section || !lastPoint) return;
            event.preventDefault();
            var ctx = context2d(canvas);
            if (!ctx) return;
            var point = pointFromEvent(canvas, event);
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 7;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(lastPoint.x, lastPoint.y);
            ctx.lineTo(point.x, point.y);
            ctx.stroke();
            lastPoint = point;
        });
        canvas.addEventListener('pointerup', stopDrawing);
        canvas.addEventListener('pointercancel', stopDrawing);
        canvas.addEventListener('lostpointercapture', stopDrawing);
    }

    function showCompact(focusSection) {
        if (activeSection) updateThumbnail(activeSection);
        drawing = false;
        lastPoint = null;
        editorView.hidden = true;
        compactView.hidden = false;
        editorHost.replaceChildren();
        var section = focusSection || activeSection;
        activeSection = null;
        if (section && sectionButtons[section]) {
            sectionButtons[section].focus({ preventScroll: true });
        }
    }

    function openSection(section) {
        if (!sources[section]) return;
        activeSection = section;
        compactView.hidden = true;
        editorView.hidden = false;
        editorTitle.textContent = lineLabel(section) + ' · Freihandnotiz';
        updateTimeControls();
        editorHost.replaceChildren(sources[section]);
        statusText.textContent = 'Schwarzer Stift. Ziehen mit Finger, Maus oder Stift; keine Texterkennung.';
    }

    function openTape() {
        if (!overlay.hidden) return;
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        overlay.hidden = false;
        toggle.setAttribute('aria-expanded', 'true');
        showCompact();
        document.getElementById('tapeClose').focus({ preventScroll: true });
    }

    function closeTape() {
        if (overlay.hidden) return;
        showCompact();
        overlay.hidden = true;
        document.body.style.overflow = previousOverflow;
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus({ preventScroll: true });
    }

    function lineLabel(key) {
        return key.charAt(0) + ' · Zeile ' + key.slice(1);
    }

    function updateTimeControls() {
        var times = timestamps[activeSection] || [];
        editorTimes.textContent = times.length ? times.join(' | ') : 'Noch kein Zeitstempel';
        timeChoice.replaceChildren();
        times.forEach(function (time, index) {
            var option = element('option', '', (index + 1) + '. · ' + time);
            option.value = String(index);
            timeChoice.appendChild(option);
        });
        timeChoice.disabled = !times.length;
        document.getElementById('tapeReplaceTime').disabled = !times.length;
    }

    function stampTime(replace) {
        if (!activeSection) return;
        var now = new Date();
        var time = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
        var times = timestamps[activeSection];
        if (replace) {
            var index = Number(timeChoice.value);
            if (!times.length || !Number.isInteger(index) || index < 0 || index >= times.length) return;
            times[index] = time;
        } else {
            times.push(time);
        }
        updateTimeControls();
        statusText.textContent = 'Uhrzeit ' + time + ' in ' + lineLabel(activeSection) + (replace ? ' ersetzt.' : ' angehängt.');
    }

    function clearActive() {
        if (!activeSection) return;
        clearCanvas(sources[activeSection]);
        hasInk[activeSection] = false;
        timestamps[activeSection] = [];
        updateTimeControls();
        statusText.textContent = 'Nur ' + lineLabel(activeSection) + ' wurde geleert.';
    }

    function addStyles() {
        var style = element('style');
        style.id = 'tapeStyles';
        style.textContent =
            '#mainControls.tape-main-controls{grid-template-columns:repeat(2,minmax(0,1fr))}' +
            '#mainControls.tape-main-controls>button{min-width:0;white-space:normal;overflow-wrap:normal;line-height:1.35;padding:12px 8px;min-height:54px}' +
            '#mainControls #tapeToggle{grid-column:1/-1;min-height:44px}' +
            '#handoverTapeBtn{display:block;width:100%;margin:0 0 8px}' +
            '.tape-overlay[hidden],.tape-view[hidden]{display:none!important}' +
            '.tape-overlay{position:fixed;inset:0;z-index:220;background:rgba(2,4,8,.94);padding:12px;display:flex;align-items:center;justify-content:center}' +
            '.tape-panel{width:min(980px,100%);max-height:calc(100dvh - 24px);overflow:auto;background:var(--card,#0b0f17);border:1px solid var(--border,#1b2434);border-radius:12px;padding:14px;box-shadow:0 16px 48px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:12px}' +
            '.tape-header{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--border,#1b2434);padding-bottom:10px}' +
            '.tape-header h2{margin:0;font-size:1.1rem;color:var(--text,#f1f5f9)}' +
            '.tape-close{margin:0;padding:7px 12px;min-height:40px}' +
            '.tape-help{margin:0;color:var(--muted,#7c8ba1);font-size:.84rem;line-height:1.4}' +
            '.tape-band{display:flex;flex-direction:column;background:#fff;border:2px solid #cbd5e1;border-radius:6px;overflow:hidden;margin-top:10px}' +
            '.tape-section{display:grid;grid-template-columns:38px minmax(0,1fr);border-bottom:2px solid #94a3b8}' +
            '.tape-section:last-child{border-bottom:0}' +
            '.tape-section-label{display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:900;color:#111827;border-right:1px solid #94a3b8;background:#f8fafc}' +
            '.tape-line{display:grid;grid-template-columns:18px minmax(0,1fr);align-items:center;gap:4px;width:100%;min-width:0;margin:0;padding:2px 6px;background:#fff;color:#111827;border:0;border-bottom:1px solid #cbd5e1;border-radius:0;box-shadow:none;text-align:left;min-height:38px}' +
            '.tape-line:last-child{border-bottom:0}.tape-line:active{transform:none;background:#f1f5f9}' +
            '.tape-line:focus-visible{outline:3px solid var(--blue,#60a5fa);outline-offset:-3px}' +
            '.tape-lines{min-width:0}.tape-line-number{font-size:.65rem;color:#64748b}.tape-line-content{display:block;min-width:0;overflow-x:auto;overscroll-behavior-x:contain;touch-action:pan-x pan-y}' +
            '.tape-thumb{display:block;max-width:none;background:#fff;pointer-events:none}' +
            '.tape-line-times{display:block;width:max-content;min-height:0;color:#111827;font:13px monospace;white-space:nowrap;line-height:1.5}' +
            '.tape-editor-times{color:#111827;background:#fff;padding:8px;border-radius:5px;font:14px monospace;overflow-wrap:anywhere}' +
            '.tape-time-controls{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.tape-time-controls label{grid-column:1/-1;font-size:.8rem;color:var(--text,#f1f5f9)}' +
            '.tape-time-controls select{width:100%;margin-top:4px;min-height:40px}.tape-time-controls button{margin:0;min-width:0;white-space:normal;padding:8px;font-size:.85rem}' +
            '.tape-atmist{color:var(--muted,#7c8ba1);font-size:.8rem;line-height:1.5}' +
            '.tape-atmist summary{cursor:pointer;color:var(--blue,#60a5fa)}' +
            '.tape-atmist p{margin:7px 0 0}' +
            '.tape-editor{min-height:0;flex:1}' +
            '.tape-editor-heading{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap}' +
            '.tape-editor-heading h3{margin:0;color:var(--text,#f1f5f9);font-size:1.05rem}' +
            '.tape-editor-heading span{font-size:.75rem;color:var(--muted,#7c8ba1)}' +
            '.tape-editor-host{background:#fff;border:3px solid #cbd5e1;border-radius:6px;overflow:hidden;line-height:0}' +
            '.tape-editor-canvas{display:block;width:100%;height:auto;aspect-ratio:12/5;background:#fff;touch-action:none;cursor:crosshair}' +
            '.tape-controls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}' +
            '.tape-controls button{margin:0;min-height:46px;padding:9px}' +
            '.tape-status{min-height:1.4em;margin:0;color:var(--muted,#7c8ba1);font-size:.78rem;line-height:1.4}' +
            '@media(max-width:560px){.tape-overlay{padding:7px}.tape-panel{max-height:calc(100dvh - 14px);padding:10px;gap:9px}.tape-header h2{font-size:.95rem}.tape-editor-canvas{height:40dvh;aspect-ratio:auto}.tape-controls{gap:6px}.tape-controls button{font-size:.85rem;padding:8px 5px}}';
        document.head.appendChild(style);
    }

    function buildLine(section, number, host) {
        var key = section + number;
        var button = element('button', 'tape-line');
        button.type = 'button';
        button.id = 'tapeLine' + key;
        button.setAttribute('aria-label', lineLabel(key) + ' vergrößern');
        button.appendChild(element('span', 'tape-line-number', String(number)));
        var content = element('span', 'tape-line-content');
        var thumbnail = document.createElement('canvas');
        thumbnail.className = 'tape-thumb';
        thumbnail.width = 480;
        thumbnail.height = 200;
        thumbnail.setAttribute('aria-hidden', 'true');
        content.appendChild(thumbnail);
        var times = element('span', 'tape-line-times');
        content.appendChild(times);
        button.appendChild(content);
        button.addEventListener('click', function () { openSection(key); });
        thumbnails[key] = thumbnail;
        sectionButtons[key] = button;
        timeLabels[key] = times;
        timestamps[key] = [];
        host.appendChild(button);
        var source = document.createElement('canvas');
        source.width = CANVAS_WIDTH;
        source.height = CANVAS_HEIGHT;
        source.className = 'tape-editor-canvas';
        source.id = 'tapeCanvas' + key;
        source.setAttribute('role', 'img');
        source.setAttribute('aria-label', 'Freihand-Zeichenfläche ' + lineLabel(key));
        clearCanvas(source);
        attachDrawing(source, key);
        sources[key] = source;
        hasInk[key] = false;
        updateThumbnail(key);
    }

    function buildOverlay() {
        overlay = element('div', 'tape-overlay');
        overlay.id = 'tapeOverlay';
        overlay.hidden = true;
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', 'tapeTitle');

        var panel = element('section', 'tape-panel');
        var header = element('div', 'tape-header');
        header.appendChild(element('h2', '', 'Weißes Tapeband · xABCDE'));
        header.firstChild.id = 'tapeTitle';
        var close = element('button', 'secondary tape-close', 'Schließen');
        close.id = 'tapeClose';
        close.type = 'button';
        close.addEventListener('click', closeTape);
        header.appendChild(close);
        panel.appendChild(header);

        compactView = element('div', 'tape-view');
        compactView.id = 'tapeCompact';
        compactView.appendChild(element('p', 'tape-help', 'Eine Zeile antippen, mit dem Finger schreiben und mit „Fertig“ übernehmen. Zeiten pro Maßnahme anhängen oder gezielt ersetzen.'));
        var band = element('div', 'tape-band');
        band.id = 'tapeBand';
        band.setAttribute('role', 'group');
        band.setAttribute('aria-label', 'xABCDE-Tapeband');
        SECTIONS.forEach(function (section) {
            var group = element('div', 'tape-section');
            group.setAttribute('role', 'group');
            group.setAttribute('aria-label', section + '-Abschnitt');
            group.appendChild(element('span', 'tape-section-label', section));
            var lines = element('div', 'tape-lines');
            for (var number = 1; number <= LINES_PER_SECTION; number++) {
                buildLine(section, number, lines);
            }
            group.appendChild(lines);
            band.appendChild(group);
        });
        compactView.appendChild(band);
        var atmist = element('details', 'tape-atmist');
        atmist.appendChild(element('summary', '', 'ATMIST-Orientierung für die Übergabe'));
        atmist.appendChild(element('p', '', 'A – Alter · T – Zeitpunkt · M – Mechanismus · I – Verletzungen · S – Vitalzeichen · T – Behandlung. Das Tapeband dient als visuelle Ablesehilfe.'));
        compactView.appendChild(atmist);
        panel.appendChild(compactView);

        editorView = element('div', 'tape-view tape-editor');
        editorView.id = 'tapeEditor';
        editorView.hidden = true;
        var editorHeading = element('div', 'tape-editor-heading');
        editorTitle = element('h3', '', 'Freihandnotiz');
        editorHeading.appendChild(editorTitle);
        editorHeading.appendChild(element('span', '', 'Schwarzer Stift · keine Handschrifterkennung'));
        editorView.appendChild(editorHeading);
        editorHost = element('div', 'tape-editor-host');
        editorHost.id = 'tapeEditorHost';
        editorView.appendChild(editorHost);
        var controls = element('div', 'tape-controls');
        var done = element('button', 'success', 'Fertig');
        done.id = 'tapeDone';
        done.type = 'button';
        done.addEventListener('click', function () {
            var finished = activeSection;
            showCompact(finished);
            statusText.textContent = 'Notiz in ' + lineLabel(finished) + ' übernommen.';
        });
        var clear = element('button', 'secondary', 'Löschen');
        clear.id = 'tapeClear';
        clear.type = 'button';
        clear.addEventListener('click', clearActive);
        editorTimes = element('p', 'tape-editor-times');
        editorTimes.id = 'tapeEditorTimes';
        editorView.appendChild(editorTimes);
        var timeControls = element('div', 'tape-time-controls');
        var stamp = element('button', 'secondary', 'Uhrzeit anhängen');
        stamp.id = 'tapeStamp';
        stamp.type = 'button';
        stamp.addEventListener('click', function () { stampTime(false); });
        var replace = element('button', 'secondary', 'Zeitstempel ersetzen');
        replace.id = 'tapeReplaceTime';
        replace.type = 'button';
        replace.addEventListener('click', function () { stampTime(true); });
        var choiceLabel = element('label', '', 'Zeitstempel zum Ersetzen');
        timeChoice = element('select');
        timeChoice.id = 'tapeTimeChoice';
        choiceLabel.htmlFor = timeChoice.id;
        choiceLabel.appendChild(timeChoice);
        timeControls.appendChild(stamp);
        timeControls.appendChild(replace);
        timeControls.appendChild(choiceLabel);
        editorView.appendChild(timeControls);
        controls.appendChild(done);
        controls.appendChild(clear);
        editorView.appendChild(controls);
        panel.appendChild(editorView);

        statusText = element('p', 'tape-status');
        statusText.id = 'tapeStatus';
        statusText.setAttribute('role', 'status');
        statusText.setAttribute('aria-live', 'polite');
        panel.appendChild(statusText);
        overlay.appendChild(panel);
        document.body.appendChild(overlay);
        overlay.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeTape();
            }
        });
    }

    function init() {
        if (document.getElementById('tapeOverlay')) return;
        var controls = document.getElementById('mainControls');
        if (!controls) return;
        addStyles();
        controls.classList.add('tape-main-controls');
        toggle = element('button', 'secondary', 'Tape');
        toggle.id = 'tapeToggle';
        toggle.type = 'button';
        toggle.setAttribute('aria-haspopup', 'dialog');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-controls', 'tapeOverlay');
        toggle.addEventListener('click', function () {
            if (overlay.hidden) openTape(); else closeTape();
        });
        controls.appendChild(toggle);
        buildOverlay();

        var handoverText = document.getElementById('handoverLiveText');
        if (handoverText && handoverText.parentNode) {
            var handoverButton = element('button', 'secondary', 'Tapeband zur Übergabe');
            handoverButton.id = 'handoverTapeBtn';
            handoverButton.type = 'button';
            handoverButton.setAttribute('aria-haspopup', 'dialog');
            handoverButton.addEventListener('click', openTape);
            handoverText.parentNode.insertBefore(handoverButton, handoverText.nextSibling);
        }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
