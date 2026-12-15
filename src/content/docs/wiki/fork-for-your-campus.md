---
title: Fork Room TBA for your campus
description: What you have to change to run Room TBA for a different campus—the UPLB-specific data and glue to rip out, the config to repoint, and the parts you write yourself.
---

[Room TBA](https://room-tba.uplb.tools) is built for UPLB, and its MIT license lets you fork it. This isn't a "swap the logo and ship" kind of fork, because a lot of the app is UPLB data and UPLB-specific glue. Below is what you replace, in the order that matters, with the real file paths.

## What you keep

The engine is generic, so you don't rewrite any of the following:

- The map UI, search bar, side panel, and pin flyouts.
- PGlite offline cache (the app answers "where is this room" with no signal).
- The editor and the suggest-an-edit review queue.
- The course planner and the personal-schedule routing.
- Events on the map, alias synonym matching, share links.
- The Drizzle schema. Tables for `buildings`, `rooms`, `classes`, `aliases`, `events`, `organizations`, `places`, `colleges`, `dorms`, `jeepney_routes`, and final exams are campus-shaped, not UPLB-shaped.

## What is UPLB-only (rip out or replace)

| File / thing | Why it's UPLB-only |
| --- | --- |
| `src/lib/site.ts` | Site name, URL, title, and description are UPLB. |
| `src/campus.config.ts` | Map bounds, default camera, the Mt. Makiling terrain block, the jeepney transit flag and label, and E2E fixture coordinates. `bun run fork:init` rewrites it for you. |
| `src/constants/community-links.ts` | UPLB Tools, Discord, and Messenger links. |
| `public/room_info.json` | UPLB buildings, aliases, and walking directions. Seed file for aliases. |
| `src/constants/jeepney-routes.ts` + `jeepney-geometries.json` | UPLB jeepney routes. Replace with your routes, or set `campusTransit.enabled: false` if your campus has no equivalent. |
| `scripts/import-amis-classes.ts` | AMIS is UPLB's course system. You don't have AMIS. |
| `scripts/import-final-exams.ts` | Reads UPLB OUR finals JSON. |
| `scripts/import-osa-organizations.ts` + `scripts/import-campus-office-directory.ts` | UPLB org and office directories. |
| `astro.config.mjs` `site` | Hardcoded to `room-tba.uplb.tools`. |
| The database contents | Every row is UPLB. The schema stays and the data goes. |

If a fork only changes the logo and the site name, it's still a UPLB app pointing at UPLB data.

## What you need before you start

- A GitHub account (to fork).
- [Bun](https://bun.sh) 1.3+ on your machine.
- A [Supabase](https://supabase.com) project. Free tier is fine for a small campus.
- A [MapTiler](https://maptiler.com) key for vector and terrain tiles. A free tier exists, so watch the quota.
- Your campus data: a building list with coordinates, room codes, class schedules from your registrar or SAIS equivalent, and a final-exam schedule if you want that panel.
- Somewhere to deploy. [Vercel](https://vercel.com) free tier works, and the app is built for the Vercel adapter.

## The actual steps

### 1. Fork and clone

Fork `uplbtools/room-tba` on GitHub, then run:

```bash
git clone https://github.com/<your-org>/room-tba.git
cd room-tba
cp .env.example .env.local
```

### 2. Make a Supabase project and grab the URL

Create a project. In SQL settings, copy the **session pooler** connection string (the one ending in `*.pooler.supabase.com`). Paste it as `DATABASE_URL` in `.env.local`, and set `ADMIN_SESSION_SECRET` to 32+ random characters (it signs editor sessions).

### 3. Install and create the tables

```bash
bun install
bunx drizzle-kit push
```

`drizzle-kit push` creates every table from `drizzle/schema.ts` in your Supabase Postgres. You start with an empty campus.

### 4. Run `bun run fork:init`, which rewrites `src/campus.config.ts`

```bash
bun run fork:init
```

The script asks for your campus name, site URL, map center, bounds, default zoom, and whether you want the 3D terrain and transit overlays, then regenerates the single config file. It refuses to run on a dirty git tree (pass `--force` to override) so the rewrite is easy to review. You can also edit the file by hand:

- `campusSite` holds `url`, `name`, `title`, and `description`.
- `campusMap` holds `maxBounds` (the lng/lat box that keeps the camera on your campus) and `defaultCamera` (`center: [lng, lat]`, `zoom`, `pitch`, `bearing`).
- `campusTerrain` holds the 3D terrain source, bounds, and camera. `enabled: false` gives a flat map with no terrain controls anywhere.
- `campusTransit` is the campus transit overlay. `enabled: false` hides the map layer, sidebar entry, deep links, and sitemap entries, and `label` renames the menu entry (UPLB says jeepney, yours may say shuttle).
- `campusTestFixtures` holds coordinates the E2E suite seeds its test building and dorm at. Keep them inside your bounds and the Playwright suite runs unchanged.
- `campusCommunity` holds your org, GitHub, Discord, and Messenger links. Delete entries you don't have.

The rest of the app (`site.ts`, `map-terrain.ts`, `community-links.ts`, `astro.config.mjs`, the transit UI, `scripts/e2e-reset-db.ts`) imports from here.

### 5. Delete or replace the UPLB data files

- Replace `public/room_info.json` with your buildings (or delete it and seed the DB directly).
- Replace the routes in `src/constants/jeepney-routes.ts` and `jeepney-geometries.json` with your campus transit, or leave them and set `campusTransit.enabled: false`.
- Delete the UPLB import scripts you can't reuse: `import-amis-classes.ts`, `import-final-exams.ts`, `import-osa-organizations.ts`, and `import-campus-office-directory.ts`. Keep them as reference while you write your own.

### 6. Start the dev server

```bash
bun dev
```

Open `http://localhost:4321`. The map loads with your new center and bounds. Nothing is on it yet because the DB is empty.

### 7. Run `fork:check` to catch what you missed

```bash
bun run fork:check
```

It scans the repo for hardcoded UPLB strings you forgot to replace (`uplb`, `uplb.tools`, `AMIS`, `Makiling`, `PSLH`, the UPLB map center coords, and Messenger invites) and reports `file:line` hits with hints. On a finished fork it should report zero. Wire it into your fork's CI (`--silent` for exit-code-only) so a stray UPLB string doesn't sneak back in on a merge from upstream.

## Loading your own data

You can load data two ways, and you should use both.

The first way is the in-app editor. Create your admin account once with `ADMIN_NEW_PASSWORD='…' bun run scripts/set-admin-user.ts admin`, then log in at `/?editor=login` as `admin`. Drop pins, add buildings and rooms, set aliases. This is how you fix data day-to-day and how volunteers contribute without touching the DB.

The second way is a seed script. Run `bun run seed:sample` first. It loads a small fictional campus (`data/sample-campus/`) into an empty database so the whole app works before you have any real data. For your first real bulk load, replace the sample JSON with your campus and reuse `scripts/seed-sample-campus.ts`, which is a Drizzle upsert and safe to rerun. The walkthrough is in `docs/fork-data-guide.md`.

Class schedules are the recurring part. Room TBA pulls from AMIS, which is UPLB's system. Flatten whatever export your registrar or SAIS equivalent gives you into the documented shape of `bun run import:classes-generic` and rerun it each term. `data/sample-campus/classes.csv` is the worked example.

After you change the Drizzle schema, regenerate the offline cache schema so PGlite matches Postgres:

```bash
bun run generate:pglite-schema
```

## Deploy

Import your fork into Vercel. Set these env vars in the project, for Production and Preview:

- `DATABASE_URL`: your Supabase pooler URL.
- `ADMIN_SESSION_SECRET`: 32+ random chars, signs editor cookies.
- `PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`: from a free Cloudflare Turnstile widget. Production sign-in, sign-up, and password reset refuse to run without the secret (set `TURNSTILE_ALLOW_UNCONFIGURED=1` only on a private test deploy).
- `ISR_BYPASS_TOKEN`: 32+ random chars, must match `bypassToken` in `astro.config.mjs`. Without it, editor publishes don't revalidate SEO pages.
- `PUBLIC_MAPTILER_KEY`: your MapTiler key.
- `PUBLIC_APP_ENV`: `production` on production deploy and `staging` on preview.

Push to your default branch and Vercel builds it. The build needs `DATABASE_URL`, or prerendered pages fail with a 500.

## The painful parts

- **Class import is write-your-own.** AMIS is UPLB-only. Your registrar's export is the long pole. Budget time for it.
- **Map tiles cost money at scale.** MapTiler free tier is fine for a campus with a few thousand users. If the whole student body hits it during enrollment, you may need a paid plan or a self-hosted tile server.
- **The 3D terrain needs a DEM.** If your campus is flat, set `campusTerrain.enabled: false` in `campus.config.ts`. Without a DEM you get no 3D hills.
- **Supabase free tier pauses after a week of no activity.** Fine for a small campus; for high traffic, upgrade or self-host Postgres.
- **You're maintaining a fork.** Upstream moves. Keep your campus-specific changes in the clearly UPLB-marked files above so merges don't stomp your data config.

## License and credit

Application code is MIT. Keep the `LICENSE` file. You can run a fork for your campus, sell hosting around it, or teach with it without asking.

The UPLB database contents aren't a MIT dump you can ship unchanged. Replace campus rows with your own. Community-curated map entities in upstream Room TBA are [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/). If you reuse those entities, credit Room TBA / UPLB Tools. OpenStreetMap data stays ODbL. AMIS and other university imports aren't open bulk data.
