# Project status

| Step | Owner | State |
|---|---|---|
| Reference image in `design-ref/` | You | ✅ `landing_page.png` added |
| Copy (`content/copy.md`) | copywriter | ✅ draft ready — headline 1 approved |
| Figma design + design-system skill | figma-designer | ✅ done 2026-12-10 — Desktop 1440 + Mobile 390, all sections; `.claude/skills/yourmcp-design-system/SKILL.md` written |
| Site build (`site/`) | frontend-builder | ✅ done 2026-12-10: `site/index.html`, `css/styles.css`, `js/main.js`, `assets/favicon.svg`, `assets/og-image.png`. All 9 sections, mobile menu, `<details>` FAQ, reduced motion. `npm run lint` passes. Deviations and missing tokens are listed below |
| Hero redesign + "human touch" pass | owner request, built in code | ✅ done 2026-12-15 — see "Redesign 2026-12-15" below. **Figma and the design-system skill are now out of date** |
| QA review | qa-reviewer | ⏳ not started |

## Figma
- File URL: https://www.figma.com/design/l9dQVgDdk61c7KL3N2h6uS
- Desktop frame: https://www.figma.com/design/l9dQVgDdk61c7KL3N2h6uS?node-id=4-38 (`Desktop — 1440`, page "Landing Page")
- Mobile frame: https://www.figma.com/design/l9dQVgDdk61c7KL3N2h6uS?node-id=5-238 (`Mobile — 390`, page "Landing Page")
- Components, icons, variables, styles: page "Design System" (node 1-2)

## Open issues
- Design owner questions (from figma-designer, 2026-12-10):
  - Geist + Instrument Serif are used (Inter Tight isn't available in Figma). OK to keep?
  - Mobile menu open state is specified in the design-system skill but not drawn as a separate frame.
  - The copy.md open questions (CTA target, contact email, footer legal name, ChatGPT prominence) still apply. The design uses placeholders.

- Site build notes (frontend-builder, 2026-12-10):
  - The Figma MCP rate limit (Starter plan) was hit after reading Hero, What is MCP, What you get and How it works. Use cases, FAQ, Final CTA, Footer and the whole Mobile 390 frame were built from the design-system skill specs, not from Figma node data. They need a visual check against Figma in QA.
  - Use-case tag labels ("In Claude", "In Cursor", "In ChatGPT", "In AI coding tools") are not in `content/copy.md`. Only "In Claude" is named in the skill. The copywriter should confirm them or add them to copy.md.
  - Mobile hero visual: the "[Your product]" chip is hidden below 1024px because a 142px chip can't sit beside the 112px hub in 350px. The product is still named in both floating cards.
  - The hero visual is zoomed to 0.65 at 1024–1279px and 0.85 at 1280–1439px so it fits beside the copy. It is 1:1 at 1440px. The 1440px media query is not a design-system breakpoint.
  - What is MCP goes two-column at ≥1280px (not md) and FAQ at ≥1024px, so the 3-node diagram has room.
  - Missing tokens for the figma-designer are kept in the second half of `:root` in `styles.css`: `--ls-accent`, `--ls-title-s`, icon sizes 14/16/18/20/24, chip dot 8, logo mark 28, FAQ toggle 32, touch target 44, hub 112, hub mark 52, hero copy 620, centre header max 720, column widths 480/380, CTA copy 760, focus outline 2/offset 3, motion rise 12px / stagger 80ms / float 6px / 6s. Hero-visual coordinates and the glow ellipse sizes are hard-coded composition geometry.
  - Owner TODO: the CTA target (`#contact`), the contact email, the copyright year, and an absolute `og:image` URL once the site has a domain.

## Redesign 2026-12-15 (built directly in code, at the owner's request; no Figma step)
- **Hero:** removed the orbit circles, glow, MCP hub, chips and the two floating cards. Replaced them with one flat panel, "One request, start to finish": a timeline from "You, in Claude" → "Your MCP server" (`update_task`, Allowed) → "[Your product]" (Done), with `delete_account` blocked in the footer. No float or pulse animation; the panel fades in once. Copy is in `content/copy.md`. The hero is side-by-side from 1280px (was 1024px) and stacked below that; the old `zoom` hacks are gone.
- **Whole page, less templated:** no ambient background glows (page, hero, CTA panel). H1 is off-white with only *inside* in lime. Eyebrow is a plain text line, not a badge. Nav links have no pill. Section labels are sentence case with a short lime rule, not uppercase lime tags. All section headers are left-aligned. "What you get" is a hairline list beside a sticky header, with no icon tiles or cards. "How it works" steps are open columns under a hairline, with no boxes or number pills. Use-case tags are plain lime text with no pill or icon. The MCP diagram's middle node keeps its lime border but loses the glow. The final CTA has a serif-italic sign-off: "— [Your name], who will build your server".
- **Tokens:** no new colours, sizes or spacing values were added. New layout value: `--hero-trace: 440px`, kept in the "missing tokens" block. Removed `--size-hub`, `--size-hub-mark`, `--float` and `--dur-float`. Unused icons were removed from the sprite.
- **Design-system drift:** the skill still describes the old hero visual, the lime H1, the eyebrow pill, the nav pill, the uppercase labels, the feature/step cards and the glows. The figma-designer should update `.claude/skills/yourmcp-design-system/SKILL.md` (and Figma, if it's still kept) to match the site.
- **Follow-up 2026-12-15:**
  - **Background:** now matches `design-ref/landing_page.png`, with a moss-green radial light in the upper middle (sampled `#314331` → `#161E17`) fading to the near-black page colour. New values are `--color-bg-light`, `--color-bg-mid`, `--color-surface-glass` and `--bg-light-height`, kept in the "missing tokens" block.
  - **Hero example:** simplified to one chat card: "In Claude", the message, the `update_task` line and the result. The timeline and the blocked-action footer were removed. The card is see-through with a backdrop blur, like the reference cards. Width is 400px.
  - **Hero right column (later the same day):** the chat card is gone. In its place is a 2×2 gallery labelled "Add your server to": Claude Code, Codex and Gemini CLI, each with its `… mcp add yourapp` command, plus a dashed "And the rest" card. "Get your MCP server" and "How it works" moved under the gallery. On mobile the order is copy → gallery (still 2×2) → CTAs. `--hero-trace` was replaced by `--hero-side: 480px`. The cards reuse `--color-surface-glass`.
  - **Rotating card (replaces the gallery):** one card under "Add your server to" cycles Claude Code → Codex → Gemini CLI → "MCP is the *modern* way.", then loops. Each tool slide shows 2.6s and the final slide 4.2s. Each slide shows a logo, the tool name and its `mcp add` command. Small progress bars sit at the bottom, and the card pauses on hover. Without JS, or with reduced motion, it shows only the final slide (all three logos plus the line). A visually hidden sentence gives screen readers the full content. The code is in `js/main.js`.
  - **Logos:** at the owner's request this **overrides the design-system rule "never use AI-vendor logos"**. The Claude, OpenAI (for Codex) and Google Gemini marks come from Simple Icons 16.41.0 (CC0) and are inlined as sprite symbols. The brand colours `--color-brand-claude: #D97757` and `--color-brand-gemini: #8E75B2` are new values; OpenAI uses `--color-text`. These logos are the vendors' trademarks, so check each vendor's brand guidelines before launch.
  - **Card tweak:** slide content is now centred. The progress bars were removed, and the final slide is the text "MCP is the *modern* way." on its own, with no logos. Without JS, or with reduced motion, the card shows just that line.
  - **Smoother card motion:** the outgoing slide drifts up 14px and fades over 450ms. Then the new slide's pieces (logo, name, command) rise from 14px below and fade in over 900ms (no blur, at the owner's request), each one 80ms after the last. The logo also grows from 92% to full size. Slides now stay 3.2s each and the final line 4.8s. New motion values (`--dur-rotator-in`, `--dur-rotator-out`, `--rotator-shift`, `--rotator-scale`, `--ease-in`) are in the "missing tokens" block. With reduced motion, the card stays still on the final line.
  - **Command lines restored:** the owner rolled back the removal. Each tool slide again shows logo → name → `$ <tool> mcp add your-app` (was `yourapp`), centred in the card.
- **Owner TODO:** `[Your name]` in the CTA sign-off.

## QA log
_No reviews yet._
