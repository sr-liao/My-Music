# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## My Music Desktop

Keep layout and player modes aligned with `../../docs/music-pc-pwa-prototype-v0.3.md`. Use `../app/src/prototype.css` as the source for My Music light and dark colors. Run `npm run test:theme` after changing theme tokens. PC Web and installed PWA share one interface and playback session model. Show only the native system controls supplied by the browser.

Render song lists as a single column at every viewport width, including recommendations and recently played on the discovery screen. Use alternating row backgrounds and inset the covers from the row edge.

Use “曲库” as the library name throughout the PC interface.

Use icon-only controls for sidebar settings and toolbar installation. Use a monitor with a downward arrow for installation, following Chrome’s PWA install symbol. Align the sidebar toggle to the right when expanded and center it when collapsed. Keep the navigation icons visible and hide the settings control when collapsed.

Keep the discovery page’s featured recommendations compact, with 3px corners, a roughly 2.14:1 lead card, and square companion cards at the same height. Keep the top toolbar outside the scrolling content and omit the divider beneath it.
