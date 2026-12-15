# YourMCP: landing page copy

> Single source of truth for all page copy. Status: **headline approved (option 1, 2026-12-10)**; other open questions in Notes still pending.
> Character limits used: headlines ≤ 70, card bodies ≤ 140, FAQ answers ≤ 300.
> Anything in `[square brackets]` is a placeholder the owner needs to fill or confirm.
> Primary CTA everywhere: **"Get your MCP server"** → `#contact` (one placeholder target, easy to change later).

---

## Meta

- **Page title** (45 chars): `YourMCP | Custom MCP Servers for Your Product`
- **Meta description** (152 chars): `I build a custom MCP server for your product, so AI assistants like Claude, ChatGPT and Cursor can use it directly. Done for you, secure, yours to keep.`
- **OG title** (50 chars): `Put your product inside Claude, ChatGPT and Cursor`
- **OG description** (121 chars): `A custom MCP server lets AI assistants read from and act in your product, safely. I scope it, build it, and hand it over.`
- **OG image alt text**: `YourMCP: your product connected through an MCP server to AI assistants like Claude, ChatGPT and Cursor.`

---

## Nav

- **Logo text:** YourMCP
- **Links:**
  - How it works → `#how-it-works`
  - Use cases → `#use-cases`
  - FAQ → `#faq`
- **CTA button:** Get your MCP server → `#contact`
- **Mobile menu toggle (screen-reader label):** Open menu / Close menu

---

## Hero

**Eyebrow pill (optional, matches the badge style in the design reference):**
- Tag: `MCP`
- Text: `The open standard that connects AI to your software`

**Headline options — ✅ APPROVED: option 1 (⭐). Use it everywhere.**

1. ⭐ **Put your product inside Claude, ChatGPT and Cursor.** (51 chars)
   - Accent word for the italic/highlight treatment in the reference: *inside*
   - Why: leads with the outcome, names tools the visitor already knows, and the subhead delivers the "custom MCP server" offer right after. Clear in 5 seconds without needing to know what MCP is.
2. **I build custom MCP servers that put your product inside AI assistants.** (70 chars)
   - Accent word: *inside*
   - Why: states the full offer in one line. Most literal, but leans on the term "MCP" before it is explained.
3. **Your users work in AI assistants. Your product should too.** (58 chars)
   - Accent word: *too*
   - Why: strongest hook, but the offer only becomes clear in the subhead.

**Subhead** (173 chars):
> I build a custom MCP server for your SaaS, API or internal tool, so AI assistants can read from it and take actions in it, safely. Built on your existing API. Yours to keep.

**Primary CTA button:** Get your MCP server → `#contact`

**Secondary link:** How it works → `#how-it-works`

**Trust strip (3 short items under the hero, mirrors the bottom bar in the design reference):**
- Works with Claude, ChatGPT, Cursor and VS Code
- Built on your existing API
- You own the code

**Hero right column: rotating card + CTAs** (updated 2026-12-15. The primary CTA and "How it works" sit under the card):
- Label above the card: `Add your server to`
- The card cycles through 4 slides, then loops:
  1. Claude logo · `Claude Code` · command `claude mcp add your-app`
  2. OpenAI logo · `Codex` · command `codex mcp add your-app`
  3. Gemini logo · `Gemini CLI` · command `gemini mcp add your-app`
  4. `MCP is the modern way.` (text only; accent word: *modern*)
- `your-app` is a stand-in for the client's server name. Each command is shortened to show the idea; the real one also passes the server URL or start command.
- Screen-reader text: `Claude Code, Codex, Gemini CLI and any other MCP client. MCP is the modern way.`

---

## What is MCP

**Section label (small, above heading):** The basics

**Heading:** MCP, in plain English

**Body:**
> MCP (Model Context Protocol) is an open standard that lets AI assistants connect to outside tools and data. An MCP server for your product works like a plug: any MCP-compatible AI can read from your software and take actions in it, within the limits you set.
>
> Your users already work inside AI assistants. An MCP server puts your product there too.

**Diagram idea (3 boxes, left to right, connected by arrows):**
1. **Your product**: `Your app, API or database`
2. **MCP server**: `The plug, with your rules`
3. **AI assistants**: `Claude, ChatGPT, Cursor, VS Code`

**Diagram caption:** `The AI talks to the MCP server. The MCP server talks to your product, and only does what you allow.`

**Diagram alt text:** `Diagram: your product connects to an MCP server, which connects to AI assistants such as Claude, ChatGPT, Cursor and VS Code.`

---

## What you get

**Section label:** What you get

**Heading:** Everything you need to show up in AI assistants

**Intro:**
> One project, one clear result: a working MCP server for your product, built and handed over.

**Cards (title + body, body ≤ 140 chars):**

1. **Done for you**
   I scope, build, test and document your MCP server. You review and approve. I handle the rest. (94)
2. **Works with major AI clients**
   Claude, ChatGPT, Cursor, VS Code and other MCP-compatible tools can connect to your product. (92)
3. **No rebuild needed**
   The server sits on top of your existing API (how other software talks to your product). Your product stays as it is. (116)
4. **Secure by design**
   Proper sign-in, scoped permissions, and only the actions you approve. The AI only gets the access you allow. (108)
5. **Handover included**
   Clean, readable code and clear docs. You own everything and can change it any time. (84)

---

## How it works

**Section anchor:** `#how-it-works`

**Section label:** How it works

**Heading:** Three steps from idea to working server

**Intro:**
> You stay in control at every step. Nothing goes live without your sign-off.

**Steps:**

1. **Discover**
   We look at your product together and pick the actions AI assistants should be able to take, and which stay off-limits. (120)
2. **Build**
   I develop the MCP server on your existing API and test it with real AI clients like Claude and Cursor. (102)
3. **Ship**
   I deploy it, document it, and hand everything over: code, docs and setup notes. It's yours. (91)

**Button under steps:** Get your MCP server → `#contact`

---

## Use cases

**Section anchor:** `#use-cases`

**Section label:** Use cases

**Heading:** What it looks like in practice

**Intro:**
> A few examples of what an MCP server can do. Yours will be built around your product.

**Cards (title + body, body ≤ 140 chars):**

1. **Let users manage their projects from Claude**
   Your customers create tasks, update statuses and check deadlines by asking Claude, without opening your app. (108)
2. **Query your internal database from Cursor**
   Your developers ask questions about your data in plain English and get answers in their editor. Read-only if you prefer. (120)
3. **Create support tickets from ChatGPT**
   Your team logs, tags and assigns tickets in your help desk straight from a ChatGPT conversation. (96)
4. **Make your API easy for AI coding tools**
   Developers using Cursor or VS Code can call your API through their AI assistant, which makes your product easier to adopt. (122)

---

## FAQ

**Section anchor:** `#faq`

**Section label:** FAQ

**Heading:** Questions, answered

**Q&As (answers ≤ 300 chars):**

1. **What is MCP, in simple terms?**
   MCP (Model Context Protocol) is an open standard that lets AI assistants connect to outside tools and data. An MCP server is the piece that connects your product, so an AI can read from it and take actions in it, within the limits you set. (239)

2. **Which AI tools will it work with?**
   Any tool that supports MCP. That includes Claude, ChatGPT, Cursor and VS Code. During Discover, we confirm which ones matter most to your users, and I test with those. (167)

3. **Do I need to change my product?**
   Usually not. The MCP server is built on top of your existing API or system. If something is missing, like an endpoint (a specific action your API offers) the AI needs, I flag it early so you can decide what to do. (215)

4. **How long does it take?**
   It depends on scope: how many actions the AI needs, how your API handles sign-in, and how much testing you want. After Discover, you get a clear plan and timeline before any build work starts. (195)

5. **Who owns the code?**
   You do. You get the full source code, documentation and everything needed to run and change it. No lock-in. (108)

6. **Is it secure?**
   Security is built in from the start. The server uses proper sign-in (for example OAuth, a standard way to grant access without sharing passwords), scoped permissions, and exposes only the actions you approve. The AI can't reach anything else. (241)

7. **What do you need from me to get started?**
   Access to your API docs, someone who knows the product well, and a rough list of what you'd like AI assistants to do. No list yet? That's what Discover is for. (162)

---

## Final CTA

**Section anchor:** `#contact` (placeholder target for every "Get your MCP server" button until the CTA is decided)

**Heading:** Put your product where your users already work. (47)

**Body:**
> Tell me about your product, and we'll work out what your MCP server should do.

**Button:** Get your MCP server → `[CTA target placeholder: form, email or booking link]`

**Sign-off under button** (added 2026-12-15 for a personal touch): `— [Your name], who will build your server`

**Microcopy under button (optional):** `[Response time placeholder, e.g. "I reply within [X] business days."]`

---

## Footer

- **Logo text:** YourMCP
- **Tagline:** Custom MCP servers for your product.
- **Links (optional):** How it works · Use cases · FAQ
- **Contact:** `[contact email placeholder]`
- **Copyright:** © `[year]` YourMCP. All rights reserved.

---

## Notes

**Assumptions**
- The provider is one person, so the page speaks as "I" (per the skill). Discover is framed as "we" because it is done together with the client.
- Hero headline ⭐ option 1 is recommended. The subhead carries the literal offer ("I build a custom MCP server..."), so headline + subhead together pass the 5-second test.
- The Final CTA section uses `id="contact"` so every "Get your MCP server" button has a working target until the real CTA (form, email, booking link) is chosen.
- Use cases are illustrative examples, not client work, and the intro line says so. No testimonials, logos, stats, prices or timelines are included anywhere.
- The eyebrow pill, trust strip and floating hero cards were added to match the layout in `design-ref/landing_page.png`. All of them are optional. The trust strip uses value points only, no numbers.
- "Ship" assumes the provider deploys the server. Where it is hosted (client's infrastructure or elsewhere) is not stated.

**Open questions for the owner**
1. ~~Which headline?~~ ✅ Owner chose option 1 (2026-12-10).
2. What is the CTA: contact form, email, or booking link? Any response time you're happy to promise?
3. Contact email and copyright year/legal name for the footer?
4. Do you want a pricing FAQ (e.g. "How much does it cost?") with a placeholder or a "depends on scope" answer? It is left out for now.
5. Is Discover a paid step, a free call, or part of the project? The copy doesn't say.
6. Do you offer support or maintenance after handover? If yes, we can add a card or FAQ. Right now the copy only promises handover and ownership.
7. Who hosts the server after Ship: the client, or you on their behalf?
8. ChatGPT's MCP support depends on the plan and mode. Are you comfortable naming ChatGPT this prominently (headline, meta, OG), or should it be softened to "Claude, Cursor and other AI assistants"?
9. If the design ends up with a testimonials or logo strip, it will need `[Testimonial placeholder]` / `[Client logo placeholder]` until you have real, approved ones.
