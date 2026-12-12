
var statusText = document.getElementById('statusText');
var logBox = document.getElementById('logBox');
var micDot = document.getElementById('micDot');
var liveHeardBox = document.getElementById('liveHeardBox');

var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

// Presentation only: normalized recognition keys stay unchanged.
function formatTrainerText(text) {
    var words = {"jaehriger":"jähriger","buero":"büro","aengstlich":"ängstlich","aeussere":"äussere","fremdkoerper":"fremdkörper","saetzen":"sätzen","ruecken":"rücken","unauffaellig":"unauffällig","ueber":"über","fadenfoermig":"fadenförmig","verzoegert":"verzögert","kuehle":"kühle","verlaengert":"verlängert","drueckenden":"drückenden","ploetzlich":"plötzlich","uebelkeit":"übelkeit","unvertraeglichkeiten":"unverträglichkeiten","erhoehte":"erhöhte","broetchen":"brötchen","langjaehriger":"langjähriger","schaedel":"schädel","extremitaeten":"extremitäten","auffaellig":"auffällig","koerpertemperatur":"körpertemperatur","oberkoerper":"oberkörper","erhoeht":"erhöht","waermeerhalt":"wärmeerhalt","schuerfwunde":"schürfwunde","atemgeraeusch":"atemgeräusch","ausgepraegte":"ausgeprägte","fruehstueck":"frühstück","gestuerzt":"gestürzt","abgeschwaechter":"abgeschwächter","oberflaechliche":"oberflächliche","extremitaetenblutung":"extremitätenblutung","schlaefrig":"schläfrig","oeffnet":"öffnet","stoehnt":"stöhnt","kuehl":"kühl","verzoegerter":"verzögerter","kaeltegefuehl":"kältegefühl","blutverduenner":"blutverdünner","uebrige":"übrige","abdruecken":"abdrücken","waerme":"wärme","hypoglykaemie":"hypoglykämie","jaehrige":"jährige","ruetteln":"rütteln","faellt":"fällt","zurueck":"zurück","schnarchgeraeusche":"schnarchgeräusche","vesikulaeratmen":"vesikuläratmen","kraeftig":"kräftig","zurueckgekommen":"zurückgekommen","eingetruebt":"eingetrübt","koerperliche":"körperliche","koerper":"körper","guertel":"gürtel","ueberstrecken":"überstrecken","geroetet":"gerötet","geroeteter":"geröteter","gefaessweitstellung":"gefässweitstellung","klossgefuehl":"klossgefühl","regelmaessige":"regelmässige","stueck":"stück","fruehere":"frühere","hautroetung":"hautrötung","kuehlen":"kühlen","kueche":"küche","ploetzliche":"plötzliche","sprachstoerung":"sprachstörung","schwaeche":"schwäche","koerperhaelfte":"körperhälfte","unverstaendlich":"unverständlich","haengt":"hängt","unregelmaessig":"unregelmässig","haengender":"hängender","laehmung":"lähmung","koennen":"können","halbseitenschwaeche":"halbseitenschwäche","rueckenlage":"rückenlage","belueftet":"belüftet","laehmungen":"lähmungen","bewusstseinstruebung":"bewusstseinstrübung","medikamentenluecke":"medikamentenlücke","pruefen":"prüfen","ploetzlichem":"plötzlichem","aeusseren":"äusseren","traege":"träge","ploetzlicher":"plötzlicher","ankuendigung":"ankündigung","maennlich":"männlich","unverzueglicher":"unverzüglicher","fruehzeitige":"frühzeitige","zuegigen":"zügigen","oeffentlicher":"öffentlicher","unverzuegliche":"unverzügliche","lueckenlose":"lückenlose","uebergabe":"übergabe","kuechentisch":"küchentisch","saetze":"sätze","interkostalraeume":"interkostalräume","verlaengertes":"verlängertes","erschoepfung":"erschöpfung","regelmaessig":"regelmässig","fingernaegeln":"fingernägeln","gesprueht":"gesprüht","fuenfmal":"fünfmal","oberkoerperhochlagerung":"oberkörperhochlagerung","unterstuetzen":"unterstützen","zuegige":"zügige","hoehe":"höhe","schuerfwunden":"schürfwunden","haenden":"händen","stoehnend":"stöhnend","aeusserlich":"äusserlich","abgeschwaecht":"abgeschwächt","blaesse":"blässe","haende":"hände","verkuerzt":"verkürzt","haemorrhagischen":"hämorrhagischen","ganzkoerperimmobilisation":"ganzkörperimmobilisation","drueckt":"drückt","blutgetraenkt":"blutgetränkt","auskuehlung":"auskühlung","haelt":"hält","moeglich":"möglich","mehrminuetige":"mehrminütige","abwuerung":"abwürung","rueckfrage":"rückfrage","extremitaet":"extremität","playreadycue":"playreadycü","frequency":"freqüncy","setvalueattime":"setvalüattime","linearramptovalueattime":"linearramptovalüattime","exponentialramptovalueattime":"exponentialramptovalüattime","zufaellig":"zufällig","prioritaet":"priorität","compressioncontinued":"compressioncontinüd","drueck":"drück","druecken":"drücken","druckfortfuehrung":"druckfortführung","continue":"continü","druecke":"drücke","einsatzuebernahme":"einsatzübernahme","einsaetze":"einsätze","standardmaessig":"standardmässig","regulaere":"reguläre","faelle":"fälle","zufaelliger":"zufälliger","gewaehlte":"gewählte","requestwakelock":"reqüstwakelock","request":"reqüst","aedmode":"ädmode","aedfetchtimer":"ädfetchtimer","aedcycleinterval":"ädcycleinterval","aedcycleseconds":"ädcycleseconds","aedshockrecommended":"ädshockrecommended","aedshockcount":"ädshockcount","aedanalysiscount":"ädanalysiscount","schlaege":"schläge","pruefe":"prüfe","fuellbar":"füllbar","uebel":"übel","unvertraeglich":"unverträglich","blutverduenn":"blutverdünn","nuechtern":"nüchtern","waehrend":"während","ausloeser":"auslöser","uebergewicht":"übergewicht","familiaer":"familiär","haematom":"hämatom","schuerf":"schürf","auffaelligkeiten":"auffälligkeiten","saettigung":"sättigung","sauerstoffs":"saürstoffs","gleichmaessig":"gleichmässig","rasselgeraeusche":"rasselgeräusche","belueftung":"belüftung","laeuft":"läuft","tuer":"tür","ganzkoerpercheck":"ganzkörpercheck","ganzkoerper":"ganzkörper","ganzkoerperuntersuchung":"ganzkörperuntersuchung","playaedtone":"playädtone","resetaedstate":"resetädstate","aedbanner":"ädbanner","startaedcycletimer":"startädcycletimer","aedtitle":"ädtitle","aedsub":"ädsub","aedtimer":"ädtimer","naechste":"nächste","runvirtualaedanalysis":"runvirtualädanalysis","beruehren":"berühren","geraet":"gerät","laedt":"lädt","deliveraedshock":"deliverädshock","zaehle":"zähle","verfuegbar":"verfügbar","betraegt":"beträgt","unterstuetzt":"unterstützt","fuer":"für","ausgefuehrt":"ausgeführt","hoere":"höre","hoert":"hört","gehoert":"gehört","geprueften":"geprüften","schluesselbeins":"schlüsselbeins","unberuehrt":"unberührt","gezaehlt":"gezählt","tatsaechlich":"tatsächlich","uebernimm":"übernimm","abloesen":"ablösen","abloesung":"ablösung","bestaetigt":"bestätigt","uebernehme":"übernehme","uebernimmst":"übernimmst","drueckst":"drückst","ausloesen":"auslösen","fuehre":"führe","entbloessten":"entblössten","hoeren":"hören","bewusstseinspruefung":"bewusstseinsprüfung","atemzuege":"atemzüge","auszaehlen":"auszählen","hoerbar":"hörbar","zaehlen":"zählen","geprueft":"geprüft","fuehlen":"fühlen","pulsqualitaet":"pulsqualität","qualitaet":"qualität","sehstoerung":"sehstörung","laecheln":"lächeln","haendedruck":"händedruck","ausfaelle":"ausfälle","verstaendlich":"verständlich","unvertraeglichkeit":"unverträglichkeit","vollstaendiger":"vollständiger","vollstaendigen":"vollständigen","vollstaendig":"vollständig","pruef":"prüf","zuverlaessige":"zuverlässige","buelau":"bülau","durchgefuehrt":"durchgeführt","tuernik":"türnik","haemostyptikum":"hämostyptikum","eingefuehrt":"eingeführt","kuehlpack":"kühlpack","kuehlung":"kühlung","ueberwacht":"überwacht","abhoeren":"abhören","halbseitenlaehmung":"halbseitenlähmung","ueberhitzung":"überhitzung","gekuehlt":"gekühlt","tuecher":"tücher","weitergefuehrt":"weitergeführt","uebergabetext":"übergabetext","queryselector":"qüryselector","luecken":"lücken","schluesselmassnahmen":"schlüsselmassnahmen","uebergabepunkte":"übergabepunkte","oefter":"öfter","uebersteuert":"übersteuert"};
    return String(text).replace(/[A-Za-z]+/g, function(word) {
        var translated = words[word.toLowerCase()];
        if (!translated) return word;
        if (word === word.toUpperCase()) return translated.toUpperCase();
        return /^[A-Z]/.test(word) ? translated.charAt(0).toUpperCase() + translated.slice(1) : translated;
    });
}

var commPaused = false;
var lowConfidenceCount = 0;

// Beta-Test: Optionale gezielte Sachverhalts-Auswahl (Standard: "random")
var selectedScenarioId = "random";
var isTargetedTestRun = false;

// Blutungs-Tracking (X) + Buddy-Rueckfrage auf Extremitaet/Stelle + Hals-Wundpacking-Kompression
var activeBleeds = [];
var pendingBleedLocationBleedId = null;
var pendingBleedTreatment = null;
var pendingBleedReport = false;
var awaitingBleedSearchConfirmation = false;
var pendingBleedMaterialLocation = "";

function setStatusMessage(msg, colorHex) {
    if (!statusText) return;
    statusText.style.color = colorHex || '';
    statusText.textContent = msg;
}

function setLiveHeardText(txt, isPaused) {
    if (!liveHeardBox) return;
    if (mode === "idle") {
        liveHeardBox.classList.add('hidden');
        liveHeardBox.classList.remove('paused');
        return;
    }
    liveHeardBox.classList.remove('hidden');
    liveHeardBox.classList.toggle('paused', !!isPaused);
    liveHeardBox.textContent = txt;
}

function pulseMicReadyIndicator() {
    if (!micDot) return;
    micDot.classList.remove('ready-flash');
    void micDot.offsetWidth;
    micDot.classList.add('ready-flash');
    setTimeout(function() {
        if (micDot) micDot.classList.remove('ready-flash');
    }, 450);
}

function playReadyCue() {
    try {
        unlockAudioContext();
        if (!audioCtx) return;
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(740, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.035, audioCtx.currentTime + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + 0.085);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.09);
    } catch (e) {}
}

function syncOptionBarVisibility() {
    var bar = document.getElementById('pneumoOptionBar');
    var selBar = document.getElementById('scenarioSelectBar');
    if (bar) bar.classList.toggle('hidden', mode !== "idle");
    if (selBar) selBar.classList.toggle('hidden', mode !== "idle");
}

function populateScenarioSelector() {
    var sel = document.getElementById('scenarioSelect');
    if (!sel || typeof SCENARIOS === 'undefined' || !SCENARIOS.length) return;
    var prevVal = sel.value || selectedScenarioId || "random";
    sel.innerHTML = '<option value="random">Zufällig (Standard-Training)</option>';
    for (var i = 0; i < SCENARIOS.length; i++) {
        var sc = SCENARIOS[i];
        var opt = document.createElement('option');
        opt.value = sc.id;
        var pneumoTag = isTensionPneumoScenario(sc) ? " [Entlastungspunktion]" : "";
        opt.textContent = (i + 1) + ". " + sc.title + pneumoTag;
        sel.appendChild(opt);
    }
    sel.value = prevVal;
    if (sel.value !== prevVal) sel.value = "random";
    selectedScenarioId = sel.value;
    updateScenarioBadge();
}

function updateScenarioBadge() {
    var badge = document.getElementById('scenarioModeBadge');
    if (!badge) return;
    var isTargeted = selectedScenarioId && selectedScenarioId !== "random";
    badge.textContent = isTargeted ? "Beta-Auswahl" : "Zufall";
    badge.classList.toggle('targeted', isTargeted);
}

function onScenarioSelectChange() {
    var sel = document.getElementById('scenarioSelect');
    if (!sel) return;
    selectedScenarioId = sel.value || "random";
    updateScenarioBadge();

    if (selectedScenarioId !== "random" && typeof SCENARIOS !== 'undefined') {
        for (var i = 0; i < SCENARIOS.length; i++) {
            if (SCENARIOS[i].id === selectedScenarioId) {
                if (isTensionPneumoScenario(SCENARIOS[i]) && !allowTensionPneumo) {
                    allowTensionPneumo = true;
                    try { trainerStore.setItem('fyr_tension_pneumo_enabled', '1'); } catch (e) {}
                    updatePneumoToggleUi();
                }
                break;
            }
        }
    }
    updateReadyStatusText();
}

function getMicErrorGuidance(errCode) {
    var baseIosHint = "iPhone-Hilfe: 1) Einstellungen > Allgemein > Tastatur > Diktierfunktion aktivieren, 2) Einstellungen > Apps > Safari > Mikrofon erlauben (Details unter ? Briefing).";
    if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
        return isIOS
            ? ("Mikrofon oder Diktierfunktion auf dem iPhone blockiert/deaktiviert. " + baseIosHint)
            : "Mikrofonzugriff verweigert – bitte Mikrofonberechtigung im Browser erlauben.";
    }
    if (errCode === 'audio-capture') {
        return isIOS
            ? ("Kein aktives Mikrofon erkannt (z. B. Headset/Bluetooth prüfen). " + baseIosHint)
            : "Kein Mikrofon gefunden oder durch eine andere App belegt.";
    }
    if (errCode === 'network') {
        return isIOS
            ? ("Netzwerk-/Sprachdienst-Fehler auf iOS (Diktierfunktion & Verbindung prüfen). " + baseIosHint)
            : "Netzwerkfehler bei der Spracherkennung – Verbindung prüfen.";
    }
    return isIOS
        ? ("Spracherkennung unterbrochen (" + (errCode || "unbekannt") + "). " + baseIosHint)
        : ("Spracherkennung-Hinweis (" + (errCode || "unbekannt") + ") – bitte erneut sprechen oder Befehl wiederholen.");
}

// --- Blutungs-Analyse, Hals-Prioritaet, Wundpacking + Kompression & Versorgungs-Timer ---
function detectRegionInfo(text) {
    var t = normalizeText(text || "");
    var side = null;
    if (/\blink[esrn]*\b/.test(t)) side = "links";
    else if (/\brecht[esrn]*\b/.test(t)) side = "rechts";
    else if (/\bbeid(?:seits|e)\b/.test(t)) side = "beidseits";

    var bodyPart = null;
    if (/\b(hals|kehle|nacken|kragen|halsschlagader|karotis)\b/.test(t)) bodyPart = "hals";
    else if (/\b(achsel|leiste|junktional|junktionalbereich)\b/.test(t)) bodyPart = "junktional";
    else if (/\b(oberarm|schulter)\b/.test(t)) bodyPart = "arm";
    else if (/\b(unterarm|ellbogen|handgelenk|hand)\b/.test(t)) bodyPart = "arm";
    else if (/\b(arm|arme)\b/.test(t)) bodyPart = "arm";
    else if (/\b(oberschenkel|leiste)\b/.test(t)) bodyPart = "bein";
    else if (/\b(unterschenkel|knie|schienbein|wade|knochel|fuss)\b/.test(t)) bodyPart = "bein";
    else if (/\b(bein|beine|extremitaet|extremitaeten)\b/.test(t)) bodyPart = "bein";

    var labelParts = [];
    if (side) labelParts.push(side);
    if (/\b(halsschlagader|karotis)\b/.test(t)) labelParts.push("Hals (Halsschlagader)");
    else if (/\b(hals|kehle|nacken)\b/.test(t)) labelParts.push("Hals");
    else if (/\bachsel\b/.test(t)) labelParts.push("Achsel");
    else if (/\bleiste\b/.test(t)) labelParts.push("Leiste");
    else if (/\bjunktional/.test(t)) labelParts.push("Junktionalbereich");
    else if (/\boberarm\b/.test(t)) labelParts.push("Oberarm");
    else if (/\bunterarm\b/.test(t)) labelParts.push("Unterarm");
    else if (/\b(hand|handgelenk)\b/.test(t)) labelParts.push("Hand");
    else if (/\barm\b/.test(t)) labelParts.push("Arm");
    else if (/\boberschenkel\b/.test(t)) labelParts.push("Oberschenkel");
    else if (/\bunterschenkel\b/.test(t)) labelParts.push("Unterschenkel");
    else if (/\bfuss\b/.test(t)) labelParts.push("Fuß");
    else if (/\bbein\b/.test(t)) labelParts.push("Bein");

    return {
        side: side,
        bodyPart: bodyPart,
        label: labelParts.join(" ").trim() || null
    };
}

function getPreferredToolForBodyPart(bodyPart, severityHint) {
    if (bodyPart === "hals" || bodyPart === "junktional") return "Wundpacking + mehrminutige Kompression (oder Druckverband; kein Tourniquet)";
    if (bodyPart === "arm" || bodyPart === "bein") {
        if (severityHint === "arterial" || severityHint === "massive") {
            return "Tourniquet (oder Wundpacking/Druckverband)";
        }
        return "Druckverband, Wundpacking oder Tourniquet";
    }
    return "Druckverband, Wundpacking oder Tourniquet";
}

function initScenarioBleeds(sc, nowMs) {
    activeBleeds = [];
    pendingBleedLocationBleedId = null;
    pendingBleedTreatment = null;
    pendingBleedReport = false;
    awaitingBleedSearchConfirmation = false;
    pendingBleedMaterialLocation = "";
    var combinedDesc = ((sc.dispatch || "") + " " + (sc.x || "")).toLowerCase();
    combinedDesc = combinedDesc.replace(/\bkeine?\b[^.!?,;]*\bblutung(?:en)?\b[^.!?,;]*/g, "");
    var hasExplicitBleed = /\b(blut|blutet|blutung|spritzend|starke blutung|stark blutend|amputat|stumpfblutung|risswunde|schnittwunde|blutende wunde)\b/.test(combinedDesc);
    var isNegatedOnly = /\bkein[e]?\s+(blut|blutung|wunde)\b/.test(combinedDesc) && !/\b(blutet|spritzend|starke blutung|stark blutend|amputat)\b/.test(combinedDesc);

    if (hasExplicitBleed && !isNegatedOnly) {
        var reg = detectRegionInfo(combinedDesc);
        var isMassive = /\b(spritzend|starke blutung|stark blutend|amputat|arteriell|lebensbedrohlich)\b/.test(combinedDesc);
        var bp = reg.bodyPart || (reg.label ? "extremitaet" : null);
        activeBleeds.push({
            id: "scenario_bleed",
            source: "Sachverhalt / X",
            locationText: reg.label || "angegebene Blutungsstelle",
            bodyPart: bp,
            side: reg.side || null,
            severity: isMassive ? "massive" : "moderate",
            startedAt: nowMs,
            foundAt: nowMs,
            treatedAt: null,
            treatedTimeSec: null,
            totalTimeSec: null,
            toolUsed: null,
            isNeckPacking: false,
            packingAt: null,
            compressionContinued: bp !== "hals",
            compressionAt: null,
            locationMatched: null,
            locationNote: ""
        });
    }
    renderBleedTracking();
}

function registerHiddenBleedFound(locationDesc, stepNum) {
    var reg = detectRegionInfo(locationDesc);
    var isNeck = stepNum === 1 || reg.bodyPart === "hals";
    var bp = isNeck ? "hals" : (reg.bodyPart || (stepNum <= 3 ? "arm" : "bein"));
    var nowMs = Date.now();
    activeBleeds.push({
        id: "hidden_bleed_" + stepNum + "_" + activeBleeds.length,
        source: "Zufällig entdeckt (Blood-Sweep)",
        locationText: isNeck ? "Hals (seitlich unter Kragen)" : (locationDesc || "Extremität"),
        bodyPart: bp,
        side: reg.side || null,
        severity: "massive",
        startedAt: startTime || nowMs,
        foundAt: nowMs,
        treatedAt: null,
        treatedTimeSec: null,
        totalTimeSec: null,
        toolUsed: null,
        isNeckPacking: false,
        packingAt: null,
        compressionContinued: bp !== "hals",
        compressionAt: null,
        locationMatched: null,
        locationNote: ""
    });
    renderBleedTracking();
}

function bleedIsControlled(b) {
    return b.treatedAt !== null && b.locationMatched === true && !b.invalidTool &&
        (!b.isNeckPacking || b.compressionContinued);
}

function escapeBleedText(value) {
    return String(value || "").replace(/[&<>"']/g, function(c) {
        return {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[c];
    });
}

function renderBleedTracking() {
    var box = document.getElementById('bleedTracking');
    if (!box) return;
    box.classList.toggle('hidden', mode === "idle");
    var open = activeBleeds.filter(function(b) { return !bleedIsControlled(b); });
    document.getElementById('bleedTrackingSummary').textContent = activeBleeds.length
        ? "Blutungskontrolle (X): " + open.length + " offen · " + (activeBleeds.length - open.length) + " versorgt"
        : "Blutungskontrolle (X): Keine kritische Blutung erkannt";
    document.getElementById('bleedTrackingList').innerHTML = activeBleeds.map(function(b) {
        var ok = bleedIsControlled(b);
        var note = b.invalidTool ? " – ungeeignetes Tourniquet" :
            b.locationMatched !== true && b.toolUsed ? " – Lokalisation klären" :
            b.isNeckPacking && !b.compressionContinued ? " – Kompression/Gegendruck bestätigen" : "";
        return '<li class="' + (ok ? 'bleed-ok' : 'bleed-warn') + '"><strong>' +
            escapeBleedText(b.locationText) + '</strong> · ' + escapeBleedText(b.toolUsed || 'keine Maßnahme') +
            ' · ' + (ok ? 'versorgt (angesagt)' : 'offen/unversorgt') + note + '</li>';
    }).join('');
}

function askForFurtherBleeds() {
    awaitingBleedSearchConfirmation = true;
    return "Gibt es weitere Blutungen?";
}

function findOpenBleedTarget(region) {
    if (region && region.bodyPart) {
        for (var r = 0; r < activeBleeds.length; r++) {
            var b = activeBleeds[r];
            if (!bleedIsControlled(b) && b.bodyPart === region.bodyPart &&
                (!region.side || !b.side || region.side === b.side)) return b;
        }
        for (var r = 0; r < activeBleeds.length; r++) {
            if (!bleedIsControlled(activeBleeds[r]) && activeBleeds[r].bodyPart === region.bodyPart) return activeBleeds[r];
        }
        return null;
    }
    for (var i = 0; i < activeBleeds.length; i++) {
        if (!bleedIsControlled(activeBleeds[i])) return activeBleeds[i];
    }
    return null;
}

function findBleedAwaitingNeckCompression() {
    for (var i = 0; i < activeBleeds.length; i++) {
        if ((activeBleeds[i].bodyPart === "hals" || activeBleeds[i].bodyPart === "junktional") && activeBleeds[i].isNeckPacking && !activeBleeds[i].compressionContinued) {
            return activeBleeds[i];
        }
    }
    return null;
}

function findBleedById(id) {
    for (var i = 0; i < activeBleeds.length; i++) {
        if (activeBleeds[i].id === id) return activeBleeds[i];
    }
    return null;
}

function checkBleedLocationMatch(bleed, spokenReg) {
    if (!bleed) return { ok: true, note: "" };
    if (bleed.bodyPart === "hals") {
        if (spokenReg.bodyPart && spokenReg.bodyPart !== "hals") {
            return {
                ok: false,
                note: "Blutung am Hals genannt, aber '" + (spokenReg.label || spokenReg.bodyPart) + "' angegeben"
            };
        }
        return { ok: true, note: "Hals korrekt angegeben" };
    }
    if (bleed.bodyPart === "arm" || bleed.bodyPart === "bein") {
        if (!spokenReg.bodyPart) {
            return {
                ok: false,
                note: "Keine Extremität genannt (Soll: " + bleed.locationText + ")"
            };
        }
        if (spokenReg.bodyPart !== bleed.bodyPart) {
            return {
                ok: false,
                note: "Falsche Extremität genannt ('" + (spokenReg.label || spokenReg.bodyPart) + "' statt " + bleed.locationText + ")"
            };
        }
        if (bleed.side && spokenReg.side && bleed.side !== spokenReg.side) {
            return {
                ok: false,
                note: "Seite abweichend ('" + (spokenReg.label + "' statt " + bleed.locationText + ")")
            };
        }
        return {
            ok: true,
            note: (spokenReg.label || bleed.locationText) + " passend angegeben"
        };
    }
    return {
        ok: !!spokenReg.label,
        note: spokenReg.label ? ("Stelle genannt: " + spokenReg.label) : "Stelle/Extremität nicht explizit genannt"
    };
}

function isNeckCompressionContinuation(cleanCmd) {
    if (/\b(kein\w*|nicht|unklar)\b/.test(cleanCmd)) return false;
    return hasAny(cleanCmd, [
        "weiter komprimier", "weiter drueck", "druck halten", "druck aufrechterhalt",
        "druck weiter", "kompression halten", "kompression weiter", "weiterhin druecken",
        "weiterhin komprimieren", "bleibe auf dem druck", "halte druck", "weiter abdruecken",
        "mehrere minuten druecken", "gegendruck", "gegenlager", "kompression aufrechterhalt"
    ]);
}

function handleBleedDefinitiveTreatment(act, cleanCmd) {
    var reg = detectRegionInfo(cleanCmd);
    var target = pendingBleedTreatment ? findBleedById(pendingBleedTreatment.id) : findOpenBleedTarget(reg);
    var now = Date.now();
    if (!target) {
        target = { id: "user_bleed_" + now + "_" + activeBleeds.length, source: "Durch dich erkannt",
            locationText: reg.label || "Lokalisation offen", bodyPart: reg.bodyPart, side: reg.side,
            severity: "massive", startedAt: startTime || now, foundAt: now, treatedAt: null,
            treatedTimeSec: null, totalTimeSec: null, toolUsed: null, isNeckPacking: false,
            packingAt: null, compressionContinued: false, compressionAt: null,
            locationMatched: null, locationNote: "" };
        activeBleeds.push(target);
    }
    if (!reg.bodyPart) {
        target.toolUsed = act.tag;
        pendingBleedTreatment = { id: target.id, act: act };
        pendingBleedLocationBleedId = target.id;
        renderBleedTracking();
        return { bleedId: target.id, needsLocationPrompt: true, needsNeckCompressionHint: false };
    }
    var check = checkBleedLocationMatch(target, reg);
    if (target.side && !reg.side) check = {ok: false, note: "Seite nicht genannt (Soll: " + target.locationText + ")"};
    if (target.bodyPart && !check.ok) {
        pendingBleedTreatment = { id: target.id, act: act };
        pendingBleedLocationBleedId = target.id;
        target.locationMatched = false; target.locationNote = check.note;
        renderBleedTracking();
        return { bleedId: target.id, needsLocationPrompt: true, needsNeckCompressionHint: false };
    }
    target.bodyPart = target.bodyPart || reg.bodyPart;
    target.side = target.side || reg.side;
    target.locationText = reg.label || target.locationText;
    target.locationMatched = true; target.locationNote = reg.label + " passend angegeben";
    target.toolUsed = act.tag;
    var junction = target.bodyPart === "hals" || target.bodyPart === "junktional";
    target.invalidTool = junction && act.type === "tourniquet";
    if (target.invalidTool) {
        target.treatedAt = null;
        target.safetyIssues = target.safetyIssues || [];
        target.safetyIssues.push("Tourniquet am " + target.locationText + " erwähnt – ungeeignet.");
        pendingBleedTreatment = null; pendingBleedLocationBleedId = null;
        renderBleedTracking();
        return { bleedId: target.id, invalidTool: true };
    }
    target.isNeckPacking = junction;
    target.packingAt = act.type === "packing" ? now : target.packingAt;
    target.compressionContinued = !junction || target.compressionContinued ||
        isNeckCompressionContinuation(cleanCmd) || (target.bodyPart === "hals" && act.type === "bleed");
    target.compressionAt = target.compressionContinued ? now : null;
    target.treatedAt = act.type === "manual_pressure" ? null : now;
    target.treatedTimeSec = Math.max(0, Math.round((now - target.foundAt) / 1000));
    target.totalTimeSec = Math.max(0, Math.round((now - (startTime || now)) / 1000));
    pendingBleedTreatment = null; pendingBleedLocationBleedId = null;
    if (target.id.indexOf("hidden_bleed_") === 0) hiddenBleedTreated = bleedIsControlled(target);
    renderBleedTracking();
    return { bleedId: target.id, needsLocationPrompt: false,
        needsNeckCompressionHint: junction && !target.compressionContinued &&
            !(target.bodyPart === "hals" && act.type === "manual_pressure") };
}

function confirmNeckCompressionContinuation(cleanCmd) {
    var b = findBleedAwaitingNeckCompression();
    if (!b) return false;
    var reg = detectRegionInfo(cleanCmd);
    if (reg.bodyPart && reg.bodyPart !== b.bodyPart) return false;
    b.compressionContinued = true; b.compressionAt = Date.now();
    recordAction("Gezielte Kompression/Gegendruck (" + escapeBleedText(b.locationText) + ") weitergeführt");
    if (b.id.indexOf("hidden_bleed_") === 0) hiddenBleedTreated = bleedIsControlled(b);
    renderBleedTracking();
    speak("Gezielte Wundkompression und Gegendruck an " + escapeBleedText(b.locationText) + " notiert. Druck aufrechterhalten, Blutung kontrollieren. " + askForFurtherBleeds(), "buddy");
    return true;
}

function resolvePendingBleedLocation(cleanCmd) {
    if (!pendingBleedTreatment) return false;
    var reg = detectRegionInfo(cleanCmd);
    if (!reg.bodyPart) return false;
    // A newly named tool must pass through the normal action path, not be swallowed as a location answer.
    if (hasAny(cleanCmd, ["tourniquet", "druckverband", "wundpacking", "tamponade"])) return false;
    var result = handleBleedDefinitiveTreatment(pendingBleedTreatment.act, cleanCmd);
    speak(result.invalidTool ? "Am Hals und im Junktionalbereich kein Tourniquet. Welche geeignete Maßnahme nutzt du?" :
        result.needsLocationPrompt ? "Die Stelle passt noch nicht. Wo genau sitzt die Blutung?" :
        result.needsNeckCompressionHint ? "Lokalisation notiert. Wie hältst du gezielte Kompression und Gegendruck aufrecht?" :
        "Lokalisation und Maßnahme notiert. " + askForFurtherBleeds(), "buddy");
    return true;
}

function buildBleedDebriefHtml(elapsedSec) {
    if (!activeBleeds.length) {
        return "<span style='color:#94a3b8;'>Keine aktive Blutung in diesem Fall bzw. keine Blutung aufgetreten.</span>";
    }
    var html = "";
    for (var i = 0; i < activeBleeds.length; i++) {
        var b = activeBleeds[i];
        var rec = getPreferredToolForBodyPart(b.bodyPart, b.severity);
        html += "<div class='bleed-item'>";
        html += "<strong>" + (i + 1) + ". " + escapeBleedText(b.locationText) + "</strong> <span style='color:#94a3b8;'>(" + escapeBleedText(b.source) + ")</span><br>";
        html += "Empfohlenes Mittel: <span style='color:#e2e8f0;'>" + rec + "</span><br>";

        html += "Status: <strong>" + (bleedIsControlled(b) ? "<span class='status-versorgt'>versorgt</span> (angesagt)" : "offen/unversorgt") + "</strong><br>";
        (b.safetyIssues || []).forEach(function(issue) { html += "<span class='bleed-warn'>" + escapeBleedText(issue) + "</span><br>"; });
        if (b.treatedAt !== null) {
            var sinceFound = b.treatedTimeSec !== null ? b.treatedTimeSec : 0;
            var sinceStart = b.totalTimeSec !== null ? b.totalTimeSec : elapsedSec;
            var timeClass = sinceFound <= 25 ? "bleed-ok" : "bleed-warn";
            html += "Versorgt mit <strong>" + escapeBleedText(b.toolUsed || "Massnahme") + "</strong> &rarr; ";
            html += "<span class='" + timeClass + "'>Versorgungszeit: " + sinceFound + "s</span> (ab Einsatzstart: " + sinceStart + "s)<br>";
            if (b.locationMatched) {
                html += "<span class='bleed-ok'>&#10003; Lokalisation/Extremität: " + escapeBleedText(b.locationNote || "passend") + "</span>";
            } else {
                html += "<span class='bleed-warn'>&#9888; Lokalisation/Extremität: " + escapeBleedText(b.locationNote || "nicht eindeutig genannt") + "</span>";
            }
            if ((b.bodyPart === "hals" || b.bodyPart === "junktional") && b.isNeckPacking) {
                var heldSec = Math.max(0, elapsedSec - Math.max(0, Math.round(((b.packingAt || b.treatedAt) - (startTime || b.treatedAt)) / 1000)));
                if (b.compressionContinued) {
                    html += "<br><span class='bleed-ok'>&#10003; Hals-Kompression nach Wundpacking angesagt (Zeit seit Packing bis Einsatzende: " + heldSec + "s; in der Praxis mehrere Minuten halten).</span>";
                } else {
                    html += "<br><span class='bleed-warn'>&#9888; Nach Wundpacking am Hals mehrminutige Kompression/Druckfortführung nicht explizit angesagt.</span>";
                }
            }
        } else {
            var openSec = Math.max(0, elapsedSec - Math.round(((b.foundAt || startTime || Date.now()) - (startTime || Date.now())) / 1000));
            html += "<span class='bleed-warn'>&#10007; Nicht dauerhaft versorgt (offen seit ca. " + openSec + "s).</span>";
        }
        html += "</div>";
    }
    return html;
}

// Optionaler Toggle: Entlastungspunktion (Spannungspneumothorax) – Standard: AUS
var allowTensionPneumo = false;
try { allowTensionPneumo = trainerStore.getItem('fyr_tension_pneumo_enabled') === '1'; } catch (e) { allowTensionPneumo = false; }

function updatePneumoToggleUi() {
    var btn = document.getElementById('pneumoToggleBtn');
    if (!btn) return;
    btn.textContent = allowTensionPneumo ? "EIN" : "AUS";
    btn.classList.toggle('active', allowTensionPneumo);
}

function toggleTensionPneumo() {
    if (mode !== "idle") return;
    allowTensionPneumo = !allowTensionPneumo;
    try { trainerStore.setItem('fyr_tension_pneumo_enabled', allowTensionPneumo ? '1' : '0'); } catch (e) {}
    updatePneumoToggleUi();
    updateReadyStatusText();
}

function isTensionPneumoScenario(sc) {
    if (!sc) return false;
    if (sc.id === "pneumo") return true;
    var critStr = (sc.criticalAction || []).join(" ").toLowerCase();
    var metaStr = ((sc.title || "") + " " + (sc.debriefing || "")).toLowerCase();
    if (critStr.indexOf("entlastung") !== -1 || critStr.indexOf("punktion") !== -1 || critStr.indexOf("dekompression") !== -1) {
        return true;
    }
    if (metaStr.indexOf("spannungspneumothorax") !== -1 || metaStr.indexOf("entlastungspunktion") !== -1) {
        return true;
    }
    return false;
}

function getEligibleScenarios() {
    if (typeof SCENARIOS === 'undefined' || !SCENARIOS.length) return [];
    var filtered = [];
    for (var i = 0; i < SCENARIOS.length; i++) {
        if (!allowTensionPneumo && isTensionPneumoScenario(SCENARIOS[i])) continue;
        filtered.push(SCENARIOS[i]);
    }
    return filtered.length ? filtered : SCENARIOS;
}

function updateReadyStatusText() {
    if (!statusText || mode !== "idle") return;
    if (typeof SCENARIOS === 'undefined' || !SCENARIOS.length) {
        setStatusMessage('Fehler: szenarien.js wurde nicht gefunden!', '#ef4444');
    } else if (selectedScenarioId && selectedScenarioId !== "random") {
        var foundTitle = selectedScenarioId;
        for (var i = 0; i < SCENARIOS.length; i++) {
            if (SCENARIOS[i].id === selectedScenarioId) {
                foundTitle = SCENARIOS[i].title;
                break;
            }
        }
        setStatusMessage('Beta-Auswahl aktiv: „' + foundTitle + '“. Drücke Einsatzübernahme.', '');
    } else {
        var eligibleCount = getEligibleScenarios().length;
        setStatusMessage('Bereit (' + eligibleCount + ' Einsätze im Zufallspool). Drücke Einsatzübernahme.', '');
    }
}

populateScenarioSelector();
updatePneumoToggleUi();
updateReadyStatusText();
syncOptionBarVisibility();

// Erststart-Willkommen & 3-Schritte-Spotlight-Tour
var tourStepIndex = 0;
var tourSteps = [
    {
        targetId: "briefingBtn",
        position: "bottom",
        badge: "Schritt 1 von 3",
        title: "Tiefere Briefing-Informationen",
        text: "Hier oben unter <strong>? Briefing</strong> findest du jederzeit alle Sprachbefehle im Detail, iPhone-Mikrofonhilfe, Funk-Tipps und ein Beispiel-Protokoll.",
        btnLabel: "Weiter"
    },
    {
        targetId: "pneumoOptionBar",
        position: "top",
        badge: "Schritt 2 von 3",
        title: "Optionale Entlastungspunktion",
        text: "Standardmässig deaktiviert, da sie keine reguläre First-Responder-Massnahme ist. Wenn du den Schalter auf <strong>EIN</strong> stellst, mischt der Zufallsgenerator auch Spannungspneumothorax-Fälle mit Entlastungspunktion unter.",
        btnLabel: "Weiter"
    },
    {
        targetId: "startBtn",
        position: "top",
        badge: "Schritt 3 von 3",
        title: "Einsatzübernahme starten",
        text: "Mit einem Tipp auf <strong>Einsatzübernahme</strong> startet dein zufälliger Sachverhalt (oder deine gewählte Beta-Testlage) inklusive Sprachsteuerung. Viel Erfolg im Einsatz!",
        btnLabel: "Fertig"
    }
];

function clearTourHighlights() {
    for (var i = 0; i < tourSteps.length; i++) {
        var el = document.getElementById(tourSteps[i].targetId);
        if (el) el.classList.remove('tour-spotlight');
    }
}

function renderSpotlightStep(idx) {
    clearTourHighlights();
    var step = tourSteps[idx];
    if (!step) {
        finishOnboarding();
        return;
    }
    var tourBox = document.getElementById('tourBox');
    if (tourBox) {
        tourBox.classList.toggle('tour-pos-bottom', step.position === "bottom");
    }
    var targetEl = document.getElementById(step.targetId);
    if (targetEl) {
        targetEl.classList.add('tour-spotlight');
        try { targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    }
    document.getElementById('tourStepBadge').textContent = step.badge;
    document.getElementById('tourStepTitle').textContent = step.title;
    document.getElementById('tourStepText').innerHTML = step.text;
    document.getElementById('tourNextBtn').textContent = step.btnLabel;
}

function startSpotlightTour() {
    document.getElementById('welcomeModal').classList.add('hidden');
    document.getElementById('tourDimmer').classList.remove('hidden');
    document.getElementById('tourBox').classList.remove('hidden');
    tourStepIndex = 0;
    renderSpotlightStep(tourStepIndex);
}

function nextSpotlightStep() {
    tourStepIndex++;
    if (tourStepIndex >= tourSteps.length) {
        finishOnboarding();
    } else {
        renderSpotlightStep(tourStepIndex);
    }
}

function finishOnboarding() {
    clearTourHighlights();
    var tourBox = document.getElementById('tourBox');
    if (tourBox) tourBox.classList.remove('tour-pos-bottom');
    document.getElementById('welcomeModal').classList.add('hidden');
    document.getElementById('tourDimmer').classList.add('hidden');
    document.getElementById('tourBox').classList.add('hidden');
    try { trainerStore.setItem('fyr_onboarding_seen', '1'); } catch (e) {}
}

function toggleGuide(show) {
    var modal = document.getElementById('guideModal');
    if (!modal) return;
    if (show) {
        modal.classList.remove('hidden');
    } else {
        modal.classList.add('hidden');
    }
}

(function checkFirstStartOnboarding() {
    var seen = false;
    try { seen = trainerStore.getItem('fyr_onboarding_seen') === '1'; } catch (e) { seen = false; }
    if (!seen) {
        document.getElementById('welcomeModal').classList.remove('hidden');
    }
})();

var weights = {};
try { weights = JSON.parse(trainerStore.getItem('fr_weights')) || {}; } catch (e) { weights = {}; }
if (typeof SCENARIOS !== 'undefined') {
    for (var sIdx = 0; sIdx < SCENARIOS.length; sIdx++) {
        if (!weights[SCENARIOS[sIdx].id]) weights[SCENARIOS[sIdx].id] = 1;
    }
}

var currentScenario = null, startTime = null, timerInterval = null, thoraxSearchTimer = null, bodycheckTimer = null, speakFallbackTimer = null, micRestartTimer = null;
var interventionDone = false, isWorse = false;
var schemaDone = { x: false, a: false, b: false, c: false, d: false, e: false };
var completedActions = [];
var airwayBlocked = false, advancedAirwayPlaced = false;
var befastChecked = false, onsetChecked = false, samplerChecked = false, bodycheckDone = false, bodycheckRunning = false;
var oxygenGiven = false, oxygenFlowLiters = 0, oxygenGivenAt = 0;
var hiddenBleedActive = false, hiddenBleedStep = 1, bloodSweepCount = 0;
var hiddenBleedLocation = "", hiddenBleedFound = false, hiddenBleedManualPressure = false, hiddenBleedTreated = false;
var hiddenThoraxActive = false, hiddenThoraxType = "", hiddenThoraxLocation = "";
var hiddenThoraxSearching = false, hiddenThoraxFound = false, hiddenThoraxTreated = false;
var waitingForRRCount = false, expectedRR = 16;
var waitingForHRCount = false, expectedHR = 80;
var mode = "idle", handoverTranscript = "", handoverRawTranscript = "";
var recognition = null, isSpeaking = false, audioCtx = null;
var buddyVoice = null, moderatorVoice = null;
var wakeLock = null;

async function requestWakeLock() {
    try {
        if ('wakeLock' in navigator && !wakeLock) {
            wakeLock = await navigator.wakeLock.request('screen');
            wakeLock.addEventListener('release', function() {
                wakeLock = null;
            });
        }
    } catch (e) {}
}

function releaseWakeLock() {
    if (wakeLock) {
        try { wakeLock.release(); } catch (e) {}
        wakeLock = null;
    }
}

document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible' && (mode === "active" || mode === "handover")) {
        requestWakeLock();
        if (recognition && !isSpeaking) {
            scheduleMicStart(isIOS ? 350 : 120, isIOS);
        }
    }
});

// Reanimation, Team-Rollen, AED & RTW State
var isReanimation = false, cprStarted = false, ventilationStarted = false;
var cprPerformer = "none"; // "none" | "user" | "buddy"
var aedMode = "none"; // "none" | "fetching" | "virtual" | "physical"
var aedFetchTimer = null, aedCycleInterval = null, aedCycleSeconds = 120;
var aedShockRecommended = false, aedShockCount = 0, aedAnalysisCount = 0;
var rtwArrivalTimer = null, rtwArrived = false;

function recordAction(label) {
    if (completedActions.indexOf(label) === -1) {
        completedActions.push(label);
    }
}

function stripGcsFromText(text) {
    if (!text) return "";
    return text
        .replace(/,?\s*\b(?:glasgow\s+coma\s+scale|gcs)\b\s*[:=]?\s*\d+(?:\s*\([^)]*\))?/gi, "")
        .replace(/\b(?:glasgow\s+coma\s+scale|gcs)\b\s*[:=]?\s*\d+(?:\s*\([^)]*\))?\s*,?\s*/gi, "")
        .replace(/\s+,/g, ",")
        .replace(/,\s*\./g, ".")
        .replace(/\s{2,}/g, " ")
        .trim();
}

function parseCirculationMetrics() {
    var src = isWorse
        ? (currentScenario.c_worse || currentScenario.c || "")
        : (currentScenario.c || "");
    var hrMatch = src.match(/(?:puls|herzfrequenz|hf)\s*[:=]?\s*(?:ca\.?\s*)?(\d{2,3})/i);
    if (!hrMatch) hrMatch = src.match(/(\d{2,3})\s*(?:\/min|schlaege|bpm)/i);
    var bpMatch = src.match(/(?:blutdruck|rr)\s*[:=]?\s*(?:ca\.?\s*)?(\d{2,3})\s*(?:\/|zu)\s*(\d{2,3})/i);
    if (!bpMatch) bpMatch = src.match(/(\d{2,3})\s*\/\s*(\d{2,3})\s*(?:mmhg)?/i);

    return {
        hr: hrMatch ? parseInt(hrMatch[1], 10) : (isWorse ? 124 : 88),
        sys: bpMatch ? parseInt(bpMatch[1], 10) : (isWorse ? 85 : 125),
        dia: bpMatch ? parseInt(bpMatch[2], 10) : (isWorse ? 50 : 80),
        raw: src
    };
}

function getRadialPulseAssessment() {
    if (isReanimation) {
        return {
            text: "Kein Radialispuls und kein Karotispuls tastbar – Kreislaufstillstand! Sofort Herzdruckmassage einleiten!",
            alert: true,
            palpable: false,
            hr: 0
        };
    }
    var m = parseCirculationMetrics();
    var low = m.raw.toLowerCase();
    var isArrhythmic = low.indexOf("arrhythm") !== -1 || low.indexOf("unregelmaessig") !== -1 || low.indexOf("stolper") !== -1;

    if (m.sys < 80 || low.indexOf("nicht tastbar") !== -1 || low.indexOf("kein radialispuls") !== -1) {
        return {
            text: "Radialispuls ist nicht mehr tastbar – Hinweis auf kritische Zentralisation mit systolischem Blutdruck unter 80 mmHg! Prüfe den Karotispuls.",
            alert: true,
            palpable: false,
            hr: m.hr
        };
    }

    var quality = (m.sys < 100 || m.hr > 115 || low.indexOf("schwach") !== -1 || low.indexOf("fadenfoermig") !== -1)
        ? "schwach und fadenförmig"
        : "kräftig und gut füllbar";
    var rhythm = isArrhythmic ? "unregelmässig" : "regelmässig";
    var speedDesc = m.hr > 100 ? "deutlich beschleunigt" : (m.hr < 55 ? "verlangsamt" : "normofrequent");

    return {
        text: "Radialispuls ist beidseits tastbar, " + quality + ", " + rhythm + " und " + speedDesc + ".",
        alert: (m.sys < 100 || m.hr > 120 || m.hr < 50),
        palpable: true,
        hr: m.hr
    };
}

function extractSamplerPart(aspect) {
    if (currentScenario.sampler && currentScenario.sampler[aspect]) {
        return currentScenario.sampler[aspect];
    }
    var eText = currentScenario.e || "";
    var sentences = eText.split(/(?<=[.!?])\s+/);

    var patterns = {
        symptome: /(symptom|schmerz|beschwerd|klagt|uebel|schwindel|atemnot|druck|ausstrahl|kribbel|taub)/i,
        allergien: /(allergi|unvertraeglich|heusch|penicillin|wespe|biene|nuss)/i,
        medikamente: /(medikament|nimmt|einnahme|tablett|spray|insulin|ass|marcumar|blutverduenn|ramipril|metformin|salbutamol|dauermedikation)/i,
        vorerkrankungen: /(vorerkrank|bekannt|diabetes|hypertonie|bluthochdruck|khk|asthma|copd|epilepsie|herzinfarkt|schlaganfall|gesund)/i,
        mahlzeit: /(mahlzeit|gegessen|getrunken|nuechtern|fruehstueck|mittag|abendessen|essen|trinken)/i,
        ereignis: /(ereignis|passiert|begann|begonnen|ploetzlich|beim|waehrend|ausloeser|sturz|unfall|belastung)/i,
        risikofaktoren: /(risiko|raucher|raucht|alkohol|uebergewicht|stress|familiaer)/i
    };

    var rx = patterns[aspect];
    if (rx) {
        var matched = [];
        for (var i = 0; i < sentences.length; i++) {
            if (rx.test(sentences[i])) matched.push(sentences[i].trim());
        }
        if (matched.length > 0) return matched.join(" ");
    }

    var fallbacks = {
        symptome: currentScenario.dispatch.replace(/^Einsatzmeldung:\s*/i, ""),
        allergien: "Keine Allergien oder Unverträglichkeiten bekannt.",
        medikamente: "Keine regelmässige Dauermedikation bekannt.",
        vorerkrankungen: "Keine relevanten Vorerkrankungen bekannt.",
        mahlzeit: "Letzte Mahlzeit vor rund zwei Stunden, unauffällig.",
        ereignis: "Akutes Auftreten der Beschwerden kurz vor dem Notruf.",
        risikofaktoren: "Keine weiteren akuten Risikofaktoren bekannt."
    };
    return fallbacks[aspect] || eText;
}

function getBodycheckResponse() {
    if (currentScenario.bodycheck) return currentScenario.bodycheck;
    var eText = currentScenario.e || "";
    var sentences = eText.split(/(?<=[.!?])\s+/);
    var traumaHints = /(prell|haematom|bluterguss|schwellung|fehlstellung|fraktur|bruch|wunde|schuerf|verletz|druckschmerz|becken|wirbel|hws|schaedel|abdomen|bauch|haut|exanthem|quaddel|temperatur|fieber|kaltschweiss|blass)/i;
    var found = [];
    for (var i = 0; i < sentences.length; i++) {
        if (traumaHints.test(sentences[i])) found.push(sentences[i].trim());
    }
    if (found.length > 0) {
        return "Bodycheck von Kopf bis Fuß abgeschlossen: Schädel, HWS und Becken stabil. Folgende Auffälligkeiten: " + found.join(" ");
    }
    return "Bodycheck von Kopf bis Fuß ohne weitere Auffälligkeiten: Schädel und Gesicht unauffällig, HWS ohne Druckschmerz, Thorax und Abdomen weich, Becken stabil, alle vier Extremitäten frei beweglich ohne Fehlstellungen oder Prellmarken.";
}

function getLungAuscultationText() {
    if (isReanimation) return "Atemstillstand – keine normale Eigenatmung feststellbar! Der Brustkorb hebt sich nicht.";
    if (airwayBlocked) return "Achtung, Atemwege noch verlegt! Kaum Luftaustausch.";
    if (hiddenThoraxActive && hiddenThoraxFound && !hiddenThoraxTreated) {
        return "Einseitig aufgehobenes Atemgeräusch und hypersonorer Klopfschall.";
    }
    if (currentScenario.b_lung) return currentScenario.b_lung;

    var raw = isWorse ? (currentScenario.b_worse || currentScenario.b || "") : (currentScenario.b || "");
    var cleaned = raw
        .replace(/[^.!?;]*\b(?:spo2|pulsoximeter|saettigung|sättigung|sauerstoffsaettigung|sauerstoffsättigung)\b[^.!?;]*[.!?;]?\s*/gi, "")
        .replace(/^(?:verschlechterung|kritisch)\s*:\s*/i, "")
        .trim();

    if (!cleaned) {
        return (currentScenario.breathSoundType === "wheeze")
            ? "Verlängertes Exspirium mit deutlichem Giemen und Brummen beidseits."
            : "Vesikuläratmen beidseits gleichmässig, keine feuchten Rasselgeräusche.";
    }
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function parseBaselineSpo2() {
    var src = isWorse
        ? (currentScenario.spo2_worse || currentScenario.b_worse || currentScenario.spo2_only || currentScenario.b || "")
        : (currentScenario.spo2_only || currentScenario.b || "");
    var m = src.match(/(?:spo2|saettigung|sättigung|sauerstoffsaettigung|sauerstoffsättigung)[^0-9]{0,18}(\d{2,3})\s*(?:%|prozent)/i);
    if (!m) m = src.match(/(\d{2,3})\s*(?:%|prozent)/i);
    return m ? parseInt(m[1], 10) : null;
}

function getReevaluatedSpo2Response() {
    var baseText = isWorse ? (currentScenario.spo2_worse || currentScenario.b_worse) : (currentScenario.spo2_only || currentScenario.b);
    if (!oxygenGiven) return { text: baseText, alert: false };

    if (airwayBlocked) {
        return {
            text: "Trotz Sauerstoffgabe bleibt die Sättigung kritisch niedrig – die verlegten Atemwege verhindern einen ausreichenden Gasaustausch!",
            alert: true
        };
    }
    if (hiddenThoraxActive && hiddenThoraxFound && !hiddenThoraxTreated) {
        return {
            text: "Pulsoximeter zeigt weiterhin kritische 85 Prozent bei Tachykardie – die unversorgte Thoraxverletzung behindert die Belüftung!",
            alert: true
        };
    }

    var secSinceO2 = Math.floor((Date.now() - oxygenGivenAt) / 1000);
    var baseSpo2 = parseBaselineSpo2();

    if (secSinceO2 < 18) {
        if (baseSpo2 !== null) {
            var earlyVal = Math.min(99, baseSpo2 + 1);
            return {
                text: "Pulsoximeter zeigt aktuell " + earlyVal + " Prozent mit steigender Tendenz – die Sauerstoffgabe wirkt gerade an.",
                alert: false
            };
        }
        return {
            text: "Die Sättigung beginnt unter Sauerstoffgabe langsam zu steigen, stabilisiert sich in wenigen Sekunden.",
            alert: false
        };
    }

    var isCopd = ((currentScenario.id || "") + " " + (currentScenario.title || "")).toLowerCase().indexOf("copd") !== -1;
    var isHighFlow = oxygenFlowLiters === 0 || oxygenFlowLiters >= 10;

    if (baseSpo2 !== null) {
        if (baseSpo2 >= 96) {
            return {
                text: "Pulsoximeter zeigt unter Sauerstoffgabe stabile " + Math.min(99, baseSpo2 + 1) + " Prozent.",
                alert: false
            };
        }
        var targetSpo2;
        if (isCopd) {
            targetSpo2 = Math.min(92, Math.max(baseSpo2 + 4, 90));
        } else if (isHighFlow) {
            targetSpo2 = Math.min(98, Math.max(baseSpo2 + 7, 96));
        } else {
            targetSpo2 = Math.min(96, baseSpo2 + 4);
        }
        var flowInfo = oxygenFlowLiters > 0 ? (oxygenFlowLiters + " Litern ") : "";
        return {
            text: "Reevaluation erfolgreich: Unter " + flowInfo + "Sauerstoff ist die Sättigung auf " + targetSpo2 + " Prozent angestiegen.",
            alert: false
        };
    }

    return {
        text: "Reevaluation: Unter Sauerstoffgabe hat sich die Sättigung deutlich auf 97 Prozent verbessert.",
        alert: false
    };
}

function scheduleRtwArrival() {
    if (!rtwArrivalTimer && !rtwArrived) {
        var rtwEtaSec = Math.floor(Math.random() * 181) + 180;
        addLog("RTW-Anfahrt läuft im Hintergrund (ETA ca. " + Math.round(rtwEtaSec / 60) + " Min.).", "buddy");
        rtwArrivalTimer = setTimeout(function() {
            if (mode !== "active") return;
            rtwArrived = true;
            addLog("RTW ist vor Ort eingetroffen (Übergabe jederzeit per Sprachbefehl möglich).", "alert");
            speak("Info vom Buddy: Der Rettungswagen ist gerade eingetroffen. Sage 'Übergabe an den RTW', sobald du bereit bist – oder arbeite noch weiter.", "buddy");
        }, rtwEtaSec * 1000);
    }
}

function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    var voices = window.speechSynthesis.getVoices() || [];
    var deVoices = [];
    for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf('de') === 0) {
            deVoices.push(voices[i]);
        }
    }
    if (!deVoices.length) return;

    var maleHints = ["markus", "stefan", "conrad", "florian", "killian", "jonas", "christoph", "male", "mann", "daniel", "hans"];
    var femaleHints = ["katja", "hedda", "anna", "petra", "vicki", "marlene", "amala", "female", "frau", "gisela"];

    for (var j = 0; j < deVoices.length; j++) {
        var n = deVoices[j].name.toLowerCase();
        if (!buddyVoice) {
            for (var m = 0; m < maleHints.length; m++) {
                if (n.indexOf(maleHints[m]) !== -1) { buddyVoice = deVoices[j]; break; }
            }
        }
        if (!moderatorVoice) {
            for (var f = 0; f < femaleHints.length; f++) {
                if (n.indexOf(femaleHints[f]) !== -1) { moderatorVoice = deVoices[j]; break; }
            }
        }
    }

    if (!buddyVoice) buddyVoice = deVoices[0];
    if (!moderatorVoice) {
        moderatorVoice = deVoices.length > 1 ? deVoices[1] : deVoices[0];
    }
}

if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
}

function normalizeText(str) {
    var clean = str.toLowerCase()
        .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
        .replace(/[-.,!?;:]/g, " ").replace(/\s+/g, " ").trim();
    clean = clean.replace(/\b(tour|tor|tuer|tur)\s+(ni|ne|nie|nik\w*|nek\w*|ket\w*)\b/g, "tourniquet");
    clean = clean.replace(/\b(a\s+e\s+d|a\s+ed|ae\s+d|hd|ad|ard)\b/g, "aed");
    clean = clean.replace(/\b(larynx|larinx|larings)\s+(tubus|tube)\b/g, "larynxtubus");
    clean = clean.replace(/\b(be\s+fast|b\s+fast|befasst|bi\s+fast|b\s+e\s+f\s+a\s+s\s+t)\b/g, "befast");
    clean = clean.replace(/\b(sample|sampler\s+schema|sammler)\b/g, "sampler");
    clean = clean.replace(/\b(body\s+check|ganzkoerpercheck|ganzkoerper\s+check|ganzkoerperuntersuchung)\b/g, "bodycheck");
    clean = clean.replace(/\b(wound\s+packing|wund\s+packing|wundpacking|wund\s+tamponade|wundtamponade|tamponade)\b/g, "wundpacking");
    return clean;
}

function hasAny(text, list) {
    for (var i = 0; i < list.length; i++) {
        if (text.indexOf(list[i]) !== -1) return true;
    }
    return false;
}

function unlockAudioContext() {
    try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) {}
}

function playAedTone(freq, durationMs) {
    try {
        unlockAudioContext();
        if (!audioCtx) return;
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = freq || 880;
        gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (durationMs / 1000));
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + (durationMs / 1000));
    } catch (e) {}
}

function addLog(text, type) {
    var logCard = document.getElementById('logCard');
    if (logCard) logCard.classList.remove('hidden');
    var div = document.createElement('div');
    div.className = "log-entry " + (type || "app");
    var prefix = type === "user" ? "Du: " : (type === "buddy" ? "Buddy: " : (type === "alert" ? "ACHTUNG: " : "Lage: "));
    div.textContent = prefix + text;
    logBox.appendChild(div);
    logBox.scrollTop = logBox.scrollHeight;
}

function updateSchemaPills() {
    var keys = ["x", "a", "b", "c", "d", "e"];
    for (var i = 0; i < keys.length; i++) {
        var el = document.getElementById("pill-" + keys[i]);
        if (el) el.classList.toggle('done', !!schemaDone[keys[i]]);
    }
}

function onSpeechOutputFinished(callback) {
    isSpeaking = false;
    if (mode === "active" && !commPaused) {
        playReadyCue();
        pulseMicReadyIndicator();
    }
    if (callback) callback();
}

var speakToken = 0;
function speak(text, type, callback) {
    addLog(text, type || "app");
    clearTimeout(speakFallbackTimer);
    if (!('speechSynthesis' in window)) {
        onSpeechOutputFinished(callback);
        return;
    }
    var token = ++speakToken;
    isSpeaking = true;
    clearTimeout(micRestartTimer);
    var hadSpeech = false;
    try { hadSpeech = window.speechSynthesis.speaking || window.speechSynthesis.pending; } catch (e) {}
    // Android Chrome: release the microphone before speaking; cancel only when something is queued, never in the same tick as speak().
    if (recognition) { try { recognition.stop(); } catch (e) {} }
    if (hadSpeech) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    var done = false;
    var finish = function() {
        if (done || token !== speakToken) return;
        done = true;
        clearTimeout(speakFallbackTimer);
        onSpeechOutputFinished(callback);
        if (recognition && (mode === "active" || mode === "handover")) scheduleMicStart(isIOS ? 350 : 150, isIOS);
    };
    setTimeout(function() {
        if (token !== speakToken) return;
        try {
            if (!buddyVoice || !moderatorVoice) loadVoices();
            var u = new SpeechSynthesisUtterance(text);
            u.lang = 'de-DE';
            var v = type === "buddy" ? buddyVoice : moderatorVoice;
            if (v) { u.voice = v; u.lang = v.lang || 'de-DE'; }
            if (type === "buddy") { u.pitch = 0.85; u.rate = 0.97; }
            else { u.pitch = 1.05; u.rate = 1.08; }
            u.onend = finish;
            u.onerror = finish;
            window.speechSynthesis.resume();
            window.speechSynthesis.speak(u);
            speakFallbackTimer = setTimeout(finish, Math.max(5000, text.length * 75));
        } catch (e) {
            finish();
        }
    }, 180);
}

function resetAedState() {
    clearTimeout(aedFetchTimer);
    clearInterval(aedCycleInterval);
    clearTimeout(rtwArrivalTimer);
    rtwArrivalTimer = null;
    rtwArrived = false;
    aedMode = "none";
    aedCycleSeconds = 120;
    aedShockRecommended = false;
    aedShockCount = 0;
    aedAnalysisCount = 0;
    var banner = document.getElementById('aedBanner');
    var shockBtn = document.getElementById('shockBtn');
    if (banner) {
        banner.classList.add('hidden');
        banner.classList.remove('shock');
    }
    if (shockBtn) shockBtn.classList.add('hidden');
}

function formatSec(sec) {
    return String(Math.floor(sec / 60)).padStart(2, '0') + ":" + String(sec % 60).padStart(2, '0');
}

function startAedCycleTimer(silentPhysical) {
    clearInterval(aedCycleInterval);
    aedCycleSeconds = 120;
    var banner = document.getElementById('aedBanner');
    var titleEl = document.getElementById('aedTitle');
    var subEl = document.getElementById('aedSub');
    var timerEl = document.getElementById('aedTimer');
    var shockBtn = document.getElementById('shockBtn');

    banner.classList.remove('hidden', 'shock');
    shockBtn.classList.add('hidden');
    timerEl.textContent = formatSec(aedCycleSeconds);

    if (silentPhysical) {
        titleEl.textContent = "EIGENER AED-TRAINER AKTIV";
        subEl.textContent = "App-Sprachausgabe stumm – nächste Analyse in:";
    } else {
        titleEl.textContent = "SMARTPHONE-AED AKTIV";
        subEl.textContent = "CPR fortsetzen – nächste Analyse in:";
    }

    aedCycleInterval = setInterval(function() {
        if (mode !== "active") { clearInterval(aedCycleInterval); return; }
        aedCycleSeconds--;
        if (aedCycleSeconds > 0) {
            timerEl.textContent = formatSec(aedCycleSeconds);
        } else {
            clearInterval(aedCycleInterval);
            timerEl.textContent = "00:00";
            if (silentPhysical) {
                addLog("2-Minuten-Zyklus um – auf eigenen AED-Trainer achten!", "buddy");
            } else {
                runVirtualAedAnalysis();
            }
        }
    }, 1000);
}

function runVirtualAedAnalysis() {
    if (mode !== "active" || aedMode !== "virtual") return;
    aedAnalysisCount++;
    var banner = document.getElementById('aedBanner');
    var titleEl = document.getElementById('aedTitle');
    var subEl = document.getElementById('aedSub');
    var shockBtn = document.getElementById('shockBtn');

    banner.classList.remove('hidden', 'shock');
    shockBtn.classList.add('hidden');
    titleEl.textContent = "AED: ANALYSE LAEUFT";
    subEl.textContent = "Patient nicht berühren!";
    playAedTone(660, 300);

    speak("AED: Herzrhythmus wird analysiert. Patient nicht berühren!", "app", function() {
        setTimeout(function() {
            if (mode !== "active" || aedMode !== "virtual") return;
            aedShockRecommended = aedAnalysisCount === 1 ? (Math.random() < 0.75) : (Math.random() < 0.45);
            if (aedShockRecommended) {
                banner.classList.add('shock');
                shockBtn.classList.remove('hidden');
                titleEl.textContent = "AED: SCHOCK EMPFOHLEN!";
                subEl.textContent = "Alle weg! Sage 'Schock abgeben' oder drücke SCHOCK.";
                playAedTone(980, 600);
                speak("AED: Schock empfohlen. Gerät lädt. Alle weg vom Patienten! Schock jetzt abgeben!", "alert");
            } else {
                titleEl.textContent = "AED: KEIN SCHOCK EMPFOHLEN";
                subEl.textContent = "Sofort mit Herzdruckmassage fortfahren!";
                playAedTone(520, 350);
                speak("AED: Kein Schock empfohlen. Sofort mit der Herzdruckmassage fortfahren!", "app");
                startAedCycleTimer(false);
            }
        }, 2500);
    });
}

function deliverAedShock() {
    if (aedMode !== "virtual" || !aedShockRecommended) return;
    aedShockRecommended = false;
    aedShockCount++;
    interventionDone = true;
    recordAction("AED-Schock (#" + aedShockCount + ")");
    playAedTone(1200, 450);
    addLog("AED-Schock #" + aedShockCount + " abgegeben!", "buddy");
    speak("Schock abgegeben. Sofort mit der Herzdruckmassage fortfahren!", "app");
    startAedCycleTimer(false);
}

// B-only counting state; never owns the global speech or mission timers.
var rrCounting = false, countedRR = null, rrStartedAt = 0, rrDeadline = 0;
var rrTick = null, rrAnimation = null, rrSource = null, rrFilter = null;
var rrScenario = null, rrAudioStartedAt = 0;

function getCountingRR() {
    var sc = currentScenario || {};
    var finding = normalizeText(isWorse ? (sc.b_worse || sc.b || "") : (sc.b || ""));
    if (sc.reanimation || isReanimation || airwayBlocked ||
        /atemstillstand|keine (?:normale |regulaere )?(?:eigenatmung|atmung)|keine effektiven atemzuege/.test(finding)) return 0;
    var rate = isWorse && sc.rr_worse != null ? sc.rr_worse : sc.rr;
    return rate == null ? (isWorse ? 24 : 18) : Math.max(0, Number(rate) || 0);
}

function clearBreathingResources() {
    clearInterval(rrTick); rrTick = null;
    if (rrAnimation != null) cancelAnimationFrame(rrAnimation);
    rrAnimation = null;
    if (rrSource) { try { rrSource.stop(); } catch (e) {} rrSource.disconnect(); rrSource = null; }
    if (rrFilter) { rrFilter.disconnect(); rrFilter = null; }
    var chest = document.getElementById('rrChest');
    if (chest) chest.style.transform = 'scale(1)';
}

function stopBreathingCount(value, silent) {
    rrCounting = false;
    clearBreathingResources();
    var controls = document.getElementById('rrControls');
    if (controls) controls.classList.add('hidden');
    var panel = document.getElementById('rrCountPanel');
    if (silent) { if (panel) panel.classList.add('hidden'); waitingForRRCount = false; return; }
    waitingForRRCount = value == null;
    if (value != null) {
        countedRR = value;
        lowConfidenceCount = 0;
        recordAction("Atemfrequenz gezählt (" + value + "/min)");
        document.getElementById('rrCountStatus').textContent = "Gezählte Atemfrequenz: " + value + "/min";
        if (Math.abs(value - expectedRR) <= 3) speak("Verstanden, Atemfrequenz " + value + " pro Minute korrekt.", "buddy");
        else speak("Du hast " + value + " gezählt, tatsächlich sind es " + expectedRR + " pro Minute.", "alert");
    } else {
        document.getElementById('rrCountStatus').textContent = "Zählung beendet – nenne die Atemfrequenz pro Minute.";
        setStatusMessage("Zählung beendet – nenne die Atemfrequenz!", '');
    }
}

function setBreathingCountDuration(seconds) {
    if (!rrCounting || [10, 15, 30].indexOf(seconds) === -1) return;
    rrDeadline = Date.now() + seconds * 1000;
    document.getElementById('rrCountStatus').textContent = "Zählung läuft: noch " + seconds + " s";
}

function playBreathingAudio(rrPerMin, soundType) {
    clearBreathingResources();
    rrCounting = true; waitingForRRCount = true; countedRR = null;
    rrScenario = currentScenario; rrStartedAt = Date.now(); rrDeadline = 0;
    expectedRR = rrPerMin;
    var panel = document.getElementById('rrCountPanel');
    panel.classList.remove('hidden');
    document.getElementById('rrControls').classList.remove('hidden');
    document.getElementById('rrCountStatus').textContent = rrPerMin > 0 ? "Freie Atemzählung läuft" : "Keine reguläre Atmung – Zählung läuft";
    document.getElementById('rrCountElapsed').textContent = "0 s";
    var cycle = rrPerMin > 0 ? 60 / rrPerMin : 0;
    rrAudioStartedAt = 0;
    if (cycle > 0) try {
        unlockAudioContext();
        var sr = audioCtx.sampleRate, len = Math.ceil(sr * cycle);
        var buffer = audioCtx.createBuffer(1, len, sr), data = buffer.getChannelData(0);
        var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (var i = 0; i < len; i++) {
            var w = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759;
            b2 = 0.96900 * b2 + w * 0.1538520; b3 = 0.86650 * b3 + w * 0.3104856;
            b4 = 0.55000 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.0168980;
            var phase = i / len;
            var envelope = phase < 0.2 ? phase * 5 : phase < 0.4 ? 1 - (phase - 0.2) * 4 :
                phase < 0.6 ? 0.2 + (phase - 0.4) * 2.5 : phase < 0.9 ? 0.7 - (phase - 0.6) * 2.3 : 0.01;
            data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.12 * envelope;
            b6 = w * 0.115926;
        }
        rrSource = audioCtx.createBufferSource(); rrSource.buffer = buffer; rrSource.loop = true;
        rrFilter = audioCtx.createBiquadFilter(); rrFilter.type = 'bandpass';
        rrFilter.frequency.value = soundType === "wheeze" ? 650 : 420;
        rrFilter.Q.value = soundType === "wheeze" ? 3.5 : 1.2;
        rrSource.connect(rrFilter); rrFilter.connect(audioCtx.destination);
        rrAudioStartedAt = audioCtx.currentTime; rrSource.start(rrAudioStartedAt);
    } catch (e) {
        document.getElementById('rrCountStatus').textContent = "Audio nicht verfügbar – Brustkorbbewegung mitzählen.";
    }
    var chest = document.getElementById('rrChest');
    function animate() {
        if (!rrCounting) return;
        var elapsed = rrSource ? audioCtx.currentTime - rrAudioStartedAt : (Date.now() - rrStartedAt) / 1000;
        var phase = cycle ? (elapsed % cycle) / cycle : 0;
        var lift = cycle ? (phase < 0.4 ? phase / 0.4 : (1 - phase) / 0.6) : 0;
        chest.style.transform = 'scale(' + (1 + lift * 0.12) + ',' + (1 + lift * 0.20) + ')';
        rrAnimation = requestAnimationFrame(animate);
    }
    rrAnimation = requestAnimationFrame(animate);
    rrTick = setInterval(function() {
        if (mode !== "active" || currentScenario !== rrScenario) { stopBreathingCount(null, true); return; }
        var rate = getCountingRR();
        if (rate !== expectedRR) { var deadline = rrDeadline, startedAt = rrStartedAt; playBreathingAudio(rate, soundType); rrDeadline = deadline; rrStartedAt = startedAt; return; }
        document.getElementById('rrCountElapsed').textContent = Math.floor((Date.now() - rrStartedAt) / 1000) + " s";
        if (rrDeadline) {
            var remaining = Math.max(0, Math.ceil((rrDeadline - Date.now()) / 1000));
            document.getElementById('rrCountStatus').textContent = "Zählung läuft: noch " + remaining + " s";
            if (!remaining) stopBreathingCount();
        }
    }, 100);
}

function playPulseAudio(hrPerMin) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
    var banner = document.getElementById('rrBanner');
    var labelEl = document.getElementById('rrLabel');
    var countdownEl = document.getElementById('rrCountdown');
    if (labelEl) labelEl.textContent = "Radialispuls-Messung läuft";
    banner.classList.remove('hidden');
    var secLeft = 10;
    countdownEl.textContent = secLeft;
    var cdInterval = setInterval(function() {
        secLeft--;
        if (secLeft > 0) countdownEl.textContent = secLeft;
        else { clearInterval(cdInterval); banner.classList.add('hidden'); }
    }, 1000);

    try {
        unlockAudioContext();
        var duration = 10.0, now = audioCtx.currentTime;
        var intervalSec = 60 / hrPerMin;
        for (var t = 0.1; t < duration; t += intervalSec) {
            var osc = audioCtx.createOscillator();
            var gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(165, now + t);
            osc.frequency.exponentialRampToValueAtTime(68, now + t + 0.09);
            gain.gain.setValueAtTime(0.001, now + t);
            gain.gain.linearRampToValueAtTime(0.45, now + t + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, now + t + 0.11);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + t);
            osc.stop(now + t + 0.12);
        }
        isSpeaking = true;
        setStatusMessage("10-Sekunden-Pulsmessung läuft... Zähle mit!", '');
        setTimeout(function() {
            isSpeaking = false; waitingForHRCount = true; banner.classList.add('hidden');
            setStatusMessage("Pulsmessung beendet - nenne Pulsfrequenz!", '');
            speak("10 Sekunden sind um. Wie hoch ist die Pulsfrequenz pro Minute?", "app");
        }, 10200);
    } catch (e) {
        isSpeaking = false; banner.classList.add('hidden');
        speak("Audio nicht verfügbar. Pulsfrequenz beträgt " + hrPerMin + " pro Minute.", "app");
    }
}

function scheduleMicStart(delayMs, resetFirst) {
    clearTimeout(micRestartTimer);
    if (!recognition || mode === "idle") return;
    micRestartTimer = setTimeout(function() {
        if (!recognition || mode === "idle") return;
        try {
            if (resetFirst) recognition.abort();
        } catch (e) {}
        setTimeout(function() {
            if (!recognition || mode === "idle") return;
            try { recognition.start(); } catch (e) {}
        }, resetFirst ? 180 : 0);
    }, delayMs || 80);
}

function initSpeechRecognition() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
        var noSrMsg = isIOS
            ? "Spracherkennung unter iOS nicht verfügbar. Prüfe Einstellungen > Allgemein > Tastatur > Diktierfunktion und Einstellungen > Apps > Safari > Mikrofon (? Briefing)."
            : "Browser unterstützt keine Spracherkennung.";
        setStatusMessage(noSrMsg, '#ef4444');
        addLog(noSrMsg, "alert");
        return false;
    }
    recognition = new SR();
    recognition.lang = 'de-DE';
    recognition.continuous = !isIOS;
    recognition.interimResults = false;
    recognition.onstart = function() {
        micDot.classList.add('active');
        if (!waitingForRRCount && !waitingForHRCount) {
            if (commPaused) {
                setStatusMessage("Funkpause aktiv – sag 'Weiter funken' für Kommandos.", '#f59e0b');
                setLiveHeardText("Funkpause aktiv (Befehle werden nicht ausgeführt)", true);
            } else {
                setStatusMessage(
                    mode === "handover"
                        ? "Höre Übergabe an den RTW zu... (Sag Übergabe fertig)"
                        : "Mikrofon aktiv - Buddy hört zu.",
                    ''
                );
            }
        }
    };
    recognition.onend = function() {
        micDot.classList.remove('active');
        if (mode !== "idle" && !isSpeaking) scheduleMicStart(isIOS ? 350 : 80, isIOS);
    };
    recognition.onerror = function(event) {
        micDot.classList.remove('active');
        var errCode = (event && event.error) ? event.error : "";
        if (errCode === 'no-speech') return;
        var guidance = getMicErrorGuidance(errCode);
        setStatusMessage(guidance, '#ef4444');
        if (errCode === 'not-allowed' || errCode === 'service-not-allowed' || errCode === 'audio-capture') {
            addLog(guidance, "alert");
        }
    };
    recognition.onresult = function(event) {
        if (isSpeaking) return;
        var resObj = event.results[event.results.length - 1];
        var transcript = resObj[0].transcript;
        var conf = (typeof resObj[0].confidence === "number") ? resObj[0].confidence : 1;
        setLiveHeardText("Zuletzt gehört: „" + transcript.trim() + "“", commPaused);
        addLog(transcript, "user");
        processCommand(transcript, conf);
    };
    return true;
}

function startScenario() {
    try {
        if (typeof SCENARIOS === 'undefined' || !SCENARIOS.length) {
            addLog("Fehler: szenarien.js fehlt!", "alert");
            return;
        }
        finishOnboarding();
        toggleGuide(false);
        loadVoices();
        resetAedState();
        clearTimeout(thoraxSearchTimer); clearTimeout(bodycheckTimer); clearTimeout(speakFallbackTimer); clearTimeout(micRestartTimer);

        var chosen = null;
        isTargetedTestRun = false;
        if (selectedScenarioId && selectedScenarioId !== "random") {
            for (var sSearch = 0; sSearch < SCENARIOS.length; sSearch++) {
                if (SCENARIOS[sSearch].id === selectedScenarioId) {
                    chosen = SCENARIOS[sSearch];
                    isTargetedTestRun = true;
                    break;
                }
            }
        }

        if (!chosen) {
            var eligible = getEligibleScenarios();
            var pool = [];
            for (var i = 0; i < eligible.length; i++) {
                var w = weights[eligible[i].id] || 1;
                for (var j = 0; j < w; j++) pool.push(eligible[i]);
            }
            chosen = pool[Math.floor(Math.random() * pool.length)] || eligible[0];
        }

        currentScenario = chosen;
        interventionDone = false; isWorse = false; waitingForRRCount = false; waitingForHRCount = false;
        commPaused = false; lowConfidenceCount = 0;
        isReanimation = !!currentScenario.reanimation;
        cprStarted = false; ventilationStarted = false; cprPerformer = "none";
        befastChecked = false; onsetChecked = false; samplerChecked = false;
        bodycheckDone = false; bodycheckRunning = false;
        oxygenGiven = false; oxygenFlowLiters = 0; oxygenGivenAt = 0;
        completedActions = [];

        schemaDone = { x: false, a: false, b: false, c: false, d: false, e: false };
        updateSchemaPills();

        airwayBlocked = !!currentScenario.a_problem;
        advancedAirwayPlaced = false;
        hiddenBleedActive = !isReanimation && (Math.random() < 0.42);
        hiddenBleedStep = Math.floor(Math.random() * 5) + 1;
        bloodSweepCount = 0; hiddenBleedFound = false; hiddenBleedManualPressure = false; hiddenBleedTreated = false;

        var bleedLocs = [
            "am seitlichen Hals unter dem Kragen",
            "am ersten geprüften Oberarm",
            "am zweiten geprüften Unterarm",
            "am ersten geprüften Oberschenkel",
            "am zweiten geprüften Unterschenkel"
        ];
        hiddenBleedLocation = bleedLocs[hiddenBleedStep - 1];

        hiddenThoraxActive = !isReanimation && !hiddenBleedActive && !isTensionPneumoScenario(currentScenario) && (Math.random() < 0.35);
        hiddenThoraxType = (allowTensionPneumo && Math.random() < 0.5) ? "tension_pneumo" : "open_wound";
        var thoraxSites = [
            "an der rechten vorderen Brustwand unterhalb des Schlüsselbeins",
            "in der linken seitlichen Flanke unter dem Arm",
            "am Rücken rechts unterhalb des Schulterblatts",
            "am Rücken links paravertebral"
        ];
        hiddenThoraxLocation = thoraxSites[Math.floor(Math.random() * thoraxSites.length)];
        hiddenThoraxSearching = false; hiddenThoraxFound = false; hiddenThoraxTreated = false;

        mode = "active";
        syncOptionBarVisibility();
        requestWakeLock();
        handoverTranscript = ""; handoverRawTranscript = ""; logBox.innerHTML = "";
        document.getElementById('logCard').classList.remove('hidden');
        document.getElementById('rrBanner').classList.add('hidden');
        document.getElementById('handoverCard').classList.add('hidden');
        document.getElementById('debriefCard').classList.add('hidden');
        document.getElementById('ratingControls').classList.add('hidden');
        document.getElementById('nextScenarioBtn').classList.add('hidden');
        document.getElementById('heroBox').classList.add('hidden');
        document.getElementById('dispatchBox').classList.remove('hidden');
        document.getElementById('dispatchText').textContent = currentScenario.dispatch;
        setLiveHeardText("Zuletzt gehört: warte auf Stimme...", false);

        if (isTargetedTestRun) {
            addLog("Beta-Testlauf gestartet: " + currentScenario.title + " (Zufallsgewichtung bleibt unberührt).", "buddy");
        }

        startTime = Date.now();
        initScenarioBleeds(currentScenario, startTime);
        clearInterval(timerInterval);
        timerInterval = setInterval(updateTimer, 1000);

        setTimeout(function() {
            unlockAudioContext();
            if (!recognition) initSpeechRecognition();
            if (recognition) { try { recognition.start(); } catch (e) { setStatusMessage(getMicErrorGuidance('not-allowed'), '#ef4444'); } }
            speak(currentScenario.dispatch + " Starte jetzt mit deiner Beurteilung.", "app");
        }, 100);
    } catch (err) {
        addLog("Startfehler: " + err.message, "alert");
    }
}

function updateTimer() {
    var elapsed = Math.floor((Date.now() - startTime) / 1000);
    document.getElementById('timer').textContent = String(Math.floor(elapsed / 60)).padStart(2, '0') + ":" + String(elapsed % 60).padStart(2, '0');
    if (elapsed === 90 && !interventionDone && !isWorse && mode === "active") {
        isWorse = true;
        if (!isReanimation && currentScenario.canArrest && Math.random() < 0.55) {
            isReanimation = true;
            addLog("90 Sekunden ohne Basismassnahme – KREISLAUFSTILLSTAND!", "alert");
            speak("Achtung! Der Patient verliert das Bewusstsein und atmet nicht mehr normal. Atem- und Kreislaufstillstand – starte sofort die Reanimation!", "alert");
        } else if (isReanimation) {
            addLog("90 Sekunden ohne Reanimationsbeginn – kritischer Zeitverlust!", "alert");
            speak("Achtung, noch keine Herzdruckmassage eingeleitet – sofort mit der Reanimation beginnen!", "alert");
        } else {
            addLog("90 Sekunden ohne kritische Intervention - Verschlechterung!", "alert");
            speak("Achtung, der Zustand des Patienten verschlechtert sich sichtbar.", "alert");
        }
    }
}

function detectClosedLayer(clean) {
    var normLetter = " " + clean + " ";
    normLetter = normLetter
        .replace(/\b(ex|ix)\b/g, " x ")
        .replace(/\bxproblem\b/g, " x problem ")
        .replace(/\b(ah|ab|aha|eh|ae)\b(?=\s*(problem|versorgt|erkannt|kritisch|unauffaellig|kontrolliert|unter kontrolle|fertig|abgeschlossen|beendet|weiter))/g, " a ")
        .replace(/\b(a|ab|ah)problem\b/g, " a problem ")
        .replace(/\b(be|bee)\b/g, " b ")
        .replace(/\b(b|be|bee)problem\b/g, " b problem ")
        .replace(/\b(ze|ce|see)\b/g, " c ")
        .replace(/\b(c|ce|ze|see)problem\b/g, " c problem ")
        .replace(/\b(de|dee)\b/g, " d ")
        .replace(/\b(d|de|dee)problem\b/g, " d problem ")
        .replace(/\b(eh|ee|ih)\b/g, " e ")
        .replace(/\b(e|eh|ee|ih)problem\b/g, " e problem ");

    var layers = [
        { key: "x", names: ["x", "blutung", "blutungsproblem"] },
        { key: "a", names: ["a", "atemweg", "atemwege", "atemwegsproblem"] },
        { key: "b", names: ["b", "atmung", "atmungsproblem", "chest seal", "wunde abgeklebt"] },
        { key: "c", names: ["c", "kreislauf", "kreislaufproblem"] },
        { key: "d", names: ["d", "neurologie", "glukose", "glucose", "orale gabe", "aspirationsgefahr", "befast"] },
        { key: "e", names: ["e", "bodycheck", "sampler", "anamnese", "waermeerhalt"] }
    ];

    var statusWords = [
        "unauffaellig", "versorgt", "kontrolliert", "unter kontrolle", "behoben", "stabil",
        "stabilisiert", "gesichert", "frei", "fertig", "abgeschlossen", "beendet", "erhoben",
        "erkannt", "kritisch", "dokumentiert", "gestoppt", "abgeklebt",
        "keine massnahmen", "keine orale gabe", "aspirationsgefahr", "positiv", "negativ"
    ];

    for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        for (var n = 0; n < layer.names.length; n++) {
            var name = layer.names[n];
            var reKein = new RegExp("\\bkein[e]?\\s+" + name + "(?:\\s+problem)?\\b");
            if (reKein.test(normLetter)) return layer.key;

            var reName = new RegExp("\\b" + name + "(?:\\s+problem)?\\b");
            if (reName.test(normLetter) && hasAny(normLetter, statusWords)) {
                return layer.key;
            }
        }
    }

    if (/\b(?:a|ah|ab|atemweg(?:e)?)\s+(?:ist\s+|sind\s+)?(?:unter\s+kontrolle|kontrolliert|gesichert|frei|fertig|abgeschlossen|unauffaellig)\b/.test(normLetter)) return "a";

    if (/\bweiter\s+(mit|zu)\s+a\b/.test(normLetter)) return "x";
    if (/\bweiter\s+(mit|zu)\s+b\b/.test(normLetter)) return "a";
    if (/\bweiter\s+(mit|zu)\s+c\b/.test(normLetter)) return "b";
    if (/\bweiter\s+(mit|zu)\s+d\b/.test(normLetter)) return "c";
    if (/\bweiter\s+(mit|zu)\s+e\b/.test(normLetter)) return "d";
    if (/\b(xabcde|abcde|beurteilung|untersuchung|schema)\s+(fertig|abgeschlossen|beendet)\b/.test(normLetter)) return "e";

    return null;
}

function updateLiveHandoverUi() {
    var liveBox = document.getElementById('handoverLiveText');
    if (liveBox) {
        liveBox.textContent = handoverRawTranscript.trim() || "Warte auf deine gesprochene Übergabe...";
    }
    var st = analyzeHandoverStructure(handoverTranscript);
    var map = {
        "hoTag-diag": st.hasDiagnosis,
        "hoTag-abcde": st.hasAbcde,
        "hoTag-vitals": st.hasVitals,
        "hoTag-actions": st.hasActions,
        "hoTag-sampler": st.hasSampler
    };
    for (var id in map) {
        var el = document.getElementById(id);
        if (el) el.classList.toggle('hit', !!map[id]);
    }
}

function processCommand(cmd, confidence) {
    var clean = normalizeText(cmd);
    if (!clean) return;

    if (commPaused) {
        if (hasAny(clean, ["weiter funken", "funk frei", "funk fortsetzen", "funk an", "weiter gehts", "weiter geht es", "ich bin bereit"])) {
            commPaused = false;
            lowConfidenceCount = 0;
            setStatusMessage("Mikrofon aktiv - Buddy hört zu.", '');
            setLiveHeardText("Funkpause beendet – Kommandos aktiv", false);
            speak("Funkpause beendet, ich höre wieder zu.", "buddy");
        }
        return;
    }

    if (mode === "handover") {
        var endMatch = clean.match(/\b(uebergabe\s+(?:ist\s+)?(?:fertig|beendet|abgeschlossen|auswerten|ende)|rtw\s+uebergabe\s+fertig)\b/);
        if (endMatch) {
            var stripped = cmd.replace(/\b(übergabe|uebergabe|rtw[\s-]*übergabe|rtw[\s-]*uebergabe)\s+(?:ist\s+)?(?:fertig|beendet|abgeschlossen|auswerten|ende)\b/gi, "").trim();
            if (stripped) {
                handoverRawTranscript += " " + stripped;
                handoverTranscript += " " + normalizeText(stripped);
            }
            evaluateHandover();
        } else {
            handoverRawTranscript += " " + cmd.trim();
            handoverTranscript += " " + clean;
            updateLiveHandoverUi();
        }
        return;
    }
    if (mode !== "active") return;

    // While B counting is active, completion always wins over a new start trigger.
    if (rrCounting || waitingForRRCount) {
        var rrFinished = /\bich habe\b.*\b(?:fertig )?gezaehlt\b/.test(clean);
        var rrValue = clean.match(/\batemfrequenz\s+(\d+)\b/) ||
            clean.match(/\bich habe\s+(?:fertig\s+)?(\d+)\s+(?:atemzuege\s+)?gezaehlt\b/) ||
            clean.match(/^(\d+)(?:\s+(?:pro minute|atemzuege))?$/) ||
            (rrFinished && clean.match(/(\d+)/));
        if (rrFinished || rrValue) {
            stopBreathingCount(rrValue ? parseInt(rrValue[1], 10) : null);
            return;
        }
    }

    if (hasAny(clean, ["funkpause", "funk pause", "kurz pause", "sprechpause", "kurz sortieren", "kurz notieren"])) {
        commPaused = true;
        setStatusMessage("Funkpause aktiv – sag 'Weiter funken' für Kommandos.", '#f59e0b');
        setLiveHeardText("Funkpause aktiv – sag „Weiter funken“", true);
        speak("Funkpause aktiv. Sag 'Weiter funken', wenn du wieder Kommandos geben willst.", "buddy");
        return;
    }

    if (awaitingBleedSearchConfirmation && /\bich (suche|untersuche)\b/.test(clean) &&
        !/\b(kein\w*|nicht)\b/.test(clean) && !detectRegionInfo(clean).bodyPart &&
        !hasAny(clean, ["blutung", "wunde", "druckverband", "tourniquet", "packing"])) {
        awaitingBleedSearchConfirmation = false;
        lowConfidenceCount = 0;
        recordAction("Suche nach weiteren Blutungen bestätigt");
        speak("Verstanden, du suchst nach weiteren Blutungen. Melde mir deinen Befund.", "buddy");
        return;
    }

    if (/\b(blutung|wunde)\b.*\b(versorgen|behandeln|stoppen)\b/.test(clean) &&
        !hasAny(clean, ["druckverband", "tourniquet", "packing", "tamponade", "kompression", "druck"])) {
        pendingBleedMaterialLocation = clean;
        speak("Welches Material oder welche Maßnahme nutzt du: Druckverband, Tourniquet oder Wundpacking? Nenne auch die Stelle.", "buddy");
        return;
    }
    if (pendingBleedMaterialLocation && hasAny(clean, ["druckverband", "tourniquet", "wundpacking", "kompression", "druck"])) {
        clean += " " + pendingBleedMaterialLocation;
        pendingBleedMaterialLocation = "";
    }
    if (pendingBleedReport && detectRegionInfo(clean).bodyPart) {
        pendingBleedReport = false;
        clean = "weitere blutung " + clean;
    }
    if ((hasAny(clean, ["weitere blutung", "zweite blutung", "blutung entdeckt", "blutung gefunden"]) || (/\bblutung\b/.test(clean) && detectRegionInfo(clean).bodyPart)) &&
        !hasAny(clean, ["kein", "nicht", "druckverband", "tourniquet", "packing", "druck", "kompression"])) {
        var foundReg = detectRegionInfo(clean);
        if (!foundReg.bodyPart) { pendingBleedReport = true; speak("Wo genau sitzt die weitere Blutung?", "buddy"); return; }
        var alreadyKnown = activeBleeds.some(function(b) {
            return b.bodyPart === foundReg.bodyPart && (!foundReg.side || !b.side || b.side === foundReg.side);
        });
        if (!alreadyKnown) {
            registerHiddenBleedFound(foundReg.label, foundReg.bodyPart === "hals" ? 1 : foundReg.bodyPart === "arm" ? 2 : 4);
            activeBleeds[activeBleeds.length - 1].source = "Durch dich erkannt";
        }
        renderBleedTracking();
        speak("Weitere Blutung an " + foundReg.label + " ist offen. Welche Maßnahme und welches Material nutzt du?", "buddy");
        return;
    }
    if (pendingBleedLocationBleedId && resolvePendingBleedLocation(clean)) {
        lowConfidenceCount = 0;
        return;
    }

    if (isNeckCompressionContinuation(clean) && confirmNeckCompressionContinuation(clean)) {
        lowConfidenceCount = 0;
        return;
    }

    if (waitingForRRCount) {
        var rrFinished = /\bich habe\b.*\b(?:fertig )?gezaehlt\b/.test(clean);
        var rrValue = clean.match(/\batemfrequenz\s+(\d+)\b/) ||
            clean.match(/\bich habe\s+(?:fertig\s+)?(\d+)\s+(?:atemzuege\s+)?gezaehlt\b/) ||
            clean.match(/^(\d+)(?:\s+(?:pro minute|atemzuege))?$/) ||
            (rrFinished && clean.match(/(\d+)/));
        if (rrFinished || rrValue) {
            stopBreathingCount(rrValue ? parseInt(rrValue[1], 10) : null);
            return;
        }
    }

    if (waitingForHRCount) {
        var hm = clean.match(/(\d+)/);
        if (hm) {
            waitingForHRCount = false;
            lowConfidenceCount = 0;
            var uHR = parseInt(hm[1], 10);
            recordAction("Pulsfrequenz gezählt (" + uHR + "/min)");
            if (Math.abs(uHR - expectedHR) <= 4) speak("Verstanden, Pulsfrequenz " + uHR + " pro Minute korrekt.", "buddy");
            else speak("Du hast " + uHR + " gezählt, tatsächlich sind es " + expectedHR + " pro Minute.", "alert");
            return;
        }
    }

    var buddyTakesCpr = (
        (hasAny(clean, ["buddy", "partner", "kollege", "du"]) && hasAny(clean, ["herzdruckmassage", "thoraxkompression", "kompression", "drueck", "reanimation"])) ||
        hasAny(clean, ["uebernimm die herzdruckmassage", "uebernimm das druecken", "ich beatme"])
    );
    var buddyTakesVent = (
        (hasAny(clean, ["buddy", "partner", "kollege", "du"]) && hasAny(clean, ["beatmung", "beatme", "beutel", "maske"])) ||
        hasAny(clean, ["uebernimm die beatmung", "ich druecke"])
    );
    var roleSwap = hasAny(clean, ["wechsel", "tausch", "positionen tauschen", "abloesen", "abloesung"]);

    if (buddyTakesCpr || (roleSwap && cprPerformer === "user")) {
        isReanimation = true;
        cprStarted = true;
        cprPerformer = "buddy";
        recordAction("Team-CPR: Buddy drückt, Du beatmest");
        if (!interventionDone) {
            interventionDone = true;
            addLog("Kritische Basismassnahme (HERZDRUCKMASSAGE durch Buddy) bestätigt!", "buddy");
        }
        scheduleRtwArrival();
        speak("Verstanden, ich übernehme sofort die Herzdruckmassage mit 100 bis 120 pro Minute – du übernimmst Atemweg und Beatmung!", "buddy");
        return;
    }

    if (buddyTakesVent || (roleSwap && cprPerformer === "buddy")) {
        isReanimation = true;
        cprStarted = true;
        ventilationStarted = true;
        cprPerformer = "user";
        recordAction("Team-CPR: Du drückst, Buddy beatmet");
        if (!interventionDone) {
            interventionDone = true;
            addLog("Kritische Basismassnahme (HERZDRUCKMASSAGE) bestätigt!", "buddy");
        }
        scheduleRtwArrival();
        if (advancedAirwayPlaced) {
            speak("Verstanden, ich übernehme die Beatmung über den liegenden Atemweg – alle 6 Sekunden ein Hub, du drückst durchgehend!", "buddy");
        } else {
            speak("Verstanden, ich übernehme die Beutel-Masken-Beatmung im Wechsel 30 zu 2 – du drückst!", "buddy");
        }
        return;
    }

    if (hasAny(clean, ["herzdruckmassage", "thoraxkompression", "reanimation", "cpr", "druecken"])) {
        isReanimation = true;
        cprStarted = true;
        if (cprPerformer === "none") cprPerformer = "user";
        recordAction("Herzdruckmassage eingeleitet");
        if (!interventionDone) {
            interventionDone = true;
            addLog("Kritische Basismassnahme (HERZDRUCKMASSAGE) bestätigt!", "buddy");
        }
        scheduleRtwArrival();
        speak("Verstanden, Herzdruckmassage läuft mit 100 bis 120 pro Minute, Drucktiefe 5 bis 6 Zentimeter.", "buddy");
        return;
    }

    if (hasAny(clean, ["beatmungsbeutel", "ambu beutel", "ambubeutel", "beutel maske", "beutelmaske", "maske beutel"])) {
        recordAction("Beatmungsbeutel angeschlossen");
        if (hasAny(clean, ["beatme", "30 zu 2", "30 2", "uebernimm"])) {
            ventilationStarted = true;
            if (isReanimation && !interventionDone) {
                interventionDone = true;
                addLog("Kritische Basismassnahme (BEATMUNG) bestätigt!", "buddy");
            }
            speak("Verstanden, Beatmungsbeutel angeschlossen – Beatmung im Wechsel 30 zu 2 läuft.", "buddy");
        } else {
            speak("Verstanden, Beatmungsbeutel mit Reservoir und Sauerstoff ist angeschlossen und einsatzbereit.", "buddy");
        }
        return;
    }

    if (hasAny(clean, ["30 zu 2", "30 2", "beatmung", "beatmen"])) {
        ventilationStarted = true;
        recordAction("Beatmung (30:2 / kontinuierlich)");
        if (isReanimation && !interventionDone) {
            interventionDone = true;
            addLog("Kritische Basismassnahme (BEATMUNG) bestätigt!", "buddy");
        }
        speak(advancedAirwayPlaced
            ? "Verstanden, kontinuierliche Beatmung alle 6 Sekunden bei durchgehender Herzdruckmassage."
            : "Verstanden, Beatmung im Wechsel 30 zu 2.", "buddy");
        return;
    }

    if (hasAny(clean, ["schock abgeben", "schock ausloesen", "schock druecken", "alle weg"])) {
        if (aedMode === "virtual" && aedShockRecommended) {
            deliverAedShock();
        } else if (aedMode === "physical") {
            aedShockCount++;
            recordAction("AED-Schock (#" + aedShockCount + ")");
            addLog("Schock am physischen AED-Trainer dokumentiert.", "buddy");
            speak("Verstanden, Schockabgabe dokumentiert, direkt weiter mit der Herzdruckmassage.", "buddy");
        } else {
            speak("Aktuell ist kein Schock vom AED freigegeben.", "buddy");
        }
        return;
    }

    if (hasAny(clean, ["aed", "defibrillator", "defi", "elektroden", "pads", "peds", "pets", "klebe", "geklebt"])) {
        if (hasAny(clean, ["kein aed", "keinen aed", "ohne aed", "kein defi", "ohne defi"])) {
            clearTimeout(aedFetchTimer);
            aedMode = "none";
            recordAction("CPR ohne AED (kein AED verfügbar)");
            addLog("Reanimation ohne AED bis zum Eintreffen des RTW.", "buddy");
            speak("Verstanden, kein AED verfügbar – wir reanimieren durchgehend im Wechsel 30 zu 2 bis der RTW eintrifft.", "buddy");
            return;
        }
        if (hasAny(clean, ["angelegt", "klebe", "geklebt", "aufgeklebt", "angeschaltet", "eingeschaltet", "bereit", "analyse", "pads", "peds", "pets", "elektroden"])) {
            clearTimeout(aedFetchTimer);
            aedMode = "physical";
            recordAction("AED-Trainer / Pads angelegt");
            if (isReanimation && !interventionDone) interventionDone = true;
            addLog("Physischer AED-Trainer erkannt – Smartphone-AED bleibt stumm, 2-Minuten-Timer gestartet.", "buddy");
            speak("Verstanden, eigener AED-Trainer angelegt. Ich halte den Funk frei für dein Gerät und starte den 2-Minuten-Timer.", "buddy");
            startAedCycleTimer(true);
            return;
        }
        if (hasAny(clean, ["hol", "hole", "holen", "holt", "bring", "bringe", "bringen", "besorg", "besorgen", "such", "suchen", "organisier", "beschaff"])) {
            if (aedMode === "fetching" || aedMode === "virtual") {
                speak("AED ist bereits auf dem Weg beziehungsweise schon im Einsatz.", "buddy");
                return;
            }
            aedMode = "fetching";
            recordAction("AED angefordert");
            var fetchSec = Math.floor(Math.random() * 21) + 20;
            addLog("AED wird geholt (Ankunft in ca. " + fetchSec + "s)...", "buddy");
            speak("Verstanden, AED wird geholt – führe solange die Herzdruckmassage fort.", "buddy");
            clearTimeout(aedFetchTimer);
            aedFetchTimer = setTimeout(function() {
                if (mode !== "active" || aedMode !== "fetching") return;
                if (Math.random() < 0.80) {
                    aedMode = "virtual";
                    recordAction("AED eingetroffen & geklebt");
                    addLog("AED eingetroffen! Starte Smartphone-AED-Simulation...", "alert");
                    speak("AED ist da, Elektroden sind auf dem entblössten Brustkorb geklebt!", "buddy", function() {
                        runVirtualAedAnalysis();
                    });
                } else {
                    aedMode = "none";
                    addLog("Kein AED vor Ort verfügbar – Reanimation ohne AED fortsetzen!", "alert");
                    speak("Achtung, der Wandkasten ist leer – kein AED vor Ort! Führe die Reanimation ohne AED bis zum Eintreffen des RTW fort.", "alert");
                }
            }, fetchSec * 1000);
            return;
        }
    }

    if (hasAny(clean, ["ansprech", "hoeren sie", "alles in ordnung", "hallo", "wach", "reagiert", "reaktion", "schmerzreiz", "bewusstlos"]) && clean.indexOf("bewusstsein") === -1 && clean.indexOf("pupille") === -1) {
        recordAction("Bewusstseinsprüfung");
        if (isReanimation) {
            speak("Patient reagiert nicht auf Ansprache und Schmerzreiz, keine normale Atmung erkennbar – Atem- und Kreislaufstillstand!", "alert");
            return;
        }
        speak(currentScenario.responsive || "Patient reagiert auf Ansprache.", "app");
        return;
    }
    if (hasAny(clean, ["autoinjektor", "auto injektor", "notfallset", "adrenalin", "epipen", "epi pen", "allergiepass", "eigenmedikation"])) {
        speak("Der Patient hat leider kein eigenes Notfallset und keinen Autoinjektor dabei.", "app");
        return;
    }
    if (hasAny(clean, ["atemfrequenz", "atemzuege"]) ||
        (clean.indexOf("auszaehlen") !== -1 && clean.indexOf("puls") === -1) ||
        (hasAny(clean, ["zaehle", "zaehlen"]) && hasAny(clean, ["atmung", "atem"]) && clean.indexOf("puls") === -1)) {
        expectedRR = getCountingRR();
        addLog("Starte freie Atemzählung...", "buddy");
        playBreathingAudio(expectedRR, currentScenario.breathSoundType || "normal");
        return;
    }

    if (hasAny(clean, ["blutdruck", "rr messen", "rr messung"])) {
        var bloodPressure = parseCirculationMetrics();
        recordAction("Blutdruck gemessen");
        speak(bloodPressure.sys + "/" + bloodPressure.dia + " mmHg", "app");
        return;
    }

    if (hasAny(clean, ["puls auszaehlen", "puls zaehlen", "pulsfrequenz auszaehlen", "pulsfrequenz zaehlen", "radialispuls auszaehlen", "radialispuls zaehlen"])) {
        var radialEvalCount = getRadialPulseAssessment();
        if (!radialEvalCount.palpable) {
            recordAction("Radialispuls geprüft (nicht tastbar)");
            speak(radialEvalCount.text, "alert");
            return;
        }
        expectedHR = radialEvalCount.hr;
        addLog("Starte 10-Sekunden-Pulsmessung (Soll: " + expectedHR + "/min)...", "buddy");
        playPulseAudio(expectedHR);
        return;
    }

    if (hasAny(clean, ["radialispuls", "radialis", "handgelenk puls", "puls tasten", "puls fuehlen", "pulsqualitaet", "puls qualitaet"])) {
        var radialEval = getRadialPulseAssessment();
        recordAction(radialEval.palpable ? "Radialispuls getastet" : "Radialispuls nicht tastbar");
        speak(radialEval.text, radialEval.alert ? "alert" : "app");
        return;
    }

    if (hasAny(clean, ["recap", "rekap", "rekapillarisierung"])) {
        recordAction("Recap-Zeit geprüft");
        if (isReanimation) { speak("Kein Kreislauf vorhanden – Reanimation läuft.", "alert"); return; }
        speak(isWorse ? (currentScenario.recap_worse || currentScenario.recap) : (currentScenario.recap || "Recap-Zeit unauffällig unter 2 Sekunden."), "app");
        return;
    }
    if (hasAny(clean, ["pupillenreaktion", "pupillen lichtreaktion", "pupillen leuchten", "pupillencheck", "pupillen pruefen", "pupillen untersuchen", "pupillenreaktion pruefen"])) {
        recordAction("Pupillenreaktion geprüft");
        speak(currentScenario.pupil_reaction || "Pupillen beidseits isokor und mittelweit mit prompter Lichtreaktion.", "app");
        return;
    }

    if (hasAny(clean, ["blutzucker", "glukose", "glucose", "zucker"]) || /\bbz\b/.test(clean)) {
        recordAction("Blutzucker gemessen");
        if (currentScenario.bz) {
            speak("Blutzucker beträgt " + currentScenario.bz + ".", "app");
            return;
        }
        var dStr = currentScenario.d || "";
        var bzMatch = dStr.match(/(?:blutzucker|bz|glukose|glucose)\s*[:=]?\s*(\d+(?:[.,]\d+)?\s*(?:mg\/dl|mmol\/l)?)/i);
        if (bzMatch) {
            speak("Blutzucker beträgt " + bzMatch[1].trim() + ".", "app");
        } else {
            speak("Blutzucker im Normbereich bei 104 mg/dl.", "app");
        }
        return;
    }

    var befastKeywords = [
        "befast", "fast schema", "fast test", "fast", "schlaganfall", "apoplex",
        "gleichgewicht", "schwindel", "sehstoerung", "doppelbilder", "gesichtsfeld",
        "laecheln", "mundwinkel", "mimik", "armvorhalte", "arme heben", "arme vorhalten",
        "haendedruck", "sprache prüfen", "nachsprechen", "sprachstoerung"
    ];
    if (hasAny(clean, befastKeywords)) {
        if (isReanimation) {
            speak("Unter Reanimation kein BEFAST-Schema möglich.", "app");
            return;
        }
        befastChecked = true;
        recordAction("BEFAST-Schema geprüft");
        for (var bIdx = 0; bIdx < currentScenario.criticalAction.length; bIdx++) {
            var bCrit = currentScenario.criticalAction[bIdx];
            if ((bCrit === "befast" || bCrit === "fast") && !interventionDone) {
                interventionDone = true;
                addLog("Kritische Basismassnahme (BEFAST-SCHEMA) bestätigt!", "buddy");
            }
        }
        if (currentScenario.befast) {
            speak(currentScenario.befast, "alert");
        } else {
            speak("BEFAST unauffällig: Gleichgewicht und Sehen ohne Ausfälle, Gesicht symmetrisch, beide Arme werden stabil gehalten, Sprache klar und verständlich.", "app");
        }
        return;
    }

    if (hasAny(clean, ["symptombeginn", "last seen well", "zuletzt gesund", "seit wann", "wann hat es angefangen", "wann begonnen", "zeitfenster"])) {
        onsetChecked = true;
        recordAction("Symptombeginn (Last Seen Well) erfragt");
        if (currentScenario.onset) {
            speak(currentScenario.onset, "app");
        } else {
            speak("Die Beschwerden haben akut vor etwa 20 Minuten begonnen, vorher war der Patient beschwerdefrei.", "app");
        }
        return;
    }

    if (hasAny(clean, ["sampler", "anamnese", "vorgeschichte"])) {
        samplerChecked = true;
        recordAction("SAMPLER-Anamnese erhoben");
        speak("SAMPLER-Anamnese: " + currentScenario.e, "app");
        return;
    }

    var samplerSingleMap = [
        { aspect: "allergien", keys: ["allergie", "allergien", "unvertraeglichkeit", "unvertraeglichkeiten"] },
        { aspect: "medikamente", keys: ["medikament", "medikamente", "tabletten", "dauermedikation", "nehmen sie ein", "nimmt er", "nimmt sie"] },
        { aspect: "vorerkrankungen", keys: ["vorerkrankung", "vorerkrankungen", "krankheiten", "vorbelastung"] },
        { aspect: "mahlzeit", keys: ["mahlzeit", "gegessen", "getrunken", "nuechtern", "letzte essen", "letztes essen"] },
        { aspect: "ereignis", keys: ["ereignis", "was ist passiert", "wie ist es passiert", "ausloeser"] },
        { aspect: "risikofaktoren", keys: ["risikofaktor", "risikofaktoren", "rauchen", "raucher"] },
        { aspect: "symptome", keys: ["symptome", "beschwerden", "was tut weh", "wo tut es weh"] }
    ];
    for (var sMapIdx = 0; sMapIdx < samplerSingleMap.length; sMapIdx++) {
        if (hasAny(clean, samplerSingleMap[sMapIdx].keys)) {
            samplerChecked = true;
            var asp = samplerSingleMap[sMapIdx].aspect;
            recordAction("SAMPLER (" + asp.charAt(0).toUpperCase() + asp.slice(1) + ")");
            speak(extractSamplerPart(asp), "app");
            return;
        }
    }

    var bodycheckPhrases = [
        "bodycheck", "kopf bis fuss", "ganzkoerper", "körperliche untersuchung", "dcap",
        "körper komplett", "komplett untersuchen", "komplett checken", "komplett abchecken"
    ];
    if (hasAny(clean, bodycheckPhrases)) {
        if (bodycheckRunning) {
            speak("Der Bodycheck von Kopf bis Fuß läuft noch, einen Moment...", "buddy");
            return;
        }
        if (bodycheckDone) {
            speak(getBodycheckResponse(), "app");
            return;
        }
        bodycheckRunning = true;
        recordAction("Bodycheck (Kopf bis Fuß)");
        addLog("Vollständiger Bodycheck (Schädel, HWS, Thorax/Abdomen, Becken, Extremitäten) läuft (12s)...", "buddy");
        speak("Verstanden, führe vollständigen Bodycheck von Kopf bis Fuß durch...", "buddy");
        clearTimeout(bodycheckTimer);
        bodycheckTimer = setTimeout(function() {
            bodycheckRunning = false;
            bodycheckDone = true;
            if (mode !== "active") return;
            speak(getBodycheckResponse(), "app");
        }, 12000);
        return;
    }

    if (hasAny(clean, ["kein blut", "keine wunde", "haende sauber"])) {
        var prevCount = bloodSweepCount;
        if (clean.indexOf("hals") !== -1) bloodSweepCount = Math.max(bloodSweepCount + 1, 1);
        else if (clean.indexOf("arm") !== -1) bloodSweepCount = bloodSweepCount < 2 ? 2 : 3;
        else if (clean.indexOf("bein") !== -1) bloodSweepCount = bloodSweepCount < 4 ? 4 : 5;
        else {
            var bM = clean.match(/kein blut/g), wM = clean.match(/keine wunde/g), aM = clean.match(/kein blut|keine wunde|haende sauber/g);
            var hits = (bM && wM) ? Math.max(bM.length, wM.length) : (aM ? aM.length : 1);
            bloodSweepCount += hits;
        }
        if (bloodSweepCount >= 5) recordAction("Blood-Sweep (x) vollständig");
        if (hiddenBleedActive && !hiddenBleedFound && prevCount < hiddenBleedStep && bloodSweepCount >= hiddenBleedStep) {
            hiddenBleedFound = true; schemaDone.x = false; updateSchemaPills();
            registerHiddenBleedFound(hiddenBleedLocation, hiddenBleedStep);
            addLog("MODERATION (Schritt " + hiddenBleedStep + "): Blut an Handschuhen " + hiddenBleedLocation + "!", "alert");
            speak("Stopp! Frisches Blut an deinen Handschuhen - stark blutende Wunde " + hiddenBleedLocation + "!", "alert");
        } else if (hiddenBleedActive && hiddenBleedFound && !hiddenBleedTreated) {
            speak("Achtung, die entdeckte Blutung " + hiddenBleedLocation + " ist noch nicht dauerhaft versorgt!", "alert");
        }
        return;
    }

    var thoraxRegions = ["box", "oberkoerper", "thorax", "brustkorb", "brust", "flanke", "ruecken", "leiste", "stichwunde", "schusswunde"];
    var thoraxVerbs = ["check", "untersuch", "pruef", "abtast", "freimach", "frei mach", "entkleid", "inspektion", "anschauen", "ansehen", "absuch", "suchen", "kontrollier"];
    if (hasAny(clean, thoraxRegions) && hasAny(clean, thoraxVerbs)) {
        if (hiddenThoraxSearching) { speak("Suche läuft noch, schau weiter nach...", "buddy"); return; }
        if (hiddenThoraxFound) {
            speak(hiddenThoraxType === "open_wound" ? ("Du hast bereits die luftziehende Stichwunde " + hiddenThoraxLocation + " entdeckt.") : "Du hast bereits die Zeichen eines Spannungspneumothorax entdeckt.", "alert");
            return;
        }
        hiddenThoraxSearching = true;
        recordAction("Box/Oberkörper/Rücken/Leiste inspiziert");
        var delaySec = Math.floor(Math.random() * 21) + 10;
        addLog("Box-, Rücken- und Leisteninspektion läuft (" + delaySec + "s)...", "buddy");
        speak("Suche läuft, prüfe Box, Flanken und Rücken...", "buddy");
        clearTimeout(thoraxSearchTimer);
        thoraxSearchTimer = setTimeout(function() {
            hiddenThoraxSearching = false;
            if (mode !== "active") return;
            if (hiddenThoraxActive) {
                hiddenThoraxFound = true; schemaDone.b = false; updateSchemaPills();
                if (hiddenThoraxType === "open_wound") {
                    addLog("MODERATION (B nach " + delaySec + "s): Offene Thoraxwunde " + hiddenThoraxLocation + "!", "alert");
                    speak("Stopp! Du entdeckst " + hiddenThoraxLocation + " eine blubbernde, luftziehende Stichwunde!", "alert");
                } else {
                    addLog("MODERATION (B nach " + delaySec + "s): Spannungspneumothorax-Zeichen entdeckt!", "alert");
                    speak("Achtung! Einseitig fehlendes Atemgeräusch, hypersonorer Klopfschall und gestaute Halsvenen!", "alert");
                }
            } else {
                speak(currentScenario.b_inspect || "Box, Rücken und Leiste unauffällig.", "app");
            }
        }, delaySec * 1000);
        return;
    }

    if (hasAny(clean, ["pulsoxi", "saettigung", "spo2", "fingerclip", "sauerstoffwert"])) {
        recordAction("Pulsoximetrie (SpO2)");
        if (isReanimation) { speak("Unter Reanimation keine zuverlässige Pulsoximetrie ableitbar.", "app"); return; }
        if (hiddenThoraxActive && hiddenThoraxFound && !hiddenThoraxTreated) {
            speak(oxygenGiven
                ? "Pulsoximeter zeigt trotz Sauerstoffgabe weiterhin kritische 85 Prozent bei einer Herzfrequenz von 136 pro Minute!"
                : "Pulsoximeter zeigt kritische 84 Prozent bei einer Herzfrequenz von 136 pro Minute.", "alert");
            return;
        }
        var spo2Eval = getReevaluatedSpo2Response();
        speak(spo2Eval.text, spo2Eval.alert ? "alert" : "app");
        return;
    }

    if (hasAny(clean, ["sauerstoff", "o2"]) && clean.indexOf("wert") === -1 && clean.indexOf("saettigung") === -1) {
        var lM = clean.match(/(\d+)/);
        var flow = lM ? parseInt(lM[1], 10) : 0;
        if (!oxygenGiven) {
            oxygenGiven = true;
            oxygenGivenAt = Date.now();
        }
        if (flow > 0) oxygenFlowLiters = flow;
        recordAction(flow > 0 ? ("Sauerstoff (" + flow + " L/min)") : "Sauerstoffgabe");
        for (var cIdx = 0; cIdx < currentScenario.criticalAction.length; cIdx++) {
            if (currentScenario.criticalAction[cIdx] === "sauerstoff" && !interventionDone) {
                interventionDone = true; addLog("Kritische Basismassnahme (SAUERSTOFF) bestätigt!", "buddy");
            }
        }
        speak(flow > 0
            ? ("Verstanden, " + flow + " Liter Sauerstoff werden verabreicht. Reevaluiere das Pulsoximeter in etwa 20 Sekunden.")
            : "Verstanden, Sauerstoff wird verabreicht. Reevaluiere das Pulsoximeter in etwa 20 Sekunden.", "buddy");
        return;
    }

    var actions = [
        { keywords: ["entlastungspunktion", "thoraxentlastung", "thoraxpunktion", "nadeldekompression", "dekompression", "monaldi", "buelau"], type: "decompression", tag: "Entlastungspunktion (Thorax)", reply: "Verstanden, Entlastungspunktion wird durchgeführt – Luft entweicht zischend, der Brustkorb entlastet sich." },
        { keywords: ["chest seal", "chestseal", "thoraxpflaster", "ventilpflaster", "luftdicht abkleben"], type: "thorax", tag: "Chest Seal", reply: "Verstanden, Chest Seal mit Ventil ist luftdicht aufgeklebt." },
        { keywords: ["tourniquet", "turniquet", "turniket", "turnikett", "turnikee", "turnike", "toniquet", "tonikett", "tourniket", "tuernik", "tunike", "turni", "abbinder", "abbinden", "abgebunden"], type: "tourniquet", tag: "Tourniquet angelegt", reply: "Verstanden, Tourniquet wird angelegt und Uhrzeit notiert." },
        { keywords: ["wundpacking", "gaze stopfen", "gaze einbringen", "haemostyptikum"], type: "packing", tag: "Wundpacking", reply: "Verstanden, Wundpacking wird eingebracht." },
        { keywords: ["druckverband"], type: "bleed", tag: "Druckverband", reply: "Verstanden, Druckverband wird angelegt." },
        { keywords: ["hands on red", "hand on red", "hans on red", "hands on read", "hands on rett", "manueller druck", "manuelle kompression", "direkter druck", "direkte kompression", "kompression", "manuell abdruecken", "wunde abdruecken", "blutung abdruecken", "abdruecken", "hand auf die wunde", "hand auf die blutung"], type: "manual_pressure", tag: "Hands on Red / Manueller Druck", reply: "Verstanden, Hands on Red – manueller Druck auf die Blutung steht." },
        { keywords: ["larynxtubus", "laringstubus", "larynx", "larinx", "larings", "supraglottisch"], type: "advanced_airway", tag: "Larynxtubus platziert", reply: "Verstanden, Larynxtubus ist eingeführt, geblockt und lagekontrolliert." },
        { keywords: ["igel", "i gel"], type: "advanced_airway", tag: "i-gel-Maske platziert", reply: "Verstanden, i-gel-Maske ist platziert, Atemwege gesichert." },
        { keywords: ["guedel", "guedeltubus", "guertel", "mundtubus"], type: "airway", tag: "Guedel-Tubus", reply: "Verstanden, Guedel-Tubus ist eingesetzt, Atemwege frei." },
        { keywords: ["wendl", "wendel", "nasentubus"], type: "airway", tag: "Wendl-Tubus", reply: "Verstanden, Wendl-Tubus ist eingesetzt, Atemwege frei." },
        { keywords: ["esmarch", "ueberstrecken", "kinn anheben"], type: "airway", tag: "Esmarch-Handgriff", reply: "Verstanden, Atemwege werden durch Esmarch-Handgriff freigehalten." },
        { keywords: ["absaugen", "absaugung"], type: "airway", tag: "Mundraum abgesaugt", reply: "Verstanden, Mundraum wird abgesaugt." },
        { keywords: ["seitenlage"], type: "airway", tag: "Stabile Seitenlage", reply: "Verstanden, Patient wird in stabile Seitenlage gedreht." },
        { keywords: ["kuehlen", "eis", "kuehlpack"], type: "other", tag: "Kühlung", reply: "Verstanden, Kühlung wird durchgeführt." },
        { keywords: ["oberkoerper hoch", "oberkoerper erhoeht", "oberkoerper lagern", "halbsitzend", "sitzend lagern"], type: "other", tag: "Oberkörperhochlagerung", reply: "Verstanden, Oberkörper wird erhöht gelagert." },
        { keywords: ["schocklage", "beine hoch"], type: "other", tag: "Schocklage", reply: "Verstanden, Patient wird in Schocklage gebracht." },
        { keywords: ["waerme", "decke", "rettungsdecke"], type: "other", tag: "Wärmeerhalt (Rettungsdecke)", reply: "Verstanden, Wärmeerhalt mit Rettungsdecke ist sichergestellt." },
        { keywords: ["notarzt", "nef"], type: "other", tag: "Notarzt nachgefordert", reply: "Verstanden, Notarzt wird über Leitstelle nachgefordert." }
    ];

    var matchedActionReply = null;
    for (var aIdx = 0; aIdx < actions.length; aIdx++) {
        var act = actions[aIdx];
        if (hasAny(clean, act.keywords)) {
            if (act.type === "decompression" && !allowTensionPneumo) {
                speak("Hinweis: Die Entlastungspunktion ist aktuell deaktiviert, da sie keine reguläre First-Responder-Massnahme ist.", "alert");
                return;
            }
            var spokenLoc = detectRegionInfo(clean);
            var openBleed = findOpenBleedTarget(spokenLoc);
            if (act.type === "manual_pressure") {
                hiddenBleedManualPressure = true;
                if (hiddenBleedFound && !hiddenBleedTreated) addLog("Sofortmassnahme: Manueller Druck auf entdeckte Blutung!", "buddy");
            }
            recordAction(spokenLoc.label ? (act.tag + " (" + spokenLoc.label + ")") : act.tag);
            if (act.type === "decompression" && hiddenThoraxFound && hiddenThoraxType === "tension_pneumo" && !hiddenThoraxTreated) {
                hiddenThoraxTreated = true;
                addLog("Spannungspneumothorax durch Entlastungspunktion behoben!", "buddy");
            }
            if (act.type === "thorax" && hiddenThoraxFound && !hiddenThoraxTreated) { hiddenThoraxTreated = true; addLog("Thoraxwunde mit Chest Seal versorgt!", "buddy"); }
            var bleedRes = { bleedId: null, needsLocationPrompt: false, needsNeckCompressionHint: false };
            if (act.type === "bleed" || act.type === "tourniquet" || act.type === "packing" || act.type === "manual_pressure") {
                bleedRes = handleBleedDefinitiveTreatment(act, clean);
                if (bleedRes.invalidTool) {
                    speak("Am Hals und im Junktionalbereich kein Tourniquet! Nutze gezielte Wundkompression, geeignetes Wundpacking und Gegendruck; am Hals nicht zirkulär abbinden.", "alert");
                    return;
                }
            }
            if (act.type === "advanced_airway") {
                advancedAirwayPlaced = true;
                if (airwayBlocked) { airwayBlocked = false; addLog("Atemwegsverlegung durch supraglottische Atemwegshilfe behoben!", "buddy"); }
            }
            if (act.type === "airway" && airwayBlocked) { airwayBlocked = false; addLog("Atemwegsverlegung behoben!", "buddy"); }
            for (var crIdx = 0; crIdx < currentScenario.criticalAction.length; crIdx++) {
                var crit = currentScenario.criticalAction[crIdx];
                if ((clean.indexOf(crit) !== -1 || (act.type === "decompression" && (crit.indexOf("entlastung") !== -1 || crit.indexOf("punktion") !== -1)) || (act.type === "tourniquet" && crit === "tourniquet") || (act.type === "packing" && (crit === "wundpacking" || crit === "tamponade" || crit === "wundtamponade")) || (act.type === "manual_pressure" && (crit === "manueller druck" || crit === "manuelle kompression"))) && !interventionDone) {
                    interventionDone = true;
                    addLog("Kritische Basismassnahme (" + act.tag.toUpperCase() + ") bestätigt!", "buddy");
                }
            }
            matchedActionReply = act.reply;
            if (bleedRes.needsNeckCompressionHint) {
                matchedActionReply += " Wie hältst du gezielte Wundkompression und Gegendruck aufrecht? Am Hals nicht zirkulär abbinden.";
            }
            if (bleedRes.needsLocationPrompt) {
                matchedActionReply += " An welcher Extremität oder Stelle genau?";
            }
            if (bleedRes.bleedId && !bleedRes.needsLocationPrompt && !bleedRes.needsNeckCompressionHint) {
                matchedActionReply += act.type === "manual_pressure" ? " Blutung bleibt bis zur definitiven Versorgung offen. Welches Material nutzt du?" : " " + askForFurtherBleeds();
            }
            renderBleedTracking();
            break;
        }
    }

    var closedKey = detectClosedLayer(clean);
    if (closedKey) {
        if (closedKey === "x" && activeBleeds.some(function(b) { return !bleedIsControlled(b); })) {
            speak("X noch offen: Lokalisation, geeignete Versorgung und Kompression aller Blutungen klären. Welche Blutung versorgst du als Nächstes?", "buddy");
            return;
        }
        if (closedKey === "x" && hiddenBleedActive && hiddenBleedFound && !hiddenBleedTreated) {
            speak(hiddenBleedManualPressure ? "Manueller Druck hält die Blutung auf, aber deine Hände sind gebunden! Versorge die Blutung zuerst dauerhaft." : "Stopp, du hast noch eine unversorgte Blutung entdeckt.", "alert");
            return;
        }
        var awaitingComp = (closedKey === "x") ? findBleedAwaitingNeckCompression() : null;
        if (closedKey === "a" && airwayBlocked) {
            speak("Stopp, die Atemwege sind noch verlegt! Sichere zuerst den Atemweg.", "alert");
            return;
        }
        if (closedKey === "b" && hiddenThoraxSearching) {
            speak("Warte kurz, die Inspektion von Box und Rücken läuft noch!", "alert");
            return;
        }
        if (closedKey === "b" && hiddenThoraxActive && hiddenThoraxFound && !hiddenThoraxTreated) {
            speak(hiddenThoraxType === "open_wound"
                ? "Stopp, die offene Thoraxwunde zieht noch Luft! Versorge sie zuerst."
                : "Stopp, der Spannungspneumothorax ist noch nicht entlastet!", "alert");
            return;
        }
        if (closedKey === "e" && bodycheckRunning) {
            speak("Warte kurz, der Bodycheck von Kopf bis Fuß läuft noch!", "alert");
            return;
        }

        schemaDone[closedKey] = true;
        updateSchemaPills();
        var layerReplies = {
            x: awaitingComp
                ? "Verstanden, X-Ebene unter Kontrolle, weiter zu A – denke aber daran, die Kompression am Hals nach dem Wundpacking für mehrere Minuten weiterzuhalten."
                : "Verstanden, X-Ebene unter Kontrolle, weiter zu A.",
            a: "Verstanden, A-Ebene unter Kontrolle, weiter zu B.",
            b: "Verstanden, B-Ebene unter Kontrolle, weiter zu C.",
            c: "Verstanden, C-Ebene unter Kontrolle, weiter zu D.",
            d: "Verstanden, D-Ebene erfasst und überwacht, weiter zu E.",
            e: "Verstanden, E-Ebene abgeschlossen."
        };
        speak((matchedActionReply ? matchedActionReply + " " : "") + layerReplies[closedKey], "buddy");
        return;
    }

    if (matchedActionReply) {
        speak(matchedActionReply, "buddy");
        return;
    }

    if (clean.indexOf("uebergabe") !== -1) { triggerHandoverMode(); return; }

    if (hasAny(clean, ["blutung", "check x"]) || clean === "x" || clean === "ex") speak(currentScenario.x, "app");
    else if (hasAny(clean, ["mund", "rachen", "atemweg", "check a"]) || clean === "a") {
        if (!schemaDone.x) addLog("Buddy-Hinweis: X wurde noch nicht abgeschlossen.", "alert");
        speak(airwayBlocked ? currentScenario.a : (currentScenario.a_problem ? "Mundraum ist frei, Atemweg durch deine Massnahme gesichert." : currentScenario.a), airwayBlocked ? "alert" : "app");
    } else if (hasAny(clean, ["atmung", "lunge", "abhoeren", "auskult", "auskultier", "check b"]) || clean === "b") {
        recordAction("Lunge auskultiert");
        var isLungAlert = isReanimation || airwayBlocked || (hiddenThoraxActive && hiddenThoraxFound && !hiddenThoraxTreated);
        speak(getLungAuscultationText(), isLungAlert ? "alert" : "app");
    } else if (hasAny(clean, ["puls", "blutdruck", "kreislauf", "haut", "check c"]) || clean === "c") {
        recordAction("Kreislaufstatus (Puls/RR)");
        if (isReanimation) speak("Kein Puls tastbar – Kreislaufstillstand! Herzdruckmassage einleiten.", "alert");
        else speak(formatTrainerText(isWorse ? currentScenario.c_worse : currentScenario.c), "app");
    } else if (hasAny(clean, ["bewusstsein", "pupillen", "check d"]) || clean === "d") {
        recordAction("Neurologie");
        speak(stripGcsFromText(currentScenario.d), "app");
    } else if (hasAny(clean, ["temperatur", "check e"]) || clean === "e") {
        samplerChecked = true;
        recordAction("Erhebung Ebene E");
        speak(currentScenario.e, "app");
    } else {
        lowConfidenceCount++;
        if (lowConfidenceCount >= 2 || (typeof confidence === "number" && confidence < 0.45)) {
            lowConfidenceCount = 0;
            speak("Nicht genau verstanden – bitte Befehl kurz wiederholen.", "buddy");
        }
    }
}

function triggerHandoverMode() {
    if (mode !== "active") return;
    clearTimeout(thoraxSearchTimer); clearTimeout(bodycheckTimer); clearTimeout(aedFetchTimer); clearInterval(aedCycleInterval);
    clearTimeout(rtwArrivalTimer);
    hiddenThoraxSearching = false;
    bodycheckRunning = false;
    commPaused = false;
    mode = "handover";
    syncOptionBarVisibility();
    requestWakeLock();
    handoverTranscript = ""; handoverRawTranscript = "";
    document.getElementById('handoverCard').classList.remove('hidden');
    updateLiveHandoverUi();
    setLiveHeardText("RTW-Übergabe aktiv – sag am Ende 'Übergabe fertig'", false);
    setStatusMessage("Übergabe an den RTW aktiv. Sprich jetzt und sage am Ende: Übergabe fertig.", '');
    speak("Der Rettungswagen ist eingetroffen. Bitte gib deine Übergabe an den RTW durch und sage am Ende: Übergabe fertig.", "app");
}

function matchesHandoverKeyword(transcript, kw) {
    var normKw = normalizeText(kw);
    if (transcript.indexOf(normKw) !== -1) return true;

    var keywordSynonyms = {
        "akutes koronarsyndrom": ["herzinfarkt", "myokardinfarkt", "infarkt", "acs", "stemi", "nstemi", "brustschmerz", "koronarsyndrom"],
        "acs": ["herzinfarkt", "myokardinfarkt", "infarkt", "akutes koronarsyndrom", "stemi", "nstemi", "brustschmerz"],
        "herzinfarkt": ["akutes koronarsyndrom", "myokardinfarkt", "infarkt", "acs", "stemi", "nstemi"],
        "schlaganfall": ["apoplex", "insult", "hirninfarkt", "stroke", "halbseitenlaehmung", "sprachstoerung"],
        "apoplex": ["schlaganfall", "insult", "hirninfarkt", "stroke"],
        "hypoglykaemie": ["unterzucker", "unterzuckerung", "niedriger blutzucker", "zuckerabfall", "unterzuckert"],
        "blutzucker": ["bz", "glukose", "glucose", "zucker", "unterzucker"],
        "spannungspneumothorax": ["pneumothorax", "pneu", "kollabierte lunge", "luft in der brust"],
        "pneumothorax": ["spannungspneumothorax", "pneu", "kollabierte lunge"],
        "anaphylaxie": ["allergischer schock", "allergische reaktion", "anaphylaktischer schock", "allergie", "wespenstich", "bienenstich"],
        "copd": ["lungenkrankheit", "atemnot", "exazerbation", "obstruktiv"],
        "asthma": ["asthmaanfall", "atemnot", "giemen", "spray"],
        "sauerstoff": ["o2", "liter", "sauerstoffgabe", "maske", "nasenbrille"],
        "seitenlage": ["stabile seitenlage", "auf die seite gedreht"],
        "aspirationsgefahr": ["aspiration", "verschlucken", "keine orale gabe", "nichts zu trinken"],
        "hitzschlag": ["ueberhitzung", "hitze", "hitzekollaps", "sonnenstich"],
        "ueberhitzung": ["hitzschlag", "heiss", "hitze"],
        "kuehlung": ["gekuehlt", "kuehlen", "schatten", "kuehlpack", "feuchte tuecher"],
        "tachykardie": ["schneller puls", "hoher puls", "herzrasen", "puls 130", "puls 140"],
        "hypotonie": ["niedriger blutdruck", "blutdruck niedrig", "schock", "blutdruckabfall"],
        "schocklage": ["beine hoch", "beine hochgelagert"],
        "oberkoerperhochlagerung": ["oberkoerper hoch", "oberkoerper erhoeht", "halbsitzend", "sitzend"],
        "tourniquet": ["abgebunden", "abbinder"],
        "wundpacking": ["tamponade", "wundtamponade", "gaze", "kompression"],
        "druckverband": ["verband", "blutstillung", "kompression"],
        "reanimation": ["herzdruckmassage", "cpr", "wiederbelebung", "kreislaufstillstand", "herzstillstand"]
    };

    var syns = keywordSynonyms[normKw];
    if (syns && hasAny(transcript, syns)) return true;
    return false;
}

function analyzeHandoverStructure(transcript) {
    var hasDiagnosis = hasAny(transcript, [
        "verdacht", "diagnose", "infarkt", "acs", "koronar", "schlaganfall", "apoplex",
        "hypoglykaemie", "unterzucker", "anaphylaxie", "allergi", "pneumothorax", "pneu",
        "copd", "asthma", "krampf", "epilepsie", "blutung", "trauma", "sturz", "hitzschlag",
        "reanimation", "stillstand", "vergiftung", "intox", "atemnot", "brustschmerz"
    ]);
    var hasAbcde = hasAny(transcript, [
        "atemweg", "atmung", "lunge", "kreislauf", "puls", "blutdruck", "bewusstsein",
        "pupillen", "befast", "blutung", "bodycheck", "xabcde", "abcde", "ansprechbar", "somnolent", "bewusstlos"
    ]);
    var hasVitals = /\d+/.test(transcript) || hasAny(transcript, [
        "spo2", "saettigung", "atemfrequenz", "puls", "blutdruck", "rr", "blutzucker", "bz", "recap"
    ]);
    var hasActions = hasAny(transcript, [
        "sauerstoff", "o2", "seitenlage", "oberkoerper", "schocklage", "tourniquet", "druckverband",
        "wundpacking", "tamponade", "kompression", "chest seal", "entlastung", "guedel", "wendl", "larynxtubus", "igel", "herzdruckmassage",
        "beatmung", "aed", "schock", "kuehlung", "gekuehlt", "decke", "waermeerhalt", "notarzt", "nef", "gelagert", "angelegt", "gegeben"
    ]);
    var hasSampler = hasAny(transcript, [
        "vorerkrankung", "bekannt", "diabetes", "asthma", "copd", "hypertonie", "bluthochdruck",
        "medikament", "nimmt", "insulin", "allergie", "mahlzeit", "gegessen", "ereignis",
        "seit", "vor", "minuten", "stunde", "symptom", "sampler"
    ]);

    var count = (hasDiagnosis ? 1 : 0) + (hasAbcde ? 1 : 0) + (hasVitals ? 1 : 0) + (hasActions ? 1 : 0) + (hasSampler ? 1 : 0);
    return {
        hasDiagnosis: hasDiagnosis,
        hasAbcde: hasAbcde,
        hasVitals: hasVitals,
        hasActions: hasActions,
        hasSampler: hasSampler,
        structureScore: Math.round((count / 5) * 100)
    };
}

function evaluateHandover() {
    if (mode !== "handover" && mode !== "active") return;
    mode = "idle";
    commPaused = false;
    pendingBleedLocationBleedId = null;
    syncOptionBarVisibility();
    setLiveHeardText("", false);
    releaseWakeLock();
    clearInterval(timerInterval); clearTimeout(thoraxSearchTimer); clearTimeout(bodycheckTimer);
    clearTimeout(aedFetchTimer); clearInterval(aedCycleInterval); clearTimeout(rtwArrivalTimer); clearTimeout(micRestartTimer);
    if (recognition) { try { recognition.stop(); } catch (e) {} }
    document.getElementById('handoverCard').classList.add('hidden');

    var elapsed = Math.floor((Date.now() - startTime) / 1000);
    var hits = 0, hitKeywords = [], missingKeywords = [];
    for (var i = 0; i < currentScenario.handoverKeywords.length; i++) {
        var kw = currentScenario.handoverKeywords[i];
        if (matchesHandoverKeyword(handoverTranscript, kw)) {
            hits++;
            hitKeywords.push(kw);
        } else {
            missingKeywords.push(kw);
        }
    }
    if (hiddenBleedFound && !hasAny(handoverTranscript, ["zweite", "weitere", "blutung", "hals"])) missingKeywords.push("entdeckte Blutung (Übergabe)");
    if (hiddenThoraxFound && !hasAny(handoverTranscript, ["thorax", "chest", "pneumothorax", "stich", "ruecken", "entlastung"])) missingKeywords.push("Thoraxbefund / Versorgung (Übergabe)");
    if (isReanimation && !hasAny(handoverTranscript, ["reanimation", "herzdruckmassage", "cpr", "stillstand"])) missingKeywords.push("Reanimationsbeginn / CPR (Übergabe)");

    var keywordScore = currentScenario.handoverKeywords.length > 0
        ? Math.round((hits / currentScenario.handoverKeywords.length) * 100)
        : 100;
    var structureEval = analyzeHandoverStructure(handoverTranscript);
    var combinedHandoverScore = handoverTranscript.trim()
        ? Math.round((keywordScore * 0.65) + (structureEval.structureScore * 0.35))
        : 0;

    var criticalIssues = [];
    if (isReanimation && !cprStarted) {
        criticalIssues.push("Keine Herzdruckmassage durchgeführt!");
    } else if (!interventionDone) {
        criticalIssues.push("Kritische Basismassnahme (" + formatTrainerText(currentScenario.criticalAction[0]).toUpperCase() + ") hat gefehlt oder kam nach 90 Sekunden!");
    }
    for (var abIdx = 0; abIdx < activeBleeds.length; abIdx++) {
        var ab = activeBleeds[abIdx];
        (ab.safetyIssues || []).forEach(function(issue) { criticalIssues.push(issue); });
        if (!bleedIsControlled(ab)) {
            criticalIssues.push("Blutung (" + ab.locationText + ") wurde nicht dauerhaft versorgt!");
        } else if (ab.locationMatched === false && ab.locationNote) {
            criticalIssues.push("X-Lokalisation prüfen: " + ab.locationNote + ".");
        }
        if (ab.bodyPart === "hals" && ab.isNeckPacking && !ab.compressionContinued) {
            criticalIssues.push("Hals-Wundpacking: Mehrminutige Kompression nach dem Packing nicht explizit weitergeführt/angesagt.");
        }
    }
    if (currentScenario.befast && !befastChecked) {
        criticalIssues.push("BEFAST-Schema wurde unter D nicht geprüft!");
    }
    if (currentScenario.befast && !onsetChecked) {
        criticalIssues.push("Symptombeginn (Last Seen Well) für das Lyse-Zeitfenster nicht erfragt!");
    }
    if (hiddenThoraxFound && !hiddenThoraxTreated) {
        criticalIssues.push(hiddenThoraxType === "open_wound"
            ? ("Offene Thoraxwunde (" + hiddenThoraxLocation + ") wurde nicht mit Chest Seal versorgt!")
            : "Spannungspneumothorax wurde nicht entlastet!");
    }
    if (airwayBlocked) {
        criticalIssues.push("Atemwegsverlegung wurde nicht behoben!");
    }

    var schemaKeys = ["x", "a", "b", "c", "d", "e"];
    var openLayers = [];
    for (var k = 0; k < schemaKeys.length; k++) {
        if (!schemaDone[schemaKeys[k]]) openLayers.push(schemaKeys[k].toUpperCase());
    }
    if (!isReanimation && openLayers.length > 0) {
        criticalIssues.push("xABCDE-Ebenen nicht vollständig abgeschlossen: " + openLayers.join(", "));
    }

    document.getElementById('debriefTime').textContent = "Zeit: " + formatSec(elapsed) + " (" + elapsed + "s)";
    var scorePill = document.getElementById('debriefScore');
    scorePill.textContent = "Übergabe: " + combinedHandoverScore + "%";
    scorePill.className = "metric-pill " + (combinedHandoverScore >= 75 ? "good" : (combinedHandoverScore >= 45 ? "mid" : "bad"));

    var cleanDispatch = currentScenario.dispatch.replace(/^Einsatzmeldung:\s*/i, "");
    var modeSuffix = isTargetedTestRun ? " <span style='color:var(--amber);font-size:0.78rem;'>(Beta-Testlauf)</span>" : "";
    document.getElementById('debriefSummaryText').innerHTML =
        "<strong>" + currentScenario.title + ":</strong>" + modeSuffix + " " + cleanDispatch;

    document.getElementById('debriefDiagnosisText').textContent = currentScenario.debriefing;
    document.getElementById('debriefBleedContent').innerHTML = buildBleedDebriefHtml(elapsed);

    var hoStructEl = document.getElementById('debriefHandoverStructure');
    var hoTransEl = document.getElementById('debriefHandoverTranscript');
    var hoKwEl = document.getElementById('debriefHandoverKeywords');
    hoKwEl.innerHTML = "";

    if (!handoverRawTranscript.trim()) {
        hoStructEl.innerHTML = "<span style='color:#fca5a5;'>Es wurde kein gesprochener Übergabetext aufgezeichnet (entweder wurde vor dem Übergabe-Modus gesprochen oder die Übergabe sofort beendet).</span>";
        hoTransEl.textContent = "„Keine Sprachaufnahme vorhanden.“";
    } else {
        var structParts = [
            (structureEval.hasDiagnosis ? "&#10003; Verdacht/Grund" : "&#10007; Verdacht/Grund"),
            (structureEval.hasAbcde ? "&#10003; xABCDE-Befunde" : "&#10007; xABCDE-Befunde"),
            (structureEval.hasVitals ? "&#10003; Vitalwerte" : "&#10007; Vitalwerte"),
            (structureEval.hasActions ? "&#10003; Massnahmen" : "&#10007; Massnahmen"),
            (structureEval.hasSampler ? "&#10003; SAMPLER" : "&#10007; SAMPLER")
        ];
        hoStructEl.innerHTML = "<strong>Struktur (" + structureEval.structureScore + "%):</strong> " + structParts.join(" &bull; ");
        hoTransEl.textContent = "Erkannter Text: „" + handoverRawTranscript.trim() + "“";

        for (var hk = 0; hk < hitKeywords.length; hk++) {
            var hChip = document.createElement('span');
            hChip.className = "chip-done";
            hChip.textContent = "✓ " + formatTrainerText(hitKeywords[hk]);
            hoKwEl.appendChild(hChip);
        }
        for (var mk = 0; mk < missingKeywords.length; mk++) {
            var mChip = document.createElement('span');
            mChip.className = "chip-miss";
            mChip.textContent = "✗ " + formatTrainerText(missingKeywords[mk]);
            hoKwEl.appendChild(mChip);
        }
    }

    var doneContainer = document.getElementById('debriefDoneList');
    doneContainer.innerHTML = "";
    var doneItems = completedActions.slice();
    var closedLayers = [];
    for (var c = 0; c < schemaKeys.length; c++) {
        if (schemaDone[schemaKeys[c]]) closedLayers.push(schemaKeys[c].toUpperCase());
    }
    if (closedLayers.length > 0) {
        doneItems.push("Ebenen abgeschlossen: " + closedLayers.join(", "));
    }
    if (doneItems.length === 0) {
        doneContainer.innerHTML = "<span style='color:#94a3b8;font-size:0.83rem;'>Keine dokumentierten Massnahmen erfasst.</span>";
    } else {
        for (var dIdx = 0; dIdx < doneItems.length; dIdx++) {
            var chip = document.createElement('span');
            chip.className = "chip-done";
            chip.textContent = doneItems[dIdx];
            doneContainer.appendChild(chip);
        }
    }

    var missingBlock = document.getElementById('debriefMissingBlock');
    var missingList = document.getElementById('debriefMissingList');
    missingList.innerHTML = "";

    if (criticalIssues.length === 0 && missingKeywords.length === 0) {
        missingBlock.style.borderLeftColor = "var(--green)";
        missingBlock.style.borderColor = "rgba(34, 197, 94, 0.4)";
        missingBlock.style.background = "rgba(34, 197, 94, 0.08)";
        missingBlock.querySelector('.debrief-label').style.color = "var(--green)";
        missingBlock.querySelector('.debrief-label').textContent = "Fehlende Massnahmen & Hinweise";
        var okLi = document.createElement('li');
        okLi.style.color = "#bbf7d0";
        okLi.style.fontWeight = "normal";
        okLi.textContent = "Keine kritischen Lücken – alle Schlüsselmassnahmen und Übergabepunkte wurden erfasst.";
        missingList.appendChild(okLi);
    } else {
        missingBlock.style.borderLeftColor = "var(--red)";
        missingBlock.style.borderColor = "rgba(239, 68, 68, 0.45)";
        missingBlock.style.background = "rgba(239, 68, 68, 0.10)";
        missingBlock.querySelector('.debrief-label').style.color = "var(--red)";
        missingBlock.querySelector('.debrief-label').textContent = "Fehlende Massnahmen & Hinweise";

        for (var ci = 0; ci < criticalIssues.length; ci++) {
            var li = document.createElement('li');
            li.textContent = criticalIssues[ci];
            missingList.appendChild(li);
        }
        if (missingKeywords.length > 0) {
            var kwLi = document.createElement('li');
            kwLi.textContent = "In der RTW-Übergabe nicht genannt: " + missingKeywords.join(", ");
            missingList.appendChild(kwLi);
        }
    }

    document.getElementById('debriefCard').classList.remove('hidden');
    document.getElementById('ratingControls').classList.remove('hidden');
    document.getElementById('nextScenarioBtn').classList.remove('hidden');
    setStatusMessage("Einsatz beendet. Prüfe das Debriefing und bewerte deinen Durchlauf.", '');

    var spokenFeedback = "Debriefing für " + currentScenario.title + " nach " + elapsed + " Sekunden. ";
    if (criticalIssues.length > 0) {
        spokenFeedback += "Achtung: " + criticalIssues[0] + " ";
    } else {
        spokenFeedback += "Alle kritischen Massnahmen wurden durchgeführt. ";
    }
    spokenFeedback += "Übergabe-Score " + combinedHandoverScore + " Prozent. " + currentScenario.debriefing;
    speak(spokenFeedback, "app");
}

function rateScenario(isConfident) {
    if (!currentScenario) return;
    weights[currentScenario.id] = isConfident ? 1 : 3;
    try { trainerStore.setItem('fr_weights', JSON.stringify(weights)); } catch (e) {}
    addLog(isConfident ? "Bewertung: Normaler Rhythmus." : "Bewertung: Erscheint öfter.", "alert");
    document.getElementById('ratingControls').classList.add('hidden');
}

function buildFyrAppIcon() {
    var img = new Image();
    img.onload = function() {
        try {
            var size = 512;
            var canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            var ctx = canvas.getContext('2d');

            var bgGrad = ctx.createRadialGradient(size / 2, size * 0.42, 30, size / 2, size / 2, size * 0.72);
            bgGrad.addColorStop(0, '#0f172a');
            bgGrad.addColorStop(1, '#05070b');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, size, size);

            var scale = Math.max(size / img.width, size / img.height);
            var drawW = img.width * scale;
            var drawH = img.height * scale;
            var drawX = (size - drawW) / 2;
            var drawY = (size - drawH) * 0.28;
            ctx.drawImage(img, drawX, drawY, drawW, drawH);

            var shade = ctx.createRadialGradient(size / 2, size * 0.56, 20, size / 2, size * 0.56, 230);
            shade.addColorStop(0, 'rgba(5, 7, 11, 0.78)');
            shade.addColorStop(0.65, 'rgba(5, 7, 11, 0.42)');
            shade.addColorStop(1, 'rgba(5, 7, 11, 0.0)');
            ctx.fillStyle = shade;
            ctx.fillRect(0, 0, size, size);

            ctx.font = '900 94px system-ui, -apple-system, sans-serif';
            ctx.textBaseline = 'middle';
            ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
            ctx.shadowBlur = 16;
            ctx.shadowOffsetY = 4;

            var letters = [
                { ch: 'N', color: '#f1f5f9' },
                { ch: 'o', color: '#f1f5f9' },
                { ch: ' ', color: '#f1f5f9' },
                { ch: 'F', color: '#f1f5f9' },
                { ch: 'Y', color: '#60a5fa' },
                { ch: 'R', color: '#f1f5f9' }
            ];
            var spacing = 4;
            var totalW = 0;
            for (var i = 0; i < letters.length; i++) {
                letters[i].w = ctx.measureText(letters[i].ch).width;
                totalW += letters[i].w + (i < letters.length - 1 ? spacing : 0);
            }
            var curX = (size - totalW) / 2;
            var centerY = size * 0.56;
            for (var j = 0; j < letters.length; j++) {
                ctx.fillStyle = letters[j].color;
                ctx.fillText(letters[j].ch, curX, centerY);
                curX += letters[j].w + spacing;
            }

            var dataUrl = canvas.toDataURL('image/png');
            var fav = document.getElementById('appFavicon');
            var touch = document.getElementById('appTouchIcon');
            if (fav) fav.href = dataUrl;
            if (touch) touch.href = dataUrl;

            var manifestObj = {
                name: 'No FYR – xABCDE Tactical Trainer',
                short_name: 'No FYR',
                start_url: window.location.href,
                display: 'standalone',
                background_color: '#05070b',
                theme_color: '#05070b',
                icons: [
                    { src: dataUrl, sizes: '512x512', type: 'image/png', purpose: 'any' },
                    { src: dataUrl, sizes: '512x512', type: 'image/png', purpose: 'maskable' }
                ]
            };
            var blob = new Blob([JSON.stringify(manifestObj)], { type: 'application/manifest+json' });
            var manifestEl = document.getElementById('appManifest');
            if (manifestEl) manifestEl.href = URL.createObjectURL(blob);
        } catch (e) {}
    };
    img.src = '/__l5e/assets-v1/a5be233a-fcdf-412d-8c93-f5c8b619d42f/reaper.png';
}
buildFyrAppIcon();

updateReadyStatusText(); syncOptionBarVisibility();
