# No FYR repository import verification

Source: https://github.com/Trabi6/nofyr-trainer, main branch. This request imports the repository application, not GitHub’s repository UI. Source files were downloaded into a temporary checkout and safely inspected before use.

The original application has one standalone page. The React home route hosts that document at the same origin, preserving its DOM, CSS, browser APIs, runtime globals, and every scenario. No external site capture, generated imagery, static media fallback, or flattened navigation was used.

Desktop 1280x1800 and phone 390x844: original and preview onboarding, 3-step tour, briefing open/close and scroll, optional toggle, targeted ACS scenario, RTW handover, debrief, rating, next scenario, and bottom content after wheel input passed. Pocket card expand/collapse and Escape closing passed in preview. Artwork loaded at both sizes. Root manifest and icon responses passed. Preferences, scenario weights, and onboarding survived reload, and a separate browser could not read them. Unit tests for supported preference values passed.

Confirmed original startup defect: both option bars were hidden before mode became idle, and readiness remained “Lade Skript...”. The import refreshes readiness and visibility after startup declarations so first-time users can choose scenarios. Source option tests were performed after an initial debrief exposed its controls.

Live microphone recognition, audible speech, and wake lock were not verified on real hardware. Automated scenario checks stubbed browser speech APIs; unstubbed initial page checks passed without runtime errors. Home-screen metadata was verified, but actual installation requires a real device. Existing preferences on the original website cannot transfer automatically across origins.

Original media mapping: reaper.png -> public/trainer/reaper.asset.json. Root icon and manifest use local downscaled variants of the same source artwork. Source canvas-generated app-icon decoration remains in the original browser document.
