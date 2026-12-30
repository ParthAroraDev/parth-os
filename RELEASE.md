# PARTH.OS 2.0 release guide

**2.0.0-rc.1** is a local release candidate on `portfolio-v2`. Publication requires a separate approval. This guide covers the first migration from the static site and subsequent updates.

The candidate adds the React and Vite site, optional 3D and scroll effects, five interactive projects, mobile game controls, project-specific repository links and the Build with Codex milestone. It retains the seven original photographs.

## Verify the candidate

Use Node 24 and pnpm 11.25.0 from the repository root.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm test
pnpm build
pnpm check:pages
pnpm audit:browser
```

- The build runs TypeScript checks and generates `dist/`. Rebuild after source changes before running the Pages and browser checks.
- The Pages check validates the canonical URL, project base, entry assets, fonts, social image, WebP variants and byte equality of the original photos.
- The browser suite starts its own preview. It uses installed Edge on Windows and Chrome elsewhere. Set `BROWSER_CHANNEL` to `chrome` or `msedge` to override the default.
- For additional review run `pnpm audit --prod` with registry access and `pnpm audit:lighthouse` with the built site. Set `AUDIT_RUNS=3` for three samples and `TRACE_AUDIT=1` for diagnostic output. These checks run separately from CI.

### Remaining release decisions

- [ ] Review the [Phase 10 measurements](PHASE-10-AUDIT.md). Both mobile medians exceeded 90. The first Edge and Chrome runs scored 69 and 76 respectively, so check cold launches on physical devices. The deferred 3D renderer still triggers a Vite size warning at about 247 KB compressed.
- [ ] Run `pnpm preview` and test on a low-end Android phone and iOS Safari with VoiceOver. Check orientation changes, keyboard focus, the gallery, both games, reduced motion and the 3D toggle on supported hardware.
- [ ] Review every file under `public/` for publication. All seven originals, including two outside the current photo selection, will be accessible at their public URLs.
- [ ] Review `git status --short --untracked-files=all`. Include the workflow, lockfile, tests, new source directories, favicon, workshop JPEG and docs in the future reviewed change. Keep generated output and local settings out of Git.
- [ ] Confirm the version in package.json and README matches the intended release. Record the approved revision and the last working production revision.

## What GitHub Actions will do

The [workflow](.github/workflows/pages.yml) uses pinned actions and a frozen lockfile. Only the deployment job receives Pages write and OIDC permissions. It uses the `github-pages` environment and needs no personal access token.

| Event | Result |
| --- | --- |
| Push to `portfolio-v2` without an open PR | No run |
| Pull request targeting `main` | Checks only |
| Push or merge to `main` | Checks, upload of `dist/`, then deployment on success |
| Manual run on `main` | Rebuild and publish on success |
| Manual run on another branch | Checks only |

## First publication after approval

1. Record the current Pages source, branch or workflow, folder, environment restrictions and live revision. Confirm that the existing site can be recovered from that revision.
2. Submit the reviewed changes via a pull request to `main`. Wait for **Verify production build** on the GitHub runner. Investigate any Linux filename casing, dependency or browser failures before proceeding.
3. Before merging, open [Pages settings](https://github.com/ParthAroraDev/parth-os/settings/pages) and select **GitHub Actions** under **Build and deployment → Source**. Serving the repository root would expose the unbuilt Vite entry point. Restrict the `github-pages` environment to `main` and configure any desired review gate. See [GitHub’s Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
4. Merge only when ready to publish. Monitor **Portfolio checks and Pages** in [Actions](https://github.com/ParthAroraDev/parth-os/actions). The manual trigger becomes available once the workflow is on the default branch. A manual run on main is also a deployment.
5. Open the [production URL](https://partharoradev.github.io/parth-os/) in a fresh session. Verify scripts, styles, fonts, photos and the social image load without 404s. Reload the workshop deep link, play both games, try the three simulators, follow all five project links and test email copy and keyboard navigation. Record the successful run and revision.

## Recovery

If checks fail before deployment, verify the existing site still serves the previous release. Correct the failure before retrying. For a transient deployment error, retry only the intended approved revision after confirming no newer release supersedes it.

**First migration.** If the old site was served from a branch root, restore the verified legacy revision on a dedicated recovery branch and point Pages to that branch and its original folder. Verify the legacy HTML, stylesheet, script and photos together. If a previous workflow published the site, restore its known-good artifact or rebuild from its recorded revision using that workflow. Reconfirm the Pages source before trying 2.0 again.

**Later releases.** Prepare a reviewed revert of the faulty change while retaining the working Pages workflow. Run the full checks, then publish the approved correction through main and repeat the production checks.
