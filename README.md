# Playwright + Vite + Tailwind Example

End-to-end visual regression example using **Vite**, **React**, **Tailwind CSS v4**, **`@playwright/test`**, and **`@get-snappy/playwright`**.

## What It Demonstrates

- Capturing full-page responsive snapshots (`1280x720` and `375x812`) with `snap(page, ...)`
- Capturing dark-mode snapshots (`dark_mode: true`)
- Masking dynamic timestamps (`mask: ['[data-testid="live-clock"]']`) so `--check-flaky` stays 100% deterministic
- Preserving live form input, `<select>`, and checkbox state via `createSnap(testInfo, ...)` and `@get-snappy/dom-serialize`
- Serving compiled static assets from `local_dist_dir: "dist"`

## Run Locally (No API Key Required)

```bash
npm install
npx get-snappy install-browsers
npm run snappy:dry-run
```

Inspect `.snappy-dry-run/diagnostics.json` and `.snappy-dry-run/run1/` to review captured screenshots.

## Connect to Get Snappy in CI

This repository includes [`.github/workflows/snappy.yml`](.github/workflows/snappy.yml):

1. Create a project in [Get Snappy](https://get-snappy.com) and copy its API key.
2. Add `GET_SNAPPY_API_KEY` as a GitHub Actions repository secret (**Settings → Secrets and variables → Actions**).
3. Push to `main` to establish your baseline, then open a pull request (for example, change a color or heading in `src/App.tsx`) to see Get Snappy report visual diffs directly on the PR.

Without `GET_SNAPPY_API_KEY` configured (such as on fork PRs), the workflow automatically falls back to `npm run snappy:dry-run`.
