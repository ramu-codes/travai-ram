/**
 * File: scripts/checkSource.js
 * Purpose: Syntax-checks every handwritten CommonJS JavaScript file.
 * Used by: npm run check and CI before deployment.
 */
const { spawnSync } = require('node:child_process');
const { readdirSync, statSync } = require('node:fs');
const { join, relative } = require('node:path');

const root = join(__dirname, '..');
const excluded = new Set(['node_modules', 'uploads']);

function collect(directory) {
  return readdirSync(directory).flatMap((name) => {
    if (excluded.has(name)) return [];
    const fullPath = join(directory, name);
    return statSync(fullPath).isDirectory() ? collect(fullPath) : fullPath.endsWith('.js') ? [fullPath] : [];
  });
}

for (const file of collect(root)) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (result.status !== 0) {
    process.stderr.write(`${relative(root, file)}\n${result.stderr}`);
    process.exit(result.status || 1);
  }
}
console.log('Backend source syntax is valid.');
