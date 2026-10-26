# HxPack

Kitchen-sink modpack for **Minecraft 1.20.1 / Forge 47.4.23**, with around 400 mods.
Progression runs through magic, tech and exploration. It leads to a custom endgame
built with KubeJS and Custom Machinery: composites, Avaritia, Extended Crafting,
ProjectE and, at the very end, the **Creative** items.

Players start the game **in the Aether**.

## Requirements

- CurseForge launcher (the instance is managed through `minecraftinstance.json`)
- Java 17
- 10–12 GB of RAM recommended (the instance allocates 11.8 GB)

## Installation (development)

Mod JARs are not tracked in git.

1. Import or install the HxPack instance in CurseForge to get the mods.
2. Clone this repository into the instance root (next to `config/`, `kubejs/`, `mods/`).
3. Launch the game and create a new world.

Mods added by hand, outside CurseForge (for example `aether-spawn-fix-1.0.0.jar`),
must be copied into `mods/`.

## Content

| Theme | Main mods |
| --- | --- |
| Magic | Ars Nouveau, Botania, Blood Magic, Nature's Aura, Psi, Forbidden Arcanus, Occultism, Mystical Agriculture, Iron's Spellbooks |
| Tech | Create, Mekanism (+ addons), Thermal, Applied Energistics 2 (+ addons), Refined Storage, Industrial Foregoing, Ender IO, Immersive Engineering, Integrated Dynamics, RFTools, Powah |
| Exploration | The Aether (+ Redux, Deep Aether), Twilight Forest, L_Ender's Cataclysm, DivineRPG, Ice and Fire, The Bumblezone, Blue Skies, Deeper and Darker, YUNG's / Moog's structures |
| Endgame | Draconic Evolution, Extended Crafting, ProjectE, Avaritia, then the HxPack machines |

## Repository layout

```text
config/                  Mod configs
  ftbquests/quests/      FTB Quests: 29 chapters (chapters/*.snbt)
defaultconfigs/          Server configs applied to new worlds
kubejs/
  startup_scripts/       Custom items, blocks, fluids, ores and catalysts
  server_scripts/        Recipes, tags, loot, removals
    mods/                One file per mod (create.js, mekanism.js, ...)
  client_scripts/        JEI (hiding, info)
  data/                  Bundled datapack: hxpack namespace, Custom Machinery machines
  assets/                Textures and models (hxpack, kubejs)
QUESTS.md                Chapter writing progress
TODO.md                  Current tasks
```

The `docs/` (design notes, audits, previews) and `tools/` (Python generation and
validation scripts) folders exist locally, but `.gitignore` excludes them from the
repository.

## Custom Machinery machines

They are defined in `kubejs/data/custommachinery/machines/`, and their recipes live in
`kubejs/data/custommachinery/recipes/` and `server_scripts/mods/custom_machinery.js`.

- `hephaestus_simulator`
- `psionic_synthesizer`
- `hematic_synthesizer`
- `arcanic_confluence`
- `composite_replicator`
- `convergence_nexus`
- `multiversal_assembly_matrix`
- `ultimate_replicator`
- `universarium`

## Useful in-game commands

| Command | Effect |
| --- | --- |
| `/reload` | Reloads KubeJS server scripts and datapacks |
| `/kjs hand` | Shows the ID and tags of the held item |
| `/custommachinery reload` | Reloads machines and their recipes |
| `/custommachinery edit <machine>` | Opens a machine's structure editor |
| `/ftbquests reload` | Reloads quests |
| `/forge tps` | Shows server performance |

`startup_scripts` only reload when the game is restarted.

To check for script and recipe errors, read `logs/kubejs/server.log` and
`logs/kubejs/startup.log`.

## Progress

See [QUESTS.md](QUESTS.md) for chapters and [TODO.md](TODO.md) for current tasks.
