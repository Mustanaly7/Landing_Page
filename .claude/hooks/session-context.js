#!/usr/bin/env node
// SessionStart hook: give Claude the current design rules + project status.
const fs = require('fs');
const path = require('path');

let input = {};
try { input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { /* ignore */ }
const root = path.resolve(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());

const read = (rel) => { try { return fs.readFileSync(path.join(root, rel), 'utf8'); } catch { return null; } };
const clip = (s, n) => (s.length > n ? `${s.slice(0, n)}\n…(truncated, read the file for more)` : s);

const parts = ['# YourMCP project context (auto-loaded)'];

// Design system summary
const ds = read('.claude/skills/yourmcp-design-system/SKILL.md');
if (!ds) {
  parts.push('## Design system\nNot created yet. The figma-designer agent writes `.claude/skills/yourmcp-design-system/SKILL.md` after it designs the page in Figma. Do not invent visual styles before then.');
} else {
  const body = ds.replace(/^---[\s\S]*?---\s*/, '');
  const headings = (body.match(/^##\s+.+$/gm) || []).map((h) => `- ${h.replace(/^##\s+/, '')}`).join('\n');
  const section = (name) => {
    const m = body.match(new RegExp(`^##\\s+${name}[^\\n]*\\n([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, 'mi'));
    return m ? m[1].trim() : '';
  };
  const source = section('Source');
  const principles = section('Design principles');
  const changelog = section('Changelog').split('\n').filter(Boolean).slice(0, 3).join('\n');
  parts.push(
    '## Design system (`.claude/skills/yourmcp-design-system/SKILL.md`)\n' +
    'Use the `yourmcp-design-system` skill for ALL visual decisions. Never invent tokens.\n' +
    (source ? `\n**Source:**\n${clip(source, 600)}\n` : '') +
    (principles ? `\n**Principles:**\n${clip(principles, 800)}\n` : '') +
    (headings ? `\n**Sections in the skill:**\n${headings}\n` : '') +
    (changelog ? `\n**Latest changes:**\n${changelog}` : ''),
  );
}

// Design reference images
try {
  const imgs = fs.readdirSync(path.join(root, 'design-ref')).filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
  parts.push(`## Design reference\n${imgs.length ? imgs.map((f) => `- design-ref/${f}`).join('\n') : 'No reference image in `design-ref/` yet.'}`);
} catch { /* folder missing */ }

// Status
const status = read('docs/STATUS.md');
parts.push(status ? `## Status (docs/STATUS.md)\n${clip(status.trim(), 4000)}` : '## Status\n`docs/STATUS.md` not found.');

process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: parts.join('\n\n') },
}));
