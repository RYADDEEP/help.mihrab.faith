# Deploying help.mihrab.faith to Vercel

This is a static Vite SPA. `vercel.json` already rewrites all routes to
`/index.html` so deep links (e.g. `/premium`) work on refresh.

## 1. Create the Vercel project

1. Push this repo to GitHub (branch `feat/help-site-door1`, then merge to
   `main` when ready — Vercel auto-deploys `main`).
2. In the Vercel dashboard: **Add New… → Project → Import** the
   `RYADDEEP/help.mihrab.faith` repository.
3. Vercel auto-detects **Vite**. Confirm the build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Deploy. The first build produces a `*.vercel.app` preview URL.

> Note: `main` is the production branch. Pushes to other branches create
> preview deployments; merging to `main` updates production.

## 2. Wire the custom domain `help.mihrab.faith`

1. Project → **Settings → Domains → Add** → enter `help.mihrab.faith`.
2. Vercel shows the DNS record to create. At the DNS provider for
   `mihrab.faith`, add the record Vercel specifies — typically:
   - **CNAME** `help` → `cname.vercel-dns.com`
   (If `help` must be an apex/ALIAS instead, follow Vercel's on-screen value.)
3. Wait for DNS to propagate; Vercel issues the TLS certificate automatically.
4. Confirm `https://help.mihrab.faith` serves the guide and that switching
   language + navigating between the seven pages works.

## Local sanity check before deploying

```bash
npm install
npm run build      # must succeed
npm run preview    # serves dist/ locally to verify the production bundle
```
