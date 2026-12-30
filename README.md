# PARTH.OS 2.0

[Live portfolio](https://partharoradev.github.io/parth-os/) · [GitHub](https://github.com/ParthAroraDev) · [LinkedIn](https://www.linkedin.com/in/parth-arora-151295429/)

I'm Parth Arora, a first-year Computer Science undergraduate at J.C. Bose University of Science and Technology, YMCA, Faridabad. PARTH.OS is where I share what I'm building and what I'm learning along the way.

This branch contains release candidate **2.0.0-rc.1**. The live link reflects the last successful deployment.

## Explore the portfolio

The six sections cover the introduction, background, technology stack, projects, journey and contact details. Open a skill for more detail, browse the timeline and swipe through the gallery or use the keyboard. The `#build-with-codex` milestone covers my workshop shortlisting and attendance. Contact supports copying my email address and opening a mail client.

| Project source | Try it in the portfolio |
| --- | --- |
| [AVANI](https://github.com/ParthAroraDev/AVANI) | Explore three simulated scenarios. |
| [Snake](https://github.com/ParthAroraDev/SnakeGame) | Steer the Canvas game by keyboard or touch. |
| [Pong](https://github.com/ParthAroraDev/PongGame) | Play with keyboard or mobile controls. |
| [Recipe Scaler](https://github.com/ParthAroraDev/recipe-scaler) | Adjust three sample recipes from 1 to 32 servings. |
| [Swiggy UI](https://github.com/ParthAroraDev/Swiggy-clone-ui) | Filter sample listings and switch between grid and list views. |

The browser games are adaptations of the Python projects. All demos run locally in the browser. No backend or API keys are required.

## Run locally

Use Node.js 24 and pnpm 11.25.0, pinned in [package.json](package.json).

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

Open the URL printed by Vite including `/parth-os/`. For a production preview, run `pnpm build` followed by `pnpm preview`. The generated site uses the GitHub Pages project path and needs an HTTP server.

## Where to make changes

| Location | Responsibility |
| --- | --- |
| [App](src/App.tsx), [sections](src/sections), [components](src/components) | React 19 and TypeScript page structure, reusable controls and dialogs |
| [Projects](src/data/projects.ts), [journey](src/data/journey.ts) | Project links, descriptions and timeline milestones |
| [Games](src/games), [simulators](src/simulators) | Game logic and interactive project previews |
| [Styles](src/styles), [motion](src/motion), [3D](src/three) | Responsive CSS, local fonts, GSAP ScrollTrigger, Three.js and React Three Fiber |
| [Interactions](src/legacy/interactions.js) | Navigation, skills and contact behavior |
| [Photo definitions](src/data/images.ts), [originals](public/assets/aistudio), [Vite config](vite.config.ts) | Sharp generates responsive WebP variants during the build and Vite copies the originals unchanged. |

Compact touch devices and devices with limited CPU capacity default to a static hero. Where supported, the 3D control loads the renderer on demand. Reduced motion, data saving and unavailable WebGL keep the static presentation available.

## Verification and release

Run `pnpm test`, `pnpm build`, `pnpm check:pages` and `pnpm audit:browser` in that order. The browser checks need Edge on Windows or Chrome elsewhere. The [Pages workflow](.github/workflows/pages.yml) verifies pull requests to main and publishes verified builds from main.

See the [release guide](RELEASE.md) for setup, checks and recovery, and the [Phase 10 audit](PHASE-10-AUDIT.md) for mobile measurements and remaining device tests.
