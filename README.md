# sazzadfahimsw.github.io

Personal portfolio of Muhammad Sazzad Hossain, a backend engineer working in C#, ASP.NET Core and PostgreSQL.

Live at **https://sazzadfahimsw.github.io**

## Stack

- Next.js (App Router) with static export
- TypeScript
- Tailwind CSS v4
- Deployed to GitHub Pages by GitHub Actions on every push to `main`

## Run it locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Build the static site into `out/`:

```bash
npm run build
```

Type-check only:

```bash
npm run typecheck
```

## Edit the content

All text lives in typed data files, so updating the site never means touching layout code.

| File | What it holds |
| --- | --- |
| `src/data/profile.ts` | Name, headline, intro, contact links, quick facts, navigation |
| `src/data/projects.ts` | Featured project (ledger-core) and selected work |
| `src/data/experience.ts` | Roles for the experience timeline |
| `src/data/skills.ts` | Skill groups |
| `src/data/credentials.ts` | Certifications, education and publication |
| `src/data/types.ts` | Types for all of the above |

The résumé is served from `public/Muhammad-Sazzad-Hossain-Resume.pdf`. Replace that file to update it.

## Project structure

```
src/
  app/          layout, metadata, page, sitemap, robots, 404
  components/   one component per section, plus shared UI
  data/         site content
public/         résumé, Open Graph image
```

## Deployment

`.github/workflows/deploy.yml` type-checks, builds and publishes `out/` to GitHub Pages. In the repository settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.
