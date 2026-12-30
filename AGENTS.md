# AGENTS.md

Bilingual (Hungarian, English) portfolio site for Bence Czimbercsik. Read [DESIGN.md](DESIGN.md) before changing anything visible.

## Stack

Next.js (App Router, static export), React, TypeScript, CSS Modules. Hosted on Cloudflare Pages. No UI, animation, icon or i18n library: ask before adding a dependency.

TypeScript stays on 6.x until `eslint-config-next` supports 7.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Static export to `out/` |
| `npm run preview` | Serves `out/` with the Pages Function on port 8788 |
| `npm run lint`, `npm run typecheck` | Static checks |
| `npm test` | Playwright against `out/`, so build first |
| `npm run og` | Redraws the link preview images; needs `preview` running |

## Structure

- `src/content/`: every visible string. `types.ts` defines the shape, `hu.ts` and `en.ts` fill it, `site.ts` holds links and the email address, `projects.ts` lists the projects with their images and links.
- `src/app/[lang]/`: the page, its layout and metadata, at `/hu` and `/en`.
- `src/app/global-not-found.tsx`: the 404 page, in both languages.
- `src/components/`: one component per section, each with its CSS module.
- `src/components/Track/`: the ski track down the page. `route.ts` is pure geometry, `Track.tsx` draws it and follows the scroll, `Waypoint.tsx` marks its turns.
- `src/components/Terrain/`: the contour lines. `contours.ts` computes them at build time.
- `src/components/Hobbies/`: the hobby list and the drawing beside it. `shapes.ts` describes one shape per hobby.
- `src/lib/`: fonts, noise, the contour line algorithm shared by the two drawings, and `structuredData.ts`, the schema.org description for search engines. It takes the current job from the first entry in `work.jobs`; the school names are in the file itself.
- `public/_headers`: response headers on Cloudflare.
- `src/styles/tokens.css`: colours, type sizes and spacing.
- `functions/index.ts`: redirects `/` by saved language, then `Accept-Language`, then English.

## Common changes

- **Text:** edit both `hu.ts` and `en.ts`. A missing key fails the type check.
- **Job:** add to `work.jobs` in both files, newest first. `description` is optional. Put the logo in `src/assets/logos/` with a transparent background and no margin, and list it in `src/content/logos.ts` under the same company name.
- **Project:** three steps.
  1. Add an entry to `projects.ts` with an `id`, in the order it should appear. `image` (a file in `src/assets/images/`) and `url` are optional.
  2. The type check now asks for the same id under `projects.items` in `hu.ts` and `en.ts`. Add `imageAlt` if there is an image and `linkLabel` if there is a url.
  3. Look at the page. The track changes sides after each project by itself, and the sections below follow.
- **Hobby:** add its id to `hobbyIds` in `types.ts`. The type check then asks for a name and a short text in both languages and a shape in `shapes.ts`.
- **CV:** not published. To add one, replace `cv: null` with `{ label, href }` in both files, and update `.gitignore` and the test that expects no CV.
- **Language:** add it to `locales` in `types.ts`, then follow the type errors. Also update `functions/index.ts`, `languages` in the layout, the 404 page, `scripts/og-images.mjs` and the tests.
- **Name, intro or hero design:** run `npm run og` afterwards.

## Writing

- Only state facts that are already in the content files or confirmed by the site's owner.
- Plain, short sentences in the first person. No slogans, no skill percentages.
- Write each language naturally; do not translate word for word. Name order is Czimbercsik Bence in Hungarian, Bence Czimbercsik in English.
- The portrait is for the page only, not for image search or link previews. Keep `noimageindex`, the portrait rule in `public/_headers`, and the portrait-free preview images. The rule matches files named `portrait*`, so keep that name.

## Done means

1. `lint`, `typecheck`, `build` and `test` pass.
2. You looked at both languages at 360, 768 and 1440 px.
3. It works by keyboard, and with reduced motion switched on.
4. Nothing on the "Never" list in DESIGN.md has crept in.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
