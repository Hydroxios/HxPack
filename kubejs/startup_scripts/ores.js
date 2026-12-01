// Progression ores: 2 per dimension, in pack order Aether -> Nether -> Overworld.
// Textures (animated): tools/build_ore_textures.py. Worldgen: kubejs/data/hxpack/worldgen + forge/biome_modifier.
// Drops: kubejs/server_scripts/ores.js (silk touch gives the ore, fortune applies).
// variants: extra ore blocks on another host stone (hxpack:<prefix>_<id>_ore), same gem and tags.
global.hxOres = [
    // Aether
    { id: 'aerolite', name: 'Aerolite', sound: 'stone', hardness: 3.0, tool: 'stone' },
    { id: 'astralite', name: 'Astralite', sound: 'stone', hardness: 3.0, tool: 'iron', variants: [{ prefix: 'aseterite', name: 'Aseterite', sound: 'stone' }] },
    // Nether
    { id: 'cindrite', name: 'Cindrite', sound: 'basalt', hardness: 3.5, tool: 'iron', variants: [{ prefix: 'nether', name: 'Nether', sound: 'nether_ore' }] },
    { id: 'solarite', name: 'Solarite', sound: 'nether_ore', hardness: 3.5, tool: 'iron', variants: [{ prefix: 'nether', name: 'Nether', sound: 'nether_ore' }] },
    // Overworld
    { id: 'lumenite', name: 'Lumenite', sound: 'deepslate', hardness: 4.5, tool: 'diamond' },
    { id: 'selenite', name: 'Selenite', sound: 'calcite', hardness: 3.0, tool: 'diamond' },
]

// Every ore block: { block, name, sound, ore } (base ore first, then its variants).
global.hxOreBlocks = []
global.hxOres.forEach(o => {
    global.hxOreBlocks.push({ block: `${o.id}_ore`, name: `${o.name} Ore`, sound: o.sound, ore: o })
    const variants = o.variants || []
    variants.forEach(v => global.hxOreBlocks.push({ block: `${v.prefix}_${o.id}_ore`, name: `${v.name} ${o.name} Ore`, sound: v.sound, ore: o }))
})

StartupEvents.registry('block', e => {
    global.hxOreBlocks.forEach(b => {
        const o = b.ore
        e.create(`hxpack:${b.block}`)
            .displayName(b.name)
            .textureAll(`hxpack:block/ore/${b.block}`)
            .soundType(b.sound)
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
