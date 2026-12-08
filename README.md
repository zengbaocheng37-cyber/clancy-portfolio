# Clancy Portfolio

An all-English, warm-toned editorial portfolio. The hero is a clickable 4:3 video scene with an interactive character.

## Run locally

No dependencies or build step:

```bash
cd portfolio
python -m http.server 8765
# or: npx serve .
```

Open `http://localhost:8765`.

## Structure

```
portfolio/
├── index.html      page structure and all copy (English)
├── styles.css      styling, responsive layout, case-study modal
├── script.js       hero interaction, reveals, cursor, modal
├── assets/
│   ├── videos/
│   │   ├── hero-default.mp4
│   │   └── hero-wave.mp4
│   ├── img/hero-poster.jpg
│   └── works/
│       ├── logo-01..07.webp          seven logo applications
│       ├── visual-01..13.webp        thirteen concept visuals
│       ├── floorplan-hyatt.webp      Grand Hyatt Level 2 floor plan
│       ├── floorplan-exhibition.webp customised exhibition layout
│       ├── capacity-charts.webp      Grand Hyatt capacity charts
│       ├── nextour-cover.webp        proposal cover
│       ├── neXtour_Expo_2026_Event_Proposal.pdf
│       ├── sppa/                     second case study assets
│       │   ├── sppa-logo.webp
│       │   ├── sppa-cover.webp
│       │   ├── concept-01..04.webp / moodboard.webp
│       │   ├── facade-01..03.webp
│       │   ├── venue-01..04.webp / stage.webp / firepit.webp
│       │   ├── benchmark-01..06.webp / senses-01..02.webp
│       │   ├── initiative-mug.webp / initiative-wishlog.webp
│       │   └── sppa2026-proposal.pdf
│       └── tlc/                      third case study assets (PDF pages only)
│           ├── tlc-cover.webp        catalogue cover
│           ├── tlc-contents.webp / tlc-why-tlc.webp / tlc-architecture.webp
│           ├── tlc-core-modules.webp / tlc-engagement-modules.webp / tlc-addon-modules.webp
│           ├── tlc-recipe*.webp / tlc-inventory*.webp
│           ├── tlc-framework.webp / tlc-nine-step.webp / tlc-cycle-*.webp / tlc-scope.webp
│           └── tlc-best-in-class-catalogue.pdf
└── README.md
```

## Hero title

Both source videos already contain the `Hello, I‘m Clancy.` artwork, with the character correctly overlapping the text. A second HTML title would cause double vision, so the visible title stays in the video and a visually hidden semantic `<h1>` is kept for accessibility and SEO. Both videos carry an audio track; the page forces mute.

The yellow/white shift in `Clancy.` is animated inside the source footage, not a CSS effect.

On desktop the hero fills the whole first screen: the video uses `object-fit: cover` with `object-position: center top` so the baked-in title at the top stays complete while the lower desk area is cropped. On narrow screens the video is shown complete at full width (`object-fit: contain`), with a matching warm background filling the space above and below so the title near the right edge is not cut.

## Interactions

- Click / tap the character: cross-fade to the waving video, play once, hold on the "pointing down" frame.
- A "Scroll down" cue appears; clicking it scrolls to About.
- After about 2.4 seconds the scene fades back to the default loop and can be replayed.
- Keyboard: Tab to the character hotspot, then Enter / Space.
- Work 01 opens the neXtour case-study overlay. Use the top navigation to jump between Overview, Logos, Visuals, Agenda, Floor plan and Financials. Close with the Close button, backdrop click, or Esc.
- Work 02 opens the SPPA case-study overlay. Its navigation jumps between Overview, Concept, Facade, Venue, Benchmarks and Initiatives.
- Work 03 opens the TLC case-study overlay. Its navigation jumps between Brief, Architecture, Packaging, System and Delivery. URLs such as `#case-tlc` and `#tlc-system` deep-link into the case.
- Click any image inside a case study to open the image viewer. The viewer stays within the case you opened: 23 images for neXtour, 20 for SPPA, 19 for TLC. Use the arrow buttons or ← / → keys to cycle; Esc closes only the viewer, leaving the case study open.

## Case themes

Each case study is its own designed space, not a shared template. The theme is scoped by a class on the `.case-modal` element:

- `case-modal--nextour` — dark night-lab: neon-green light trails, a faint grid, glowing X watermark, monospaced chapter labels and high-contrast tables.
- `case-modal--sppa` — warm festive: Playfair Display serif headings, fairy lights, timber-toned frames, festive red accents and card surfaces.
- `case-modal--tlc` — printed catalogue: teal/orange editorial system, oversized BIC watermark, numbered module cards, a scrolling catalogue shelf and a dark event-code panel.

All theme rules live in the per-case theme block at the end of `styles.css`. To add another project, duplicate a modal, give it a new `case-modal--<name>` class and add a matching scoped block; the shared layout, lightbox and tab logic keep working unchanged.

Headings are written as plain, descriptive labels rather than creative one-liners, so each section is understandable at a glance.

## neXtour case study

The case study is deliberately **curated rather than embedded**: a 59-page, 30 MB PDF would be a poor in-page experience. Item 01 opens a scrollable overlay with:

1. the primary neXtour logo and the proposal cover,
2. role / place / deliverable metadata,
3. a short English brand narrative derived from the supplied Word document,
4. **Logo portfolio** — all seven identity applications: primary, outline, tonal on black, full colour on black, particle, line art and high-contrast green,
5. **Concept visuals** — all thirteen scene images: arrival, keynote, plenary, the X installation, interactive wall, exhibition floor, lounge, skyline, workshop, ceiling light, info counter, evening reception and expo lounge,
6. **Detailed Agenda** — a three-day overview plus tabbed timelines (18 / 17 / 10 sessions) with times, session names and venues, taken from Appendices A and B,
7. **Spatial planning / floor plan** — the Grand Hyatt Macau Level 2 floor plan that the concept was built on, the customised Salão do Teatro exhibition layout, the official capacity charts, and a space-by-space role table,
8. **Financial statement & budget** — tabbed views for the budget summary, the five-scenario matrix and 14 key pricing assumptions from the budget model,
9. a clear link to the full PDF.

The 500-delegate / 36-exhibitor headline figures were deliberately left out; the actual attendance and funding inputs only appear as scenario variables inside the financial model.

Every one of the 23 images is clickable and opens a shared lightbox with previous/next navigation.

The PDF is a local copy. For a deployed site, host it externally or on a CDN so the site package stays small.

## SPPA case study

Work 02 presents the **White Christmas Street Fair 2026 proposal — “Gather Around: House of Warmth & Love”** for Swire Properties Placemaking Academy. The 14-page deck was converted to a 6 MB PDF; the full proposal remains downloadable from the case study.

The overlay is organised around the work you described — core concept, storytelling and experiential direction:

1. **Overview** — cover, client / role / deliverable metadata, and the idea behind bringing the “house” into the street fair,
2. **Concept & audience** — three pillars, four audience segments and the mood board,
3. **Facade design** — three entrance directions and the design significance,
4. **Venue design** — four detailed design boards plus the Vintage Green Tram Stage and Fire Pit Lounge,
5. **Benchmarks & five senses** — Basel Weihnacht as precedent, six reference images and the five-sense framework localised with Hong Kong cues,
6. **Recommended initiative** — the “Gather Around” Heritage Mug and the Taikoo Wish Log / “Wall of Home”,
7. a link to the full PDF.

Twenty images in this case are clickable and open the shared viewer, scoped to SPPA only.

## TLC case study

Work 03 presents the **Best-in-Class Events Catalogue** for Total Loyalty Company Limited, Hong Kong. Only the supplied catalogue PDF is used for imagery; the supporting slide deck is deliberately not linked or shown.

The overlay covers the work in five clear sections:

1. **Brief & market review** — the client problem, research findings and catalogue contents,
2. **3-layer modular architecture** — Core, Engagement and Add-on Modules, with the relevant catalogue spreads,
3. **Subscription recipes** — the 1+3 and 1+2+2 formulae and their catalogue pages,
4. **Event coding & catalogue system** — the `CM-WEL-01` coding logic and detailed inventory spreads,
5. **Event management framework** — the nine execution steps and the full management cycle.

Nineteen catalogue images are clickable and open the shared viewer, scoped to TLC only. The full 49 MB catalogue is available via the download link. For a deployed site, host that PDF externally or on a CDN.

## Adding more work

In `#workList`, each `<a class="work-item">` is one slot. Duplicate an `<a>` block, replace the text in `.work-name` and `.work-desc`, then either point `href` to the project link or add `data-case="..."` and build another overlay panel.

## Other things to edit

- Email: `zengbaocheng37@gmail.com` in `index.html` (mailto and visible text).
- About copy: `#about`.
- Colours: `:root` variables in `styles.css` (`--yellow`, `--cream`, `--ink`).
- Case images: replace files in `assets/works/` (neXtour), `assets/works/sppa/` (SPPA) or `assets/works/tlc/` (TLC) keeping the existing filenames, then update the matching `alt` and `data-caption` text in `index.html`.
- Display font: Google Fonts Archivo Italic 900, falling back to Arial Black with synthesized italic.

## Compatibility

Modern Chrome / Edge / Safari / Firefox. Touch works on mobile; videos use `playsinline` to avoid iOS fullscreen. `prefers-reduced-motion: reduce` disables smooth scrolling, the custom cursor and decorative motion while keeping essential interactions.
