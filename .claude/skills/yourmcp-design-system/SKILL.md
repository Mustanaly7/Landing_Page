---
name: yourmcp-design-system
description: YourMCP visual design rules — tokens, typography, components, layout and do/don't rules. Use for every design or frontend task on the YourMCP website.
---
# YourMCP Design System

## Source
- **Figma file:** https://www.figma.com/design/l9dQVgDdk61c7KL3N2h6uS (file "YourMCP — Landing Page")
  - Page **Landing Page**: frame `Desktop — 1440` (node 4:38) and frame `Mobile — 390` (node 5:238)
  - Page **Design System** (node 1:2): icons, Logo, Eyebrow, Chip, Button, Nav, Card, Step, FAQ item, Section header, Footer, Diagram node
  - Variables: collection `YourMCP Tokens` (one mode, `Dark`). Text styles and effect styles are local to the file.
- **Date:** 2026-12-10
- **Reference used (inspiration only):** `design-ref/landing_page.png`. I took its dark green-black canvas, acid-lime accent, a headline with one italic serif word, the glass pill nav, pill buttons, floating UI cards around a glowing centre, and the 3-column trust strip with hairline dividers. I did not take its brand, product photo, copy or logo.
- **Copy source:** `content/copy.md` (headline option 1 approved).

## Design principles
1. **Offer first.** The headline, subhead and one lime CTA must read in 5 seconds. Nothing in the hero competes with them.
2. **Dark, calm, one accent.** A near-black green canvas with off-white text. Lime (`--color-primary`) is the only accent. Use it for the main CTA, the headline and small signals (labels, checks, numbers), never for big areas.
3. **Show the mechanism.** Visuals explain "your product ↔ MCP server ↔ AI assistant" with real-looking UI fragments (chat bubble, allowed/blocked actions), not abstract art or stock photos.
4. **Quiet surfaces.** Flat surface cards with 1px hairline borders and generous padding. Shadows and glows only on floating or highlighted elements.
5. **Honest placeholders.** Anything unknown stays in `[square brackets]`. No fake logos, stats or testimonials.

## Color tokens
| Token | Hex | Usage |
|---|---|---|
| `--color-bg` | `#0B110D` | Page background |
| `--color-surface` | `#131B15` | Cards, panels, nav link pill, floating cards |
| `--color-surface-raised` | `#1B251E` | Elements on a surface: icon tiles, chips, chat bubble, eyebrow, diagram nodes, secondary-button hover |
| `--color-border` | `#2A362C` | 1px hairlines: card borders, dividers, FAQ rows, trust strip, footer rule |
| `--color-border-strong` | `#3E4C40` | Secondary button outline, FAQ toggle, dashed connectors and orbits |
| `--color-text` | `#F1F4EC` | Headings, body emphasis, button labels on dark |
| `--color-text-muted` | `#A4AF9F` | Body copy, intros, card bodies, footer links |
| `--color-text-subtle` | `#8A9786` | Meta text: copyright, microcopy, card headers, diagram step numbers, arrows |
| `--color-primary` | `#D4F25A` | Primary button, H1, section labels, icons, step numbers, "Allowed", focus ring |
| `--color-primary-hover` | `#E3F98C` | Primary button hover |
| `--color-on-primary` | `#0B110D` | Text and icons on lime |
| `--color-glow` | `#2C4520` | Blurred background glow shapes only (never under text as a solid) |
| `--color-danger` | `#F4A68F` | "Blocked" state in the MCP permissions card |

**Contrast (WCAG 2.1, measured):**
- text on bg 17.2:1, on surface 15.8:1, on surface-raised 14.2:1
- text-muted on bg 8.4:1, on surface 7.7:1, on surface-raised 6.9:1
- text-subtle on bg 6.2:1, on surface 5.7:1, on surface-raised 5.2:1 (raised from `#7F8C7B` because that value gave only 4.47:1 on surface-raised)
- primary on bg 15.1:1, on surface 13.9:1; on-primary on primary 15.1:1, on primary-hover 16.5:1
- danger on surface 9.0:1
- `border-strong` on bg is 2.1:1. That's fine for a decorative outline because the label text identifies the secondary button. Never use a border as the only cue for state or for an input boundary. Inputs (if added later) need a 3:1 border, so use `--color-text-subtle`.

## Typography
- **Sans (UI, headings, body):** **Geist** (400 Regular, 500 Medium, 600 SemiBold). Load it from Google Fonts: `https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Instrument+Serif:ital@1&display=swap`. Fallback stack: `"Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
- **Serif accent:** **Instrument Serif Italic** (400 italic). Use it for **one accent word or phrase per heading** only: "*inside*" in the H1 and "*already work*" in the final CTA heading. Fallback: `"Instrument Serif", Georgia, "Times New Roman", serif`.
- Max 2 families. Use `font-display: swap`.

| Role | Desktop size / line-height | Mobile | Weight | Letter-spacing | Figma style |
|---|---|---|---|---|---|
| Display (H1) | 72 / 76 | 42 / 46 | 600 | -0.03em (mobile -0.025em) | `Display/Desktop`, `Display/Mobile` |
| Accent word in H1 | 84 / 76 serif italic | 50 / 46 | 400 italic | -0.01em | `Accent/Desktop`, `Accent/Mobile` |
| H2 (section heading) | 48 / 56 | 32 / 40 | 600 | -0.025em (mobile -0.02em) | `Heading/H2 Desktop`, `Heading/H2 Mobile` |
| Accent word in H2 | 56 serif italic | 38 | 400 italic | -0.01em | range override |
| H3 (card/step title) | 22 / 30 | 22 / 30 | 600 | -0.01em | `Heading/H3` |
| Title S (FAQ question, diagram title) | 18 / 26 | 18 / 26 | 500 | -0.005em | `Title/S` |
| Body L (hero subhead, intros) | 18 / 28 | 16 / 26 (uses Body M) | 400 | 0 | `Body/L` |
| Body M (card body, FAQ answer) | 16 / 26 | 16 / 26 | 400 | 0 | `Body/M` |
| Body S (meta, chips, trust strip) | 14 / 22 | 14 / 22 | 400 | 0 | `Body/S` |
| Label (section label, tags) | 12 / 16, UPPERCASE | 12 / 16 | 500 | 0.12em | `Label` |
| Button | 16 / 24 | 16 / 24 | 500 | 0 | `Button` |

H1 colour is `--color-primary`. H2 and H3 use `--color-text`. In the final CTA heading the accent phrase is lime. Body text is `--color-text-muted`; emphasised sentences are `--color-text`. Max reading width is about 65ch (hero copy column 620px).

## Spacing & layout
- **Spacing scale (px):** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 (`--space-4` … `--space-128`). Use only these.
- **Container:** max-width 1200px (`--container`), centred. Gutter 120px at desktop 1440 (`--gutter`), 20px on mobile. The site CSS uses `padding-inline: clamp(20px, 8.33vw, 120px)` around a 1200px max-width box.
- **Section padding (block):** desktop 128px top and bottom; mobile 80px. Final CTA: 64px top. Footer: 0 top, 48px bottom (mobile 40px).
- **Gap between section header and content:** 64px desktop, 32px mobile. Header internal gap 16px.
- **Grids:**
  - What you get: 2 cards on row 1, 3 cards on row 2, 24px gap; 1 column on mobile with a 16px gap.
  - How it works: 3 equal columns, 24px gap; stacked on mobile.
  - Use cases: 2×2, 24px gap; stacked on mobile.
  - What is MCP and FAQ: two columns (480px copy + fluid, or 380px header + fluid), 64px gap; stacked on mobile.
  - Hero: copy column 620px + visual 560×560, space-between; stacked on mobile (visual 350×450 below the CTAs).
- **Breakpoints (mobile-first):** base < 640; `sm` ≥ 640; `md` ≥ 768 (2-column grids start); `lg` ≥ 1024 (hero side-by-side, desktop nav, 3-column steps); `xl` ≥ 1280 (full desktop type scale). Below `lg`, use the mobile type sizes.
- Cards in a row stretch to equal height.

## Radii, borders, shadows
- **Radii:** `--radius-sm` 8, `--radius-md` 12 (icon tiles, bubbles, diagram nodes), `--radius-lg` 20 (cards, steps, floating cards), `--radius-xl` 28 (big panels: diagram panel, CTA panel), `--radius-pill` 999 (buttons, nav pill, chips, eyebrow, tags, toggles, number badges).
- **Borders:** always 1px, inside, `--color-border`. Highlight state (MCP server diagram node, open FAQ toggle, step number) uses a 1px `--color-primary` border.
- **Shadows and effects (Figma effect styles):**
  - `Shadow/Card`: `0 24px 64px rgba(0,0,0,.45)`. Floating hero cards only.
  - `Glow/Primary`: `0 0 40px rgba(212,242,90,.35)`. MCP hub, highlighted diagram node, primary button hover.
  - `Blur/Glow`: `filter: blur(120px)` on a `--color-glow` ellipse. Ambient background glows (hero right, CTA panel).
  - `Blur/Glass`: `backdrop-filter: blur(24px)`. Optional, for a sticky nav over content.
- Standard cards have no shadow.

## Components

### Button (`Button`, variants Type × State)
- **Anatomy:** pill container, label, optional trailing arrow (Ghost only). Height 48 (padding 12px block, 24px inline; Ghost 4px inline), gap 8.
- **Variants:**
  - **Primary:** bg `--color-primary`, label `--color-on-primary`. Hover: bg `--color-primary-hover` plus `Glow/Primary`.
  - **Secondary:** transparent, 1px `--color-border-strong`, label `--color-text`. Hover: bg `--color-surface-raised`, border `--color-text-muted`.
  - **Ghost:** text link plus 18px arrow-right icon, `--color-text`. Hover: label and arrow `--color-primary`; the arrow may nudge 2px right.
- **States:** focus-visible = 2px `--color-primary` outline with a 3px offset (all variants). Active: translateY(1px). Disabled is not used.
- **Usage:** one Primary per viewport region. Label is always "Get your MCP server" → `#contact`. The nav uses Secondary. "How it works" is Ghost. Full width on mobile in the hero and CTA panel.

### Nav (`Nav`, Device = Desktop | Mobile)
- **Desktop:** 1200 wide, padding 20px block. Logo left; centre pill (bg `--color-surface`, border `--color-border`, pill radius, padding 12/32, gap 32) holding the anchor links How it works / Use cases / FAQ (Body M, `--color-text`); right: Secondary button.
- **Mobile:** logo plus a 44×44 circular menu button (1px `--color-border-strong`, 20px menu icon). `aria-label` toggles "Open menu" / "Close menu". The open menu is a full-width `--color-surface` panel under the bar with stacked links (Body L, 16px padding) and a full-width Primary button.
- Link hover: `--color-primary`.

### Logo (`Logo`)
Ring mark (24-grid: 2.5px ring r=9 plus solid dot r=3.5, lime) at 28px, gap 8, wordmark "YourMCP" in H3 (22/600) `--color-text`. On lime (the MCP hub) the mark is `--color-on-primary`.

### Eyebrow (`Eyebrow`)
A pill (bg `--color-surface-raised`, border, padding 4/16/4/4, gap 12) holding a lime tag pill ("MCP", Label style, `--color-on-primary`) and text (Body S, `--color-text`). It can wrap to 2 lines on mobile.

### Chip (`Chip`)
A pill (bg `--color-surface-raised`, border, padding 8/16, gap 8) holding an 8px lime dot and a Body S label. Used in the hero diagram ("[Your product]", "ChatGPT", "Cursor").

### Card (`Card`, Type = Feature | Use case)
- **Anatomy:** bg `--color-surface`, 1px border, radius lg, padding 32 (24 on mobile), gap 16.
  - **Feature:** icon tile (48px, bg `--color-surface-raised`, border, radius md, 24px lime icon), title H3, body Body M muted.
  - **Use case:** tag pill (surface-raised, border, padding 4/12, 16px icon plus Label "In Claude" in lime), title H3, body Body M muted.
- **Hover (optional):** border becomes `--color-border-strong`. No lift.
- **Icon mapping:** Done for you = check-circle; Works with major AI clients = grid; No rebuild needed = layers; Secure by design = shield; Handover included = code. Use cases: Claude = message; Cursor database = database; ChatGPT tickets = ticket; AI coding tools = terminal.

### Step (`Step`)
Card container like Card. Top row: number badge (pill, 1px `--color-primary` border, Title S "01" in lime, padding 12/16) plus a 1px `--color-border` connector line filling the rest (hidden on the last step). Then title H3 and body Body M muted. Gap 20.

### FAQ item (`FAQ item`, State = Closed | Open)
- Row padding 24px block (20 on mobile), bottom border 1px `--color-border`, gap 12.
- Question Title S `--color-text`. Toggle is a 32px circle with a 1px `--color-border-strong` border and a 16px plus icon. Open: border `--color-primary`, minus icon in lime, answer visible (Body M muted).
- Build with `<details>/<summary>` or a `<button aria-expanded>` plus a region. The first item is open by default.

### Section header (`Section header`, Align = Center | Left × Device = Desktop | Mobile)
Label (Label style, lime), H2, optional intro (Body L desktop / Body M mobile, muted). Gap 16. Center: max-width 720, centred text. Left: used in the two-column sections (What is MCP, FAQ) and for **all sections on mobile**.

### Diagram node (`Diagram node`)
bg `--color-surface-raised`, border, radius md, padding 20, gap 8: step number (Label, text-subtle), title (Title S), description (Body S muted). The middle "MCP server" node gets a `--color-primary` border and `Glow/Primary`. Nodes sit in a `--color-surface` panel (radius xl, padding 40/24) joined by 20px arrow-right icons in `--color-text-subtle` (rotated to point down when stacked on mobile). Caption: Body S muted.

### Hero visual (composition, not a component)
560×560 desktop / 350×450 mobile:
- a `--color-glow` blurred ellipse behind
- two orbit circles (outer 1px `--color-border`; inner 1px dashed 4/6 `--color-border-strong`)
- a centre **MCP hub** (112px lime circle, dark logo mark, `Glow/Primary`)
- Chips on the horizontal axis joined by dashed connectors
- **Floating card: Claude chat:** header "CLAUDE", user bubble "Move the launch task to Friday.", reply with a lime check "Done. Updated in [Your product]."
- **Floating card: MCP server · [Your product]:** action rows list_projects / create_task / update_status = lime check plus "ALLOWED"; delete_account = muted name plus danger x "BLOCKED"

Floating cards: surface, border, radius lg, padding 20, `Shadow/Card`. In HTML, build it as inline SVG plus HTML cards with `role="img"` and the alt text from copy.md on the wrapper; mark the inner cards `aria-hidden="true"`.

### Trust strip
A full-width row under the hero with a 1px top border. 3 equal cells (padding 32/16), each holding an 18px lime check-circle icon and Body S muted text. Cells 2 and 3 have a 1px left border. On mobile: a stacked list, each row with a top border and 16px padding.

### Final CTA panel
Panel bg `--color-surface`, border, radius xl, padding 96/64 (mobile 48/24), centred, with a clipped `--color-glow` blurred ellipse at the bottom. H2 with the lime serif-italic phrase "already work", Body L muted, Primary button, microcopy placeholder Body S subtle. The section has `id="contact"`.

### Footer (`Footer`, Device = Desktop | Mobile)
1px top border, padding 48 block. Top row: Logo plus tagline (Body S muted) left, links (Body S muted, gap 32) right. Bottom row: copyright (Body S subtle) left, contact placeholder (Body S muted) right. Mobile: everything stacked, gap 24.

## Imagery & icons
- **No photos or stock illustrations.** Imagery = UI fragments, orbits, glows and the logo mark, built in SVG/CSS.
- **Icons:** Lucide-style line icons, 24px grid, 1.75 stroke, round caps and joins, `currentColor`. Sizes 14 / 16 / 18 / 20 / 24. Default colour `--color-primary` on dark; `--color-text` for UI controls (menu, plus); `--color-text-subtle` for decorative arrows. Set in Figma (page Design System): mark, check, check-circle, plug, layers, shield, code, grid, arrow-right, plus, minus, menu, message, database, ticket, terminal, kanban, lock, x. Inline them as SVG. Decorative icons get `aria-hidden="true"`.
- **AI client names** appear as text only (Claude, ChatGPT, Cursor, VS Code). Never use their logos.

## Motion
- **Durations:** 150ms (hover colour/border), 250ms (FAQ open/close, menu), 600ms (hero entrance).
- **Easing:** `cubic-bezier(0.2, 0.8, 0.2, 1)` (`--ease-out`) for everything.
- **What animates:**
  - button and link colour, background and glow
  - ghost arrow translateX(2px)
  - FAQ answer height/opacity and the toggle icon
  - hero copy and floating cards fade-up (12px, staggered 80ms)
  - floating cards may float ±6px over 6s (ease-in-out, infinite)
  - the hub glow may pulse slowly (opacity .25→.4, 4s)
- **Reduced motion:** under `@media (prefers-reduced-motion: reduce)`, remove all entrance, float and pulse animations and set transitions to 0ms. Content must be visible without JS.

## CSS custom properties
```css
:root {
  /* Color */
  --color-bg: #0B110D;
  --color-surface: #131B15;
  --color-surface-raised: #1B251E;
  --color-border: #2A362C;
  --color-border-strong: #3E4C40;
  --color-text: #F1F4EC;
  --color-text-muted: #A4AF9F;
  --color-text-subtle: #8A9786;
  --color-primary: #D4F25A;
  --color-primary-hover: #E3F98C;
  --color-on-primary: #0B110D;
  --color-glow: #2C4520;
  --color-danger: #F4A68F;

  /* Typography */
  --font-sans: "Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-serif: "Instrument Serif", Georgia, "Times New Roman", serif;
  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  /* mobile-first sizes; desktop overrides below */
  --fs-display: 42px;   --lh-display: 46px;   --ls-display: -0.025em;
  --fs-accent: 50px;
  --fs-h2: 32px;        --lh-h2: 40px;        --ls-h2: -0.02em;
  --fs-h2-accent: 38px;
  --fs-h3: 22px;        --lh-h3: 30px;        --ls-h3: -0.01em;
  --fs-title-s: 18px;   --lh-title-s: 26px;
  --fs-body-l: 16px;    --lh-body-l: 26px;
  --fs-body-m: 16px;    --lh-body-m: 26px;
  --fs-body-s: 14px;    --lh-body-s: 22px;
  --fs-label: 12px;     --lh-label: 16px;     --ls-label: 0.12em;
  --fs-button: 16px;    --lh-button: 24px;

  /* Spacing */
  --space-4: 4px;  --space-8: 8px;  --space-12: 12px; --space-16: 16px;
  --space-20: 20px; --space-24: 24px; --space-32: 32px; --space-40: 40px;
  --space-48: 48px; --space-64: 64px; --space-80: 80px; --space-96: 96px;
  --space-128: 128px;

  /* Layout */
  --container: 1200px;
  --gutter: 20px;
  --section-pad: 80px;
  --section-gap: 32px;

  /* Radii */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --radius-pill: 999px;

  /* Effects */
  --shadow-card: 0 24px 64px rgba(0, 0, 0, 0.45);
  --glow-primary: 0 0 40px rgba(212, 242, 90, 0.35);
  --blur-glow: 120px;
  --blur-glass: 24px;
  --border-w: 1px;
  --focus-ring: 0 0 0 3px var(--color-bg), 0 0 0 5px var(--color-primary);

  /* Motion */
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --dur-fast: 150ms;
  --dur-base: 250ms;
  --dur-slow: 600ms;
}

@media (min-width: 1024px) {
  :root {
    --fs-display: 72px;  --lh-display: 76px;  --ls-display: -0.03em;
    --fs-accent: 84px;
    --fs-h2: 48px;       --lh-h2: 56px;       --ls-h2: -0.025em;
    --fs-h2-accent: 56px;
    --fs-body-l: 18px;   --lh-body-l: 28px;
    --gutter: clamp(20px, 8.33vw, 120px);
    --section-pad: 128px;
    --section-gap: 64px;
  }
}

@media (prefers-reduced-motion: reduce) {
  :root { --dur-fast: 0ms; --dur-base: 0ms; --dur-slow: 0ms; }
}
```

## Do / Don't
**Do**
- Use only the tokens above. If you need a new value, ask the figma-designer to add it here first.
- Keep exactly one serif-italic accent word or phrase per heading (H1 "inside", CTA "already work"). All other text is Geist.
- Use lime for the primary CTA, H1, section labels, icons and status signals only.
- Keep every "Get your MCP server" button pointing to the single `#contact` placeholder.
- Use 1px `--color-border` hairlines to separate things instead of extra shadows or colours.
- Keep `[placeholders]` visible and bracketed.
- Give every interactive element a visible lime focus ring and a hit area of at least 44×44 on mobile.
- Write the hero visual's alt text from copy.md.

**Don't**
- Don't use lime as a large background (except the primary button and the 112px hub) or for long body text.
- Don't put text on the `--color-glow` colour as if it were a surface; glows are blurred decoration only.
- Don't add a third font, gradients on text, emoji, stock photos, client logos, AI-vendor logos, fake stats or testimonials.
- Don't use pure white `#FFF` or pure black `#000`. Use `--color-text` and `--color-bg`.
- Don't add shadows to regular cards; shadows are for floating hero cards only.
- Don't centre long paragraphs on mobile. Mobile section headers are left-aligned.
- Don't animate layout properties (width/height/top) except the FAQ answer reveal, and never without the reduced-motion fallback.

## Changelog
- **2026-12-10**: Initial design system created alongside the Figma file (Desktop 1440 + Mobile 390 landing page):
  - colour, spacing, radius and layout variables; 13 text styles; 4 effect styles; 19 icons
  - components: Button, Nav, Card, Step, FAQ item, Section header, Footer, Logo, Eyebrow, Chip, Diagram node
  - **Why:** first design pass, adapted from `design-ref/landing_page.png` (dark green canvas, lime accent, italic serif accent word, floating UI cards, trust strip) to the YourMCP offer.
  - **Fonts:** Geist was chosen as the sans because Inter Tight is not available in Figma.
  - **Contrast:** `--color-text-subtle` was raised from `#7F8C7B` to `#8A9786` to pass AA (4.5:1) on `--color-surface-raised`.
