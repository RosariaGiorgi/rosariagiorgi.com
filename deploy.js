#!/usr/bin/env node
/**
 * Deploy: publish the Docusaurus build output to the repo root.
 *
 * GitHub Pages serves the `master` branch root (CNAME present). This script:
 *   1. runs the full build (npm run build, incl. redirect generation)
 *   2. wipes the repo root of any previous site output
 *   3. copies build/** to the repo root (never touching CNAME / sources)
 *   4. commits + pushes
 *
 * Source folders (blog/, books/, src/, scripts/, static/) and configs stay
 * tracked; they are excluded from the published root via .publishignore.
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

/** Resolve the repo root regardless of where the script is invoked from. */
function resolveRoot() {
  for (const dir of [process.cwd(), path.dirname(__dirname)]) {
    if (fs.existsSync(path.join(dir, 'docusaurus.config.js'))) return dir;
  }
  console.error('Cannot locate repo root (docusaurus.config.js not found)');
  process.exit(1);
}

const ROOT = resolveRoot();

function sh(cmd, opts = {}) {
  console.log(`$ ${cmd}`);
  execSync(cmd, { stdio: 'inherit', cwd: ROOT, ...opts });
}

function main() {
  // 1. Build (use local binaries directly to avoid npm env quirks)
  sh('node node_modules/.bin/docusaurus build');
  sh('node scripts/copy-static-and-redirects.js');

  // 2. Clean repo root of previously published site files, keep sources
  const keepTopLevel = new Set([
    '.git',
    '.gitignore',
    '.publishignore',
    'CNAME',
    'blog',
    'books',
    'scripts',
    'src',
    'static',
    '.docusaurus',
    'node_modules',
    'build',
    '.tmp',
    'docusaurus.config.js',
    'package.json',
    'package-lock.json',
    'tsconfig.json',
    'deploy.js',
  ]);
  for (const entry of fs.readdirSync(ROOT)) {
    if (keepTopLevel.has(entry)) continue;
    sh(`git rm -r --cached -q "${entry}" || true`);
    fs.rmSync(path.join(ROOT, entry), { recursive: true, force: true });
  }

  // 3. Copy build output to root
  const buildDir = path.join(ROOT, 'build');
  for (const entry of fs.readdirSync(buildDir)) {
    const src = path.join(buildDir, entry);
    const dest = path.join(ROOT, entry);
    if (entry === 'CNAME') continue; // CNAME managed separately
    if (fs.existsSync(dest)) {
      fs.rmSync(dest, { recursive: true, force: true });
    }
    fs.cpSync(src, dest, { recursive: true });
  }

  // 4. Track and push
  sh('git add -A');
  sh('git commit -m "Deploy: publish latest Docusaurus site" || true');
  sh('git push origin master');
}

main();
