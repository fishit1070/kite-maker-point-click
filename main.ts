// main.ts — the entrypoint: hands the game in.
// It copies game/ and screenshots/ beside this file into the output directory
// and writes /output/dossier.json with buildDossier from vendor/makefun-game.ts.
// Node 22, standard library only; runs twice and writes the same bytes both times.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

// The scorer's own caps for this bounty (see the kit's RULES.txt, "The gate").
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error('main.ts: ' + message);
  process.exit(1);
}

function countFiles(dir: string): number {
  let n = 0;
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isSymbolicLink()) fail('symlink in game/: ' + p);
    if (st.isDirectory()) n += countFiles(p);
    else if (st.isFile()) n += 1;
  }
  return n;
}

function main(): void {
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  const gameDir = join(repoRoot, 'game');
  const shotsDir = join(repoRoot, 'screenshots');

  if (!existsSync(gameDir)) fail('game/ not found beside main.ts');
  if (!existsSync(join(gameDir, 'index.html'))) fail('game/index.html not found');
  if (!existsSync(shotsDir)) fail('screenshots/ not found beside main.ts');

  const gameFiles = countFiles(gameDir);
  if (gameFiles > 993) fail('game/ holds ' + gameFiles + ' files, over the 993 cap');

  // Never delete outDir itself: in the harness it is a mount point, and
  // removing it throws EBUSY (exit 1, run failed — Word Game v1, 6 Dec).
  // Clear only its contents, then recreate the two subfolders.
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  mkdirSync(join(outDir, 'game'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });

  cpSync(gameDir, join(outDir, 'game'), { recursive: true, dereference: false });
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true, dereference: false });

  const dossier = buildDossier(outDir, CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);

  const shotNames = readdirSync(join(outDir, 'screenshots')).sort();
  console.log('game files: ' + gameFiles);
  console.log('screenshots: ' + shotNames.join(', '));
  console.log('dossier bytes: ' + dossier.length);
  console.log('output: ' + outDir);
}

main();
