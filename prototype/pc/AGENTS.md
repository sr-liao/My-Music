# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## My Music Desktop

Keep layout and player modes aligned with `../../docs/music-pc-pwa-prototype-v0.3.md`. Use `../app/src/prototype.css` as the source for My Music light and dark colors. Run `npm run test:theme` after changing theme tokens. PC Web and installed PWA share one interface and playback session model. Show only the native system controls supplied by the browser.

Render song lists as a single column at every viewport width, including recommendations and recently played on the discovery screen.
