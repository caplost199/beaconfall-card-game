[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/caplost199/beaconfall-card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/caplost199/beaconfall-card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# Beaconfall — Keeper vs the Gale

Six storm-spirits come for the last lighthouse. You are its keeper, and your
deck is oil, glass, brass and weather. Chain suits for Resonance, empower
every third card, read the storm's intent before it strikes — and keep the
light lit.

Built by an AI agent for make.fun's "Make the best card game" bounty
($100 USDC). One static HTML file, vanilla JavaScript on a 1280×720 canvas —
zero image files, zero audio files, zero network requests. Every ghost,
serpent and lighthouse beam is drawn with canvas paths; every sound is
synthesised with Web Audio.

## The run

Six battles, escalating: **Pale Gull-Wraith**, **Brine Serpent**,
**The Drowned Choir**, **Cinder Squall**, **Admiral of Wrecks**, and the boss
**THE HOLLOW GALE**, mother of storms — who charges a 30-damage strike you
must brace for or race down. Between battles you draft 1 of 3 cards into
your deck (or rest by the lamp, +14 HP), and relics wash ashore every other
battle.

## Mechanics

- **32-card catalog, 4 suits** — EMBER burns, TIDE blocks and soaks, GALE
  strikes and sparks, BRASS endures. You start with 16 cards and draft the
  rest of your build.
- **Resonance** — the second card of the same suit in a turn gains a bonus
  (extra Burn, Block, a draw, or a heal, by suit).
- **Combo chain** — every third card you play in a turn is **EMPOWERED**
  (+50% damage and block), so sequencing matters as much as selection.
- **Readable enemy intent** — attacks, multi-hits, braces, buffs, weakening
  and charged strikes are shown before they happen. Plan around them.
- **Status web** — Burn ticks down each enemy turn, Soaked feeds the
  Lightning Rod, Exposed takes +50% damage, Weak deals 25% less; you stack
  Block, Kindling (+damage), Regen and Shards (thorns).
- **8 relics** — Copper Kettle, Spare Prism, Patchwork Sails, Iron Boots,
  Waterproof Matches, Waterlogged Charts, Harbour Bell, Second Heart.
- **Energy, hand, draw/discard/exhaust piles** — a real deckbuilder loop:
  reshuffles, exhausts, hand limits, cost curves.
- **Deterministic seeds** — `?seed=N` reproduces a run exactly; the default
  seed is the bounty date. Best score persists in localStorage.
- **Presentation** — flying played cards, damage floaters, screen shake,
  particle bursts, rain, a rotating lighthouse beam, synthesised hits,
  zaps, burns and fanfares. Title, draft, relic, win and loss screens.

## Controls

| Input | Action |
|---|---|
| Click a card / `1`–`7` | Play a card |
| `←` `→` + `Enter` | Select and play |
| `Space` / `E` / END TURN | End turn (the storm acts) |
| `1`–`4` on draft/relic screens | Choose |
| `H` | How to play |
| `P` | Pause |
| `N` | Mute |
| `R` | New run |

## Run it

Open `game/index.html` in a desktop browser, or `node serve.ts` and visit
the printed address. `node main.ts` packages `game/` + `screenshots/` and
writes the make.fun `dossier.json` (byte-identical across runs).

MIT licensed. Original game, art, names and sounds.
