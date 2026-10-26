// Progression ores: 2 per dimension, in pack order Aether -> Nether -> Overworld.
// Textures (animated): tools/build_ore_textures.py. Worldgen: kubejs/data/hxpack/worldgen + forge/biome_modifier.
// Drops: kubejs/server_scripts/ores.js (silk touch gives the ore, fortune applies).
global.hxOres = [
    // Aether
    { id: 'aerolite', name: 'Aerolite', sound: 'stone', hardness: 3.0, tool: 'stone' },
    { id: 'astralite', name: 'Astralite', sound: 'stone', hardness: 3.0, tool: 'iron' },
    // Nether
    { id: 'cindrite', name: 'Cindrite', sound: 'basalt', hardness: 3.5, tool: 'iron' },
    { id: 'solarite', name: 'Solarite', sound: 'nether_ore', hardness: 3.5, tool: 'iron' },
    // Overworld
    { id: 'lumenite', name: 'Lumenite', sound: 'deepslate', hardness: 4.5, tool: 'diamond' },
    { id: 'selenite', name: 'Selenite', sound: 'calcite', hardness: 3.0, tool: 'diamond' },
]

StartupEvents.registry('block', e => {
    global.hxOres.forEach(o => {
        e.create(`hxpack:${o.id}_ore`)
            .displayName(`${o.name} Ore`)
            .textureAll(`hxpack:block/ore/${o.id}_ore`)
            .soundType(o.sound)
            .hardness(o.hardness)
            .resistance(3.0)
            .requiresTool(true)
            .tagBlock('minecraft:mineable/pickaxe')
            .tagBlock(`minecraft:needs_${o.tool}_tool`)
            .tagBoth('forge:ores')
            .tagBoth(`forge:ores/${o.id}`)
    })
})

StartupEvents.registry('item', e => {
    global.hxOres.forEach(o => {
        e.create(`hxpack:${o.id}`)
            .displayName(o.name)
            .texture(`hxpack:item/ore/${o.id}`)
            .tag('forge:gems')
            .tag(`forge:gems/${o.id}`)
    })
})
