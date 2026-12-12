<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Trainer import architecture
- Host the original standalone trainer in a same-origin iframe from the React home route; its separate document preserves global browser APIs, original styling, and runtime cleanup.
- Keep original scenario data and runtime under public/trainer; preserve clinical behavior when adapting hosting.
- Persist trainer preferences in Lovable Cloud through a validated same-origin endpoint and an opaque HttpOnly device cookie; never store training preferences in browser storage.
- Keep the preference table inaccessible through direct public reads; capability-scoped RPCs accept only the secret device token and supported settings.
- Keep root metadata, favicon, and install manifest at the main app origin so installation opens the React home route.
- Root index.html, szenarien.js, reaper.png, icons and manifest are a build-free GitHub Pages copy of the trainer (trainer.js inlined, preferences in localStorage since Pages has no server); regenerate it from public/trainer when the trainer changes.
- App version and "Was ist neu?" list live only in version.js (public/trainer/version.js and its root copy, kept identical); bump both on every change so testers see the running version.

- Bleeding status is derived from explicit location, suitable treatment and required neck/junctional compression; keep this logic in the standalone trainer so Pages and Cloud share the same training rules.
- Keep normalized speech/assessment keywords and parser source texts unchanged during copy edits; format their displayed labels separately so spelling cannot change clinical evaluation.

- Set the further-bleed-search confirmation state through askForFurtherBleeds so only replies to the Buddy prompt enter that path; keep speech engine controls separate.

- Keep B breathing-count resources local and independently stoppable; never use global isSpeaking or mission timers for the count, so spoken completion remains available.

- The manual A completion button delegates to the existing processCommand path only during active training, so airway validation and Buddy speech stay identical without changing runtime logic.
- Keep the chronological test-stand content and isolated disclosure UI in version.js and its identical root copy, attached to .version-footer; never call trainer runtime controls, so viewing it cannot interrupt training.
- Keep the white xABCDE tape as an isolated overlay in tape.js and its identical root copy; it may add its own buttons and canvases but must never call trainer runtime, audio, microphone, timer, radio, or handover controls.

- Keep tape timestamps as per-line metadata separate from drawing canvases; appending or replacing a selected timestamp must preserve all ink and other lines.

- Size tape previews using the last visible editor aspect ratio before detaching its canvas; fixed preview height and line-local horizontal overflow preserve perceived ink proportions without changing editor geometry.
