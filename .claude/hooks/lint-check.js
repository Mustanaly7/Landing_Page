#!/usr/bin/env node
// PostToolUse hook (Edit|Write|MultiEdit): lint edited .html / .css files.
// On lint errors: exit 2 + errors on stderr -> Claude sees them and fixes them.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

function readStdin() {
  try { return JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { return {}; }
}

const input = readStdin();
const projectDir = path.resolve(process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd());
const filePath = input.tool_input && input.tool_input.file_path;
if (!filePath) process.exit(0);

const abs = path.resolve(projectDir, filePath);
const rel = path.relative(projectDir, abs);
// Only lint files inside the project, never node_modules.
if (rel.startsWith('..') || path.isAbsolute(rel) || rel.split(path.sep).includes('node_modules')) process.exit(0);
if (!fs.existsSync(abs)) process.exit(0);

function binOf(pkg) {
  try {
    const pkgDir = path.join(projectDir, 'node_modules', pkg);
    const { bin } = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));
    return path.join(pkgDir, typeof bin === 'string' ? bin : bin[pkg]);
  } catch { return null; }
}

const ext = path.extname(abs).toLowerCase();
let tool, args;
if (ext === '.html' || ext === '.htm') {
  tool = 'htmlhint';
  args = [abs, '--config', path.join(projectDir, '.htmlhintrc'), '--format', 'compact', '--nocolor'];
} else if (ext === '.css') {
  tool = 'stylelint';
  args = [abs, '--formatter', 'compact'];
} else {
  process.exit(0);
}

const bin = binOf(tool);
if (!bin) {
  process.stderr.write(`[lint-check] ${tool} is not installed. Run "npm install" in ${projectDir}.\n`);
  process.exit(0); // don't block work because of missing tooling
}

const res = spawnSync(process.execPath, [bin, ...args], { cwd: projectDir, encoding: 'utf8' });
if (res.status === 0) process.exit(0);

const out = `${res.stdout || ''}${res.stderr || ''}`.trim();
process.stderr.write(`[lint-check] ${tool} found problems in ${rel}. Fix them:\n${out}\n`);
process.exit(2);
