---
name: yourmcp-project
description: Brand, offer, audience, voice and page-section brief for the YourMCP landing page ("I build a custom MCP server for your product"). Use whenever writing copy, designing, building or reviewing any YourMCP page.
---

# YourMCP — project brief

## The offer (say it in one breath)
> **I build a custom MCP server for your product, so AI assistants like Claude, ChatGPT and Cursor can use it directly.**

A visitor must understand this within **5 seconds** of landing on the page: who it's for, what they get, what to do next.

### What is MCP (plain-English, for non-experts)
MCP (Model Context Protocol) is an open standard that lets AI assistants connect to outside tools and data. An MCP server for your product = a "plug" that lets any MCP-compatible AI read from and take actions in your software, safely.

Use this framing: *"Your users already work inside AI assistants. An MCP server puts your product there too."*

## Audience
- SaaS founders and product teams who want their product available inside AI assistants.
- Companies with internal tools / APIs / databases who want their teams to use them through AI.
- Developers-tools and API-first companies wanting AI distribution.

They are busy, somewhat technical, and skeptical of hype. They want: clarity, proof it works, low risk, and a clear next step.

## Value points (use these, don't invent bigger claims)
- **Done for you** — scoping, building, testing and documenting the MCP server.
- **Works with major AI clients** — Claude, ChatGPT, Cursor, VS Code and other MCP-compatible tools.
- **Built on your existing API / system** — no rebuild of your product required.
- **Secure by design** — auth, scoped permissions, only the actions you approve.
- **Handover included** — clean code, docs, and you own everything.

Never fabricate testimonials, client logos, stats or prices. Use clearly marked placeholders (e.g. `[Testimonial placeholder]`) if a layout needs them.

## Voice
Plain, confident, friendly, specific. Short sentences. Minimal jargon — when a technical term is necessary (MCP, API, OAuth), explain it in a few words. No hype words ("revolutionary", "game-changing", "unleash"). Write to "you"; the provider speaks as "I".

## Page sections (in order)
1. **Nav** — logo "YourMCP", anchor links (How it works, Use cases, FAQ), CTA button.
2. **Hero** — headline (the offer), subhead (who + benefit), primary CTA, secondary link ("How it works"). A visual hinting at "your product ↔ MCP ↔ AI assistants".
3. **What is MCP** — 2–3 sentence explainer + simple diagram idea.
4. **What you get** — 4–6 benefit cards from the value points above.
5. **How it works** — 3 steps: **Discover** (understand your product & pick the actions) → **Build** (develop & test the MCP server) → **Ship** (deploy, document, hand over).
6. **Use cases** — 3–4 short examples (e.g. "Let users manage their projects from Claude", "Query your internal database from Cursor", "Create support tickets from ChatGPT").
7. **FAQ** — 5–7 questions (What is MCP? Which AI tools? Do I need to change my product? How long does it take? Who owns the code? Is it secure?).
8. **Final CTA** — one strong line + CTA button.
9. **Footer** — logo, short tagline, copyright, contact placeholder.

## CTA
Not decided yet. Use the label **"Get your MCP server"** (primary) linking to `#contact`, and keep the target a single easy-to-change placeholder.

## Technical constraints
- Plain HTML/CSS/vanilla JS in `site/`. No frameworks, no build step, no heavy libraries.
- Semantic HTML (`header`, `main`, `section`, `footer`, one `h1`), mobile-first CSS, CSS custom properties for every design token.
- Accessibility: WCAG AA contrast, alt text, visible focus states, keyboard-navigable, `prefers-reduced-motion` respected.
- SEO: title, meta description, Open Graph tags, favicon.
- Performance: optimized images (SVG/WebP), system or at most 2 web font families.

## Source-of-truth files
- Copy: `content/copy.md`
- Design rules: `.claude/skills/yourmcp-design-system/SKILL.md`
- Status: `docs/STATUS.md`
