# Phase 8 release check

The production build passed the local functional and automated accessibility checks. Mobile performance remains below the 90-point target. No production deployment was made.

## Local measurements

Lighthouse 13.9.1 ran against the Vite preview under `/parth-os/` in headless Edge with the simulated mobile profile. The first baseline run and three consecutive final runs used the default first-visit settings of each build.

| Metric | Baseline | Final 1 | Final 2 | Final 3 |
| --- | ---: | ---: | ---: | ---: |
| Performance | 57 | 74 | 82 | 78 |
| Accessibility | 100 | 100 | 100 | 100 |
| Best practices | 96 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| First contentful paint | 0.9 s | 0.9 s | 0.9 s | 0.9 s |
| Largest contentful paint | 3.8 s | 1.7 s | 1.6 s | 1.6 s |
| Cumulative layout shift | 0 | 0 | 0 | 0.001 |
| Total blocking time | 4,280 ms | 1,450 ms | 730 ms | 980 ms |
| Total transfer | 956 KiB | 322 KiB | 322 KiB | 322 KiB |

The final mobile runs use the static hero by default. Selecting 3D loads the additional renderer (about 247 KB gzip), which triggers Vite’s large-chunk warning. The initial JavaScript is about 89 KB gzip. The scroll effects load on first scroll on compact screens. The desktop default still enables 3D on capable hardware.

## Verification

- Built with TypeScript checks and ran all four game engine tests.
- Checked ten viewport sizes from 320 × 640 to 1920 × 1080, including 667 × 375 landscape.
- Ran axe on the page at phone and desktop widths, the mobile navigation, skills drawer, five project dialogs and photo viewer. No automated violations remained in these checks.
- Checked keyboard skip navigation, focus return, Escape, unavailable clipboard handling, hash destinations, all ten repository links and original photo byte equality.
- Exercised mobile 3D opt-in and desktop project interactions, including filter changes, game pause and rendering resumption.
- The production dependency audit reported no known vulnerabilities.

## Release considerations

- Reproduce with the commands in README.md. Set `AUDIT_RUNS=3` for the repeated mobile audit. Browser startup and GPU work varied across runs.
- Profile long tasks on physical low-end Android hardware. Verify iOS Safari, screen reader output and touch operation on actual devices. Lab tests do not measure field INP or establish WCAG conformance.
- Use the built `dist/` directory for GitHub Pages. The source root contains the Vite development entry point. The hosted environment and publishing workflow remain untested for v2.
