# Openflow — DESIGN.md

## Design language

**Patina Workshop.** Warm dark iron surface, copper accents, mono-first typography, lived-in. The opposite of neon-on-near-black: the surface feels lamp-lit, not screen-lit. The page reads like the inside of a craftsperson's terminal — useful, opinionated, not polished to plastic.

Scene sentence: *a homelab developer pulls the page up at 11pm in their basement under warm lamp light, scrolling on a 27-inch monitor, looking for the Node-RED platform they can actually run themselves.*

## Color tokens (OKLCH)

All neutrals are tinted ~50° (warm) so the surface reads like aged metal, not graphite. Chroma is dialled down at the dark extreme so the page doesn't look garish on bright monitors.

| Token | OKLCH | Use |
|---|---|---|
| `--iron-0` | `oklch(18% 0.015 50)` | page background |
| `--iron-1` | `oklch(22% 0.015 50)` | elevated surfaces, code blocks |
| `--iron-2` | `oklch(27% 0.018 48)` | hover surface, inline code background |
| `--iron-3` | `oklch(34% 0.018 45)` | hairlines, borders |
| `--ash` | `oklch(60% 0.015 50)` | secondary text, labels |
| `--bone` | `oklch(92% 0.012 65)` | primary text |
| `--highlight` | `oklch(98% 0.010 70)` | headlines, emphasis |
| `--copper` | `oklch(70% 0.14 50)` | accent: links, prompts, focus rings |
| `--copper-deep` | `oklch(58% 0.13 45)` | primary button fill |
| `--copper-glow` | `oklch(76% 0.10 60)` | hover state of copper |

Color strategy: **Restrained.** Copper is the only chromatic value on the page, and it never covers more than ~6% of any viewport. Every accent earns its place. No second color. No rainbow code-syntax theming.

## Typography

| Role | Family | Weight |
|---|---|---|
| Display + body mono | IBM Plex Mono | 400 / 500 / 600 |
| Long-form prose | IBM Plex Sans | 400 / 500 / 600 |

IBM Plex was chosen deliberately: it's a serious, industrial type family (designed for IBM's brand by Bold Monday) with workshop personality. Its mono is one of the most legible monos at body sizes, and the sans pairs with it natively. JetBrains Mono was the runner-up — passed for being slightly too engineer-cute.

### Scale

```
xs  11px / 1.4   labels, metadata, status pill
sm  12.5px / 1.5 navigation, captions
md  14.5px / 1.6 body mono (default)
lg  15px / 1.6   long-form sans body
xl  17px / 1.55  lede
2xl 22px / 1.2   section H2 (mono)
3xl 34px / 1.05  diff H3
4xl 72px / 1.02  hero (clamp 36px → 72px)
```

Hierarchy is carried by **weight × size**, not by color. Copper is reserved for the one or two accent words per heading.

### Style choices

- **No em dashes.** Project-wide. Use commas, colons, semicolons, periods, or parentheses. The em dash is a tell of AI prose.
- **No exclamation marks** outside emoji.
- Headlines and brand chrome use sentence case, not Title Case.
- Mono is the page's *primary* type. Sans is reserved for paragraphs ≥ ~3 lines.

## Layout

- Single column, generous side gutters. Max width 1180px.
- Rhythm comes from spacing the reader can feel: 80–140px between top-level sections, never the same value twice in a row.
- The grid is implicit, not gridded. No background grid lines, no rule-every-section.
- One persistent navigation, no sidebar on the landing.

## Components

### `.brand` — the masthead

A mono prompt (`~/openflow $`) plus a blinking cursor next to the brand name. Communicates "we live in the terminal" at zero cost.

### `.install` — copyable one-liner

Inline mono panel with a copper `$` prompt and a copy button. The button is the conversion. Hover state shifts the button color to `--copper-glow`, that's the only motion.

### `.status` — the hero visual

A boxed panel styled like `openflow list` output: column headers in small-caps, rows of real instance names, a `running` / `stopped` column in copper / ash. The pulse dot in the panel header is the page's only animation other than the cursor blink. Pulse cadence is 1.8s — slow enough to feel ambient, not nervous.

### `.diff-list` — the differentiator grid

Two columns × two rows. The dividing lines are 1px iron-3 against an iron-0 background, so the grid reads as a quartered panel rather than as four cards. Each cell has a small mono index (`01 / isolation`), an H3 in mono, and a sans body. **Never** floats as four shadowed cards.

### Code blocks

Background `--iron-1`, border `--iron-3`, prompt character in `--copper`, body text in `--bone`. Inline code uses `--iron-2` background and `--bone` text. No syntax highlighting (the install commands and config snippets don't need it; honesty over decoration).

## Motion

Two animated elements only:

1. **Cursor blink** next to the brand name. 1.2s steps(2). Background steady.
2. **Status pulse dot**. 1.8s ease, opacity + shadow shift. Implies "live data" without ever being live.

Hover transitions: 240ms `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-quart). Buttons shift one of color or background, never both, never with translate. No bounce, no elastic.

## Anti-patterns (explicit bans for this project)

- No gradients except the very subtle radial vignette at the top of the page (simulates lamp light from above). No gradient text. No gradient buttons. No gradient borders.
- No glassmorphism / backdrop-blur. Solid surfaces.
- No card shadows. Borders, not shadows.
- No animated background particles, no SVG mesh, no constellation lines.
- No "Built with" badges. The "Built on" section names projects with proper credit, in prose.

## Accessibility

- Contrast: bone-on-iron-0 is 12.5:1. Copper-on-iron-0 is 5.4:1 (passes AA large, passes AA normal at body size). Ash-on-iron-0 is 5.1:1 (passes AA normal). All checked.
- Focus rings: 2px `--copper` outline, 2px offset, on every interactive element. The same color used for the prompt, so the page has a single chromatic visual language.
- All animation respects `prefers-reduced-motion`: cursor blink and pulse dot freeze.

## Pages

```
/                     landing — hero, what's different, how it works, install, built on, footer
/docs/                index — links to install + architecture
/docs/install         copy-paste install for Docker Compose, single binary, k8s
/docs/architecture    request flow, container model, MQTT topology
```

The docs use the same tokens, the same nav, and the same rhythm as the landing. Switching to docs should feel like turning a page in the same book.
