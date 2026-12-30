# Phase 10 mobile performance

Lighthouse 13.9.1 tested the local Vite production preview at `/parth-os/` with its default simulated mobile settings. Each browser ran five consecutive navigations in a single headless browser process. All scores below include the first run. These are lab measurements of the default mobile experience. They exclude the optional 3D session and user-opened demos.

| Browser | Performance in run order | Median | Median LCP | Median blocking time |
| --- | --- | ---: | ---: | ---: |
| [Phase 8 Edge](PHASE-8-AUDIT.md) | 74, 82, 78 | 78 | 1.6 s | 980 ms |
| Phase 10 Edge | 69, 99, 86, 100, 97 | 97 | 1.6 s | 190 ms |
| Phase 10 Chrome for Testing | 76, 100, 94, 96, 99 | 96 | 1.6 s | 190 ms |

Initial transfer fell from 322 to 242 KiB. All ten final runs reported zero layout shift and 100 for accessibility, best practices and SEO. Edge's first run had 1,940 ms of total blocking time and the first Chrome run had 1,140 ms. The cause of the first-run variability remains unconfirmed. Check physical Android and iOS devices and repeat after publication before drawing conclusions about field performance.

## Changes

- Preload the three local Latin variable fonts and offer two more portrait sizes. Small SVG controls avoid relying on symbol fonts.
- Reserve the About photo's aspect ratio and load its thumbnail near the viewport on mobile. The gallery still opens full-resolution originals.
- Skip distant section layout at mobile entry. Restore normal layout for interaction, hash navigation and scroll measurements. Allow a first smooth anchor jump to finish before starting ScrollTrigger.
- Load game and simulator code when a project opens. The project details and repository link remain available if the demo chunk fails.

## Repeat locally

Build with `pnpm build`, then set `AUDIT_RUNS=5` and run `pnpm audit:lighthouse` separately for each browser. Use `BROWSER_CHANNEL=msedge` for Edge. The Chrome comparison used Playwright's Chrome for Testing 161.0.8219.4 with `BROWSER_CHANNEL=chromium` and `PLAYWRIGHT_BROWSERS_PATH` pointing to the local build/browsers directory. Use `TRACE_AUDIT=1` to inspect long tasks.

Run `pnpm test`, `pnpm check:pages` and `pnpm audit:browser` separately. The browser audit checks the deferred About photo, original viewer, optional bundle requests, all five loaded demos and the existing accessibility and responsive checks.
