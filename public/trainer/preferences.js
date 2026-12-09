(function () {
    var values = {};
    var queue = Promise.resolve();
    function showSaveError() {
        var warning = document.getElementById('saveWarning');
        if (!warning) {
            warning = document.createElement('div');
            warning.id = 'saveWarning';
            warning.setAttribute('role', 'status');
            warning.className = 'rr-banner';
            document.querySelector('.container').prepend(warning);
        }
        warning.textContent = 'Einstellungen konnten nicht gespeichert werden. Bitte pruefe deine Internetverbindung.';
    }
    window.trainerStore = {
        getItem: function (key) { return values[key] || null; },
        setItem: function (key, value) {
            values[key] = String(value);
            queue = queue.then(async function () {
                try {
                    var response = await fetch('/api/trainer-preferences', {
                        method: 'POST', credentials: 'same-origin',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ key: key, value: String(value) })
                    });
                    if (!response.ok) throw new Error('Preference save failed');
                    var warning = document.getElementById('saveWarning');
                    if (warning) warning.remove();
                } catch (error) { showSaveError(); }
            });
            window.trainerSaveComplete = queue;
        }
    };
    fetch('/api/trainer-preferences', { credentials: 'same-origin' })
        .then(function (response) {
            if (!response.ok) throw new Error('Preference load failed');
            return response.json();
        }).then(function (data) { values = data; })
        .catch(showSaveError)
        .finally(function () {
            var script = document.createElement('script');
            script.src = 'trainer.js';
            script.onload = function () {
                document.body.setAttribute('data-trainer-ready', 'true');
                document.addEventListener('keydown', function (event) {
                    if (event.key === 'Escape') toggleGuide(false);
                });
            };
            document.body.appendChild(script);
        });
})();
