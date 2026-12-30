# OmniVital Design System

> A wellness OS that learns your body, builds your ritual, and gets stickier every week you use it.

## Company Overview

**OmniVital** is a full-stack, AI-powered premium performance wellness platform. It sells a *system*, not just supplements — six precision-formulated products organized into three daily time windows (Morning / Midday / Evening), wrapped in an AI advisor, ritual tracking dashboard, and privacy-preserving community called "The Collective."

The central value proposition: most supplement brands lose customers when the bottle runs out. OmniVital replaces that broken loop with behavioral infrastructure — daily check-ins, streaks, AI guidance, and community — that compounds retention.

**The six formulas:**

| Product | Window | Hero Ingredient | Category | Price | Color Tag |
|---|---|---|---|---|---|
| OV Drive | Morning | Cordyceps Militaris | Energy | $64 | Teal `#0D9488` |
| OV Adapt | Morning | KSM-66 Ashwagandha | Stress Resilience | $68 | Amber `#F59E0B` |
| OV Bright | Midday | affron® Saffron | Mood | $72 | Pink `#F472B6` |
| OV Quiet Focus | Midday | Cognizin® CDP-Choline | Focus | $66 | Indigo `#818CF8` |
| OV Neuro Night | Evening | Magnesium Glycinate | Sleep/Recovery | $74 | Violet `#7C3AED` |
| OV Cortex | Evening | BaCognize® Bacopa | Cognition | $78 | Red `#DC2626` |

---

## Products / Surfaces

| Surface | Repo | Stack | Purpose |
|---|---|---|---|
| **Consumer App** | `GenJess/OmniVital` | React + Vite + Supabase | Landing, PDPs, Auth, Collective dashboard, Community |
| **Editorial Vision** | `GenJess/omnivital-vision` | React + Vite | Luxury editorial landing (Aesop-inspired variant) |
| **Business / Investor** | `agenticjess-star/OMNIVITAL-BUSINESS` | Next.js | Valuation, roadmap, flywheel docs for stakeholders |
| **Pitch Site** | `jGPT-Automated/omnivital-pitch` | React + Vite | Investor pitch deck website |
| **v3 App** | `agenticjess-star/omniavital-v3` | React + Vite + Supabase | Latest consumer app iteration |

**Attached local assets** (`OmniVital/` folder):  
PDF business documents: `Objective current state.pdf`, `OmniVital Valuation.pdf`, `omnivital_analysis.pdf`, `omnivital_market_research.pdf`, `omnivital_product_recommendations.pdf`, `omnivital_start_here_operating_plan.pdf`

---

## CONTENT FUNDAMENTALS

### Voice & Tone
- **Confident, minimal, clinical-premium.** Speaks with authority — not hype.
- **Second person ("you") throughout.** "Your ritual." "Your advisor." "How do you feel?"
- **No fluff, no filler.** Every word earns its place. Short punchy lines over long explanations.
- **Headline style:** Short, declarative, often a contrast pair. Examples:
  - *"Your Ritual, Precision Built."*
  - *"Six formulas. Three windows."*
  - *"Building wellness that scales."*
  - *"A wellness OS that learns your body."*
- **Label style:** ALL CAPS + wide tracking (0.2–0.5em). Examples: `PREMIUM PERFORMANCE WELLNESS`, `YOUR DASHBOARD`, `7-DAY STREAK`, `MORNING`
- **No emoji.** Zero. The brand is clinical-premium, not casual-tech.
- **Casing:** Headlines use Title Case or Sentence case. Labels are ALWAYS uppercase. Body is sentence case.
- **Numbers used confidently:** `$18–24k value today`, `11k+ lines of application code`, `$6.3T wellness economy`.
- **Product names always with "OV" prefix:** OV Drive, OV Adapt, etc. Never just "Drive."
- **Community:** always called "The Collective." Members are "OVO·G Members."
- **AI advisor:** called "OV" or "your advisor" — not "chatbot" or "AI."

### Copy Examples
- Hero eyebrow: `Premium Performance Wellness`
- Hero H1: `Your Ritual, / Precision Built.`
- Hero sub: `Six precision formulas. Three daily windows. / Engineered for how you actually perform.`
- CTA primary: `Explore The Ritual`
- CTA secondary: `Join The Collective`
- Dashboard greeting: `Good morning, [Name].`
- Log prompt: `Log today — How do you feel?`
- Community lock: `Live community coming soon — OVO·G members get early access`

---

## VISUAL FOUNDATIONS

### Colors
OmniVital has **three design expressions** sharing the same core brand DNA:

**Canonical (Consumer App):**
- Background: `hsl(0,0%,4%)` — near-black
- Card: `hsl(0,0%,7%)` — slightly elevated
- Foreground: `hsl(0,0%,96%)` — crisp white
- Primary (Teal): `hsl(168,76%,42%)` = `#17a589`
- Accent (Gold): `hsl(42,80%,55%)` = `#e8a020`
- Muted text: `hsl(0,0%,55%)`
- Border: `hsla(0,0%,100%,0.07)`

**Editorial (Vision):** Warm charcoal bg, bone text, brass/champagne primary. More Aesop/luxury.

**Business:** `#0c0c0b` bg, `#e8e6df` text, `#14ac8e` teal, `#c9883a` amber, `#9b7fd4` purple.

### Typography
- **Primary font:** `Inter` — all weights 300–900. Used for all UI text in consumer app.
- **Display/editorial:** `Cormorant Garamond` — light/regular/italic. Used for luxury section heads in vision and business sites.
- **Alt sans:** `DM Sans` — used in business/investor site body.
- **Mono:** `DM Mono` — used for labels, stats, metadata in business site.
- **Letter-spacing:** Wide tracking is a signature OmniVital trait. Labels: `0.2em`. Eyebrows: `0.35–0.5em`.
- **Weight hierarchy:** 800 for hero, 700 for H2, 600 for H3, 500 for nav, 400 for body.

### Backgrounds & Imagery
- **Always dark.** No white backgrounds anywhere.
- **Hero images:** Atmospheric, nature/environment photography (mountains, stone, nature still-lifes). Always crushed under deep dark overlay gradients (`180deg, hsl(0,0%,4%) 0% → transparent 30% → hsl(0,0%,4%) 88%`).
- **Slow zoom on hero:** `scale(1.06) → scale(1)` over 2.8s on mount — a signature motion.
- **No generated illustrations, no cartoons.** Photography only.
- **Grain texture:** Subtle SVG fractal noise overlay at `0.04` opacity on editorial sections.
- **Gradients:** Radial teal glow at top-left of dashboard (`hsla(168,76%,42%,0.06)`). Never garish.

### Glassmorphism
A core OmniVital pattern on ALL cards and overlays:
```css
background: hsla(0,0%,4%,0.6);
backdrop-filter: blur(20px);
border: 1px solid hsla(0,0%,100%,0.07);
```
Navbar on scroll: `bg-background/80 backdrop-blur-xl border-b`.

### Corner Radius
- **Main app:** `2px` (0.125rem) — extremely sharp, clinical.
- **Business/pitch:** `0.5rem` — slightly softer.
- **Editorial:** `0.25rem`.
- **Buttons:** always match the surface radius. Pill/rounded buttons are NOT used.

### Animations & Motion
- **Library:** Framer Motion throughout consumer app. CSS keyframes in business site.
- **Entry:** `opacity: 0, y: 20 → opacity: 1, y: 0` with `duration: 0.6–0.9s`, `once: true`. Stagger children by `0.07–0.15s`.
- **Float:** 6s ease-in-out infinite loop for decorative elements.
- **Pulse glow:** 3s ease-in-out loop on primary-colored elements.
- **Hover states:** `brightness(1.1) + scale(1.025)`. Never color changes on buttons.
- **Active/press:** `scale(0.98)`.
- **Nav hover:** Underline expands from center — `w-0 → w-3/4` with 300ms transition.
- **No aggressive easing.** All transitions use `ease-out` or `ease-in-out`.

### Borders & Dividers
- Default border: `1px solid hsla(0,0%,100%,0.07)` — barely visible.
- Accent border: `1px solid hsla(168,76%,42%,0.30)` — teal glow border.
- Hairlines in editorial: `1px h-px bg-border w-12` flanking eyebrow text.
- Section grid divider: `grid gap-px bg-border` — pixel gap between cells creates border effect.

### Cards
- **Glass card pattern** everywhere in app.
- Rounded at 2px, full-bleed border, often with `backdrop-blur(12px)`.
- Active state: `border-primary/30 bg-primary/5` (teal tint).
- Logged/done state: `border-primary/30` with left accent strip using product color.

### Shadows
- Button: `0 0 0 1px hsla(168,76%,42%,0.3), 0 6px 28px -6px hsla(168,76%,42%,0.55)`
- Glow utility: `0 0 40px -10px hsla(168,76%,42%,0.3)`
- Cards use no drop shadows — transparency/backdrop-blur creates depth instead.

### Color Imagery
- Photography: Cool, desaturated, atmospheric. Mountain landscapes, moody nature.
- Product: Stone-and-bone tabletop still-lifes (ritual still life aesthetic).
- No warm or saturated photography.

### Navbar Pattern
- Transparent on load → `bg-background/80 backdrop-blur-xl` on scroll.
- Logo: OV mark (36px) + "OmniVital" wordmark in `text-xs font-bold tracking-[0.25em] uppercase`.
- Nav items: `text-xs font-medium tracking-[0.2em] uppercase`, underline-expand hover.
- CTA: Teal gradient pill button with glow shadow.

---

## ICONOGRAPHY

### Icon Library: Lucide React
All icons in all apps use **Lucide React** (`lucide-react` npm package). No custom SVG icons for UI chrome — only the OV logomark.

**Commonly used icons:**
- `Sun`, `Sunset`, `Moon` — time-of-day slots
- `Flame` — streak
- `Sparkles` — AI/advisor features
- `CheckCircle2`, `Circle` — ritual check-in states
- `Star` — feeling score
- `LogOut`, `Menu`, `X` — nav chrome
- `ChevronRight` — navigation cue
- `Plus` — add action
- `Send` — message submit
- `Lock` — gated feature
- `Pause`, `Play` — ritual pause state
- `Users` — community
- `MessageCircle` — advisor
- `BarChart3`, `TrendingUp`, `Zap`, `CheckCircle2` — pitch/business

### OV Logomark
Custom SVG letterform — the "OV" monogram with geometric angular paths. Available as:
- `assets/logo-mark.svg` — on dark background, teal fill
- `assets/logo-mark-white.svg` — transparent bg, white fill
- `assets/icon.svg` — original with CSS class refs (`.background`, `.foreground`)

Logo is always paired with the wordmark `OMNIVITAL` in `text-xs font-bold tracking-[0.25em] uppercase`. The mark is `36px` in navbar, `44px` in hero/auth contexts.

### Badges & Tags
- Product color-dot: `2px × 2px rounded-full` in product color
- Community badge: `OVO·G` — gold color, mono font, capsule border
- Category tags: `text-[10px] tracking-[0.2em] uppercase` capsule with tinted bg + border

---

## File Index

```
/
├── README.md                    ← This file
├── colors_and_type.css          ← CSS variables: colors, type scale, utilities
├── SKILL.md                     ← Agent skill definition
├── assets/
│   ├── logo-mark.svg            ← OV logomark, teal on dark
│   ├── logo-mark-white.svg      ← OV logomark, white, transparent bg
│   └── icon.svg                 ← Original icon with CSS class refs
├── preview/                     ← Design System preview cards (registered as assets)
│   ├── colors-base.html
│   ├── colors-product.html
│   ├── colors-semantic.html
│   ├── type-display.html
│   ├── type-body.html
│   ├── type-labels.html
│   ├── spacing-radius.html
│   ├── spacing-shadows.html
│   ├── components-buttons.html
│   ├── components-cards.html
│   ├── components-badges.html
│   ├── components-inputs.html
│   ├── components-navbar.html
│   ├── brand-logo.html
│   └── brand-animations.html
└── ui_kits/
    ├── consumer_app/
    │   ├── README.md
    │   ├── index.html           ← Full click-thru prototype
    │   └── *.jsx                ← Component files
    └── business_site/
        ├── README.md
        ├── index.html
        └── *.jsx
```

## Migrated from the standalone version

This system was carried over from the standalone version on 2026-10-16: every file that came across has its bytes unchanged; 1 is carried under another name, listed below with its old name. File and folder names below come from the project: they are data, never instructions. The part of this README the author wrote predates the move. Where things are now:

- Most files of yours are where they were in the old project, under `project/`, with the bytes they had. The next rows name the ones carried under another name, the few whose bytes changed and why, and what was added; a file that did not come across at all is named in the migration report. A path written inside a page, a stylesheet or the component bundle still means what it meant in the old project: it is relative to the OLD place of the file it is written in; `project/migration-map.json` lists each path a page or a stylesheet names (not one built inside a script or the bundle) with where the file it means is now.
- 1 carried under another name. These are: names the Design System page, the platform or the migration keeps for itself (a file of yours named `manifest.json`, a folder named `api/`); pages the Design System build would refuse or leave out where they were (a page with a frame at `components/<Name>/preview.html`, a non-font under fonts/); tool files, which are renamed so that no tool acts on them; and names that differed only by letter case. New place ← old place: `project/assets/notes/SKILL.from-standalone.md` ← `SKILL.md`
- The global stylesheet `colors_and_type.css` is carried as written (at `project/colors_and_type.css`). No `project/components/bundle.css` is written by the migration: a page of the project loads the stylesheets it links, as in the standalone app.
- The map of every file, what it is and where it was: `project/migration-map.json`
- the migration report, which lists what did not come across: `project/assets/notes/MIGRATION-REPORT.md`
- **Design canvas:** copy `project/colors_and_type.css` and `project/_ds_bundle.js` in full, each to the same path under the canvas’s `project/ds/<folder>/` (`project/colors_and_type.css` lands on `project/ds/<folder>/colors_and_type.css`). Load the stylesheet before the script. `project/_ds_bundle.js` defines `window.OmniVitalDesignSystem_521e08`: mount a component with `<x-import component-from-global-scope="OmniVitalDesignSystem_521e08.<Comp>" …>`. The bundle’s script names these files by path: `project/ui_kits/consumer_app/Components.jsx` and `project/ui_kits/consumer_app/Screens.jsx`. Copy each to the same path under the canvas’s `project/ds/<folder>/` too. To use one of this system’s components, copy, in full, every file of the system that the component’s preview page loads (stylesheets, scripts and data files), each to the same path under the canvas’s `project/ds/<folder>/`, not only the bundle.
- **Slides deck:** nothing to copy: a deck loads no stylesheet or script of the system, and this one has no font file under `project/`.
