# YourMCP — Landing Page

**YourMCP** is a service: *"I build a custom MCP server for your system, product or software."*
This repo is its marketing landing page. The page's one job: make that offer instantly clear and get the visitor to reach out.

Full brand, messaging and section brief: `.claude/skills/yourmcp-project/SKILL.md` (skill `yourmcp-project`).

## Stack
Plain **HTML + CSS + vanilla JS**. No framework, no build step. The site lives in `site/` and opens directly in a browser.

## Layout
| Path | What |
|---|---|
| `design-ref/` | Reference design image(s) provided by the owner |
| `content/copy.md` | Single source of truth for page copy (copywriter) |
| `site/` | The website: `index.html`, `css/styles.css`, `js/main.js`, `assets/` |
| `docs/STATUS.md` | Project status, Figma URL, open issues, QA log |
| `.claude/skills/yourmcp-project/` | Brand + messaging skill |
| `.claude/skills/yourmcp-design-system/` | Design rules — **written only by the figma-designer agent** |
| `.claude/agents/` | copywriter, figma-designer, frontend-builder, qa-reviewer |
| `.claude/hooks/` | lint-check, protect-design-rules, session-context |

## Workflow (in order)
1. Owner drops reference image(s) into `design-ref/`.
2. **copywriter** → `content/copy.md`
3. **figma-designer** → Figma file + `.claude/skills/yourmcp-design-system/SKILL.md`
4. **frontend-builder** → `site/`
5. **qa-reviewer** → report in `docs/STATUS.md`; builder fixes issues.

Update `docs/STATUS.md` after finishing any step.

## Rules
- All visual values (colors, fonts, spacing, radii, shadows, breakpoints) come from the `yourmcp-design-system` skill. Never invent new ones in code; if something is missing, ask for the figma-designer to extend the design system.
- Only the figma-designer agent edits the design-system skill (enforced by a hook).
- Copy comes from `content/copy.md`; don't rewrite copy inside HTML.
- Semantic HTML, mobile-first CSS, WCAG AA, no heavy libraries.
- Lint: `npm run lint` (htmlhint + stylelint). A hook runs these automatically after edits.
