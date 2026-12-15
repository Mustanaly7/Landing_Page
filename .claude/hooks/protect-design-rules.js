#!/usr/bin/env node
// PreToolUse hook: only the figma-designer agent may change the design-system skill.
//  - figma-designer subagent -> allowed
//  - any other subagent      -> denied
//  - main session            -> "ask" (you approve/decline each change by hand)
const fs = require('fs');

const PROTECTED = /\.claude[\\/]+skills[\\/]+yourmcp-design-system(?=[\\/]|$|["'\s])/i;
const ALLOWED_AGENT = 'figma-designer';
// Shell patterns that modify files.
const SHELL_WRITE = /(>|\btee\b|\bsed\s+-i|\brm\b|\bmv\b|\bcp\b|\btruncate\b|Set-Content|Add-Content|Out-File|Remove-Item|Move-Item|Copy-Item|Clear-Content|New-Item|\bdel\b|\berase\b)/i;

let input = {};
try { input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { process.exit(0); }

const tool = input.tool_name || '';
const ti = input.tool_input || {};
let touches = false;

if (tool === 'Bash' || tool === 'PowerShell') {
  const cmd = String(ti.command || '');
  touches = PROTECTED.test(cmd) && SHELL_WRITE.test(cmd);
} else {
  const p = String(ti.file_path || ti.notebook_path || ti.path || '');
  touches = PROTECTED.test(p);
}
if (!touches) process.exit(0);

const agent = input.agent_type || '';
if (agent === ALLOWED_AGENT) process.exit(0);

const decision = agent ? 'deny' : 'ask';
const reason = agent
  ? `The design-system skill can only be changed by the "${ALLOWED_AGENT}" agent (this is "${agent}"). Report the needed change instead.`
  : `Protected file: the design-system skill should be changed by the "${ALLOWED_AGENT}" agent. Approve only if you really want to edit it directly.`;

process.stdout.write(JSON.stringify({
  hookSpecificOutput: {
    hookEventName: 'PreToolUse',
    permissionDecision: decision,
    permissionDecisionReason: reason,
  },
}));
process.exit(0);
