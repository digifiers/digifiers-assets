#!/usr/bin/env node
// Fails when a change modifies, deletes or renames a file that is already published.
// Usage: node scripts/check-immutable.mjs <base-ref>   (default: origin/main)
// Only additions under public/ are allowed; public/_headers is configuration and may change.
import { execFileSync } from 'node:child_process';

const base = process.argv[2] || 'origin/main';
const ALLOWED_TO_CHANGE = new Set(['public/_headers']);

const diff = execFileSync(
  'git',
  ['diff', '--name-status', '--no-renames', `${base}...HEAD`, '--', 'public/'],
  { encoding: 'utf8' },
);

const violations = diff
  .split('\n')
  .filter(Boolean)
  .map((line) => line.split('\t'))
  .filter(([status, path]) => status !== 'A' && !ALLOWED_TO_CHANGE.has(path));

if (violations.length > 0) {
  console.error('Published assets are immutable: add a new path instead of changing an existing one.');
  for (const [status, path] of violations) {
    console.error(`  ${status === 'D' ? 'deleted ' : 'modified'}  ${path}`);
  }
  process.exit(1);
}
console.log('OK: only new files under public/.');
