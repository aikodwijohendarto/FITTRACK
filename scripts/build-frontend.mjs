import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(scriptDir, '..');
const backendDir = resolve(repoRoot, 'backend');
const gymJsDir = resolve(repoRoot, 'gym-website', 'js');

if (!existsSync(resolve(repoRoot, 'gym-website'))) {
  console.log('Skipping frontend bundle: gym-website directory not present.');
  process.exit(0);
}

mkdirSync(gymJsDir, { recursive: true });

const requireFromBackend = createRequire(resolve(backendDir, 'package.json'));
const esbuild = requireFromBackend('esbuild');

await esbuild.build({
  entryPoints: [resolve(backendDir, 'frontend', 'manager.jsx')],
  bundle: true,
  minify: true,
  outfile: resolve(gymJsDir, 'manager.bundle.js'),
});

const rawApiBase = (process.env.API_BASE_URL ?? '').trim().replace(/\/+$/, '');
const runtimeConfig = `window.__FITTRACK_API_BASE__ = ${JSON.stringify(rawApiBase)};\n`;
writeFileSync(resolve(gymJsDir, 'runtime-config.js'), runtimeConfig, 'utf8');
console.log(
  `Built gym-website/js/manager.bundle.js and runtime-config.js (API_BASE_URL=${rawApiBase || '<same-origin>'})`,
);
