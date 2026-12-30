# czimbercsik.com

My portfolio, in [Hungarian](https://czimbercsik.com/hu) and [English](https://czimbercsik.com/en).

Built with Next.js, React and TypeScript, exported as static HTML and hosted on Cloudflare Pages. The contour lines come from seeded noise and marching squares, computed at build time ([`contourLines.ts`](src/lib/contourLines.ts)). The ski track is an SVG path drawn through waypoints in the layout ([`route.ts`](src/components/Track/route.ts)). The hobby drawings use the same contour lines around signed distance shapes, which is why they can turn into one another ([`shapes.ts`](src/components/Hobbies/shapes.ts)). No graphics or animation library is involved.

```bash
npm install
npm run dev
```

To check the production version, run `npm run build`, then `npm run preview` or `npm test`.

The design rules are in [DESIGN.md](DESIGN.md), the project conventions in [AGENTS.md](AGENTS.md).
