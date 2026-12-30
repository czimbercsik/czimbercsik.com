# DESIGN.md

## Idea

A mountain at night, seen as a map. Bence skis, and scrolling a page is a descent. The portrait stands on the summit with contour lines closing around it. A ski track leaves from there, swings from side to side past the sections and runs off the page after the contact details.

The mountain is only in the drawing. The text never mentions it, and there are no snowflakes, skis or peaks as icons. If a new element belongs neither to the mountain nor to the content, leave it out.

## Colour

Dark only, and easy on the eyes at night: a blue-black background, soft blue-grey text, one blue accent. Values live in `src/styles/tokens.css`; never write a hex colour in a component.

| Token | Value | Contrast on background | Use |
|---|---|---|---|
| `--color-bg` | `#05080F` | | Page background |
| `--color-text` | `#C6D1E2` | 13.0 | Headings, text, logos |
| `--color-muted` | `#8493AB` | 6.4 | Dates, facts |
| `--color-accent` | `#6BA6FF` | 8.1 | Links, focus, fresh track, stops, portrait ring, open hobby |
| `--color-line` | `#26436F` | 2.0 | Track not yet reached, job lines, every fourth contour |
| `--color-contour` | `#12213A` | 1.2 | Other contours |

Text is never pure white. Photos and screenshots are dimmed with `filter: brightness()` to 82 to 85%, because they are the brightest things on the page. Their colours stay natural.

## Type

Two families, with levels separated by size, weight and family together.

| Level | Font | Size |
|---|---|---|
| Name | Archivo, 700 | 14vw on phones, otherwise 60 to 160 px |
| Section heading | Archivo, 600 | 36 to 64 px |
| Company, project name | Archivo, 600 | 24 to 40 px |
| Email address | Archivo, 500 | 22 to 64 px |
| Intro | Atkinson Hyperlegible Next, 400 | 20 to 28 px |
| Story in About | Atkinson Hyperlegible Next, 400 | 18 to 26 px |
| Text | Atkinson Hyperlegible Next, 400 | 17 to 19 px |
| Dates, navigation | Atkinson Hyperlegible Next, 400 | 15 to 16 px |

Both fonts load the `latin-ext` subset, which Hungarian ő and ű need. Any replacement must have it too. Text wraps at the edge of its column, never earlier: no `text-wrap: pretty`, and no narrow `max-width` where there is visibly more room. The intro puts each sentence on its own line, except on phones, where it runs on.

## Layout

- Everything is left-aligned. A section leaves `--lane-space` on the side where the track runs (`right` or `left` in `section.module.css`).
- Wide screens: the track runs right of Work and left of the first project, then changes sides after every project. About and Contact share the last side.
- Below 56rem it keeps to the left edge all the way down.
- The track's turns separate the sections, so they need no boxes of their own.

## The mountain

- **Contours** (`Terrain`): computed from seeded noise at build time, so they need no JavaScript in the browser. One peak, behind the portrait, and no second one. The lines must stay faint enough to read text over.
- **Track** (`Track`): two thin parallel lines. `Waypoint` pairs mark each turn, and `Track` joins them in document order. To reroute it, move waypoints. Never draw a second track.
- The track is dim, and brightens down to where the visitor has scrolled. It moves only in answer to scrolling. With reduced motion it does so without easing. On narrow screens it does the same on the left edge, away from the scrollbar.
- Both are decoration: hidden from screen readers, and the page works without them.

## Components

- **Portrait:** the photo with its own background, in a round frame with a thin blue ring. At most 272 px wide. Do not cut it out, tint it or enlarge it. It never appears in link previews.
- **Job:** its line runs on to the track and ends in a stop. Newest first. The logo is a single-colour shape in `--color-text`, never in brand colours.
- **Project:** name, one line of facts, short text, an optional image and an optional link. Give a project an image when it has something to show; a text-only one takes less room. The game stays on its MacBook, on a transparent background. Other projects do not need the same frame.
- **Hobbies:** a list of large names beside one drawing in contour lines. Clicking a name opens its text directly under it and turns the drawing into that hobby's shape. One is always open. On wide screens the text belongs under its name, and the list reserves room for the longest one so the page does not move. Scrolling must never change the hobby or hold the page. On narrow screens the names stand in two columns, with the drawing and then the text in fixed places below them. On a phone held sideways the drawing moves to the right of the names and the text, so that all three fit on the screen. Choosing a hobby changes only what is in those places: no name, drawing or page position may move, and nothing may stick to the top of the screen, where phones have their camera. With reduced motion the change is immediate. Shapes live in `Hobbies/shapes.ts`; keep every gap and stroke in them at least 11 units wide, or the lines break up.
- **Story:** two connected paragraphs in large type, over the full width. No columns and no loose sentences.
- **Links:** accent colour with a thin underline, text colour on hover. The hobby names are the only buttons.
- **Focus:** 2px accent outline, 4px away. Never remove it.
- **Contact:** large email address and plain links on the page background.

## Never

- Orange, or any warm accent
- Pure white text or large bright surfaces
- Styling borrowed from the tower defense game
- Gradients, emoji, a light mode, shadows, glass effects, rounded cards
- A tiny uppercase label above a heading
- An italic or accent-coloured second line in a headline
- Numbering such as 01, 02, 03 on sections, steps or navigation
- Icons in softly tinted squares, or icon grids
- A call-to-action box at the bottom of the page
- One font in one weight, with no hierarchy
- Centred blocks of text
- Sections that fade or slide in on scroll
- Decoration that has nothing to do with the mountain or the content
