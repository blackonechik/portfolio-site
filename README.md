# portfolio-site

Personal portfolio site: Next.js, exported as a fully static site (`out/`).

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # writes static files to ./out
npx serve out   # preview the export locally
```

## Deploy on Render (Static Site)

Repository settings for the Render "New Static Site" form:

| Field             | Value                         |
| ----------------- | ----------------------------- |
| Source            | `blackonechik/portfolio-site` |
| Branch            | `main`                        |
| Root Directory    | _empty_                       |
| Build Command     | `npm run build`               |
| Publish Directory | `out`                         |

Node version comes from [.nvmrc](./.nvmrc) (22). No rewrites or redirects are
needed: `output: "export"` with `trailingSlash: true` in
[next.config.ts](./next.config.ts) emits `projects/<slug>/index.html`, so clean
URLs resolve on any static host, and the generated `404.html` is used
automatically.

Set the custom domain in Render, then point that domain's DNS at Render.

### Environment variables

| Variable                        | When       | Purpose                                               |
| ------------------------------- | ---------- | ----------------------------------------------------- |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Build time | Google Analytics id (`G-XXXXXXXXXX`); omitted = no GA. |
| `NEXT_PUBLIC_WEBAPP_URL`        | Build time | Optional override of the external webapp origin.      |
| `NEXT_PUBLIC_MEDIA_BASE`        | Build time | Optional media CDN prefix for `public/` assets.       |

`NEXT_PUBLIC_*` values are inlined during the build, so changing one requires a
redeploy. Add them under the service's **Environment** tab.
