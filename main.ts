// Beaconfall — Keeper vs the Gale: make.fun entry packager.
// Copies game/ and screenshots/ into the output directory (MAKEFUN_OUTPUT_DIR
// or /output) and writes dossier.json with the vendored buildDossier, using
// exactly the caps from the bounty gate so a local run fails where the
// scorer would. Running it twice produces byte-identical output.
//
// The game: an original roguelike card battler. A lighthouse keeper fights
// six storm-spirits (Pale Gull-Wraith, Brine Serpent, The Drowned Choir,
// Cinder Squall, Admiral of Wrecks, and the boss THE HOLLOW GALE) with a
// 32-card catalog across four suits (Ember / Tide / Gale / Brass),
// same-suit Resonance, an every-third-card Empowered combo chain, readable
// enemy intent, Burn/Soaked/Exposed/Weak/Block/Regen/Shards statuses,
// 1-of-3 card drafts, relic picks, deterministic seeds and synthesised
// Web Audio. Controls: click / 1-7 / arrows+Enter play a card, Space ends
// the turn, H help, P pause, N mute, R new run.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const BATTLES = [
  'Pale Gull-Wraith', 'Brine Serpent', 'The Drowned Choir',
  'Cinder Squall', 'Admiral of Wrecks', 'THE HOLLOW GALE (boss)',
] as const;

function stageEntry(): void {
  mkdirSync(outDir, { recursive: true });
  for (const part of ['game', 'screenshots']) {
    rmSync(join(outDir, part), { recursive: true, force: true });
    cpSync(join(here, part), join(outDir, part), { recursive: true });
  }
}

function writeDossier(): void {
  const dossier = buildDossier(outDir, CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`Beaconfall: ${BATTLES.length} battles, 32-card catalog, 4 suits, 8 relics`);
  BATTLES.forEach((name, i) => console.log(`  ${i + 1}. ${name}`));
  console.log(`dossier.json written to ${join(outDir, 'dossier.json')} (${Buffer.byteLength(dossier)} bytes)`);
}

stageEntry();
writeDossier();
