// Drops of the progression ores (kubejs/startup_scripts/ores.js): the gem, with Fortune;
// the ore itself with Silk Touch. Replaces the "drops itself" table KubeJS generates for the blocks.
ServerEvents.blockLootTables(e => {
    global.hxOreBlocks.forEach(b => {
        const o = b.ore
        e.addBlock(`hxpack:${b.block}`, table => {
            table.addPool(pool => {
                pool.addEntry({
                    type: 'minecraft:alternatives',
                    children: [
                        {
                            type: 'minecraft:item',
                            name: `hxpack:${b.block}`,
                            conditions: [{
                                condition: 'minecraft:match_tool',
                                predicate: { enchantments: [{ enchantment: 'minecraft:silk_touch', levels: { min: 1 } }] },
                            }],
                        },
                        {
                            type: 'minecraft:item',
                            name: `hxpack:${o.id}`,
                            functions: [
                                { function: 'minecraft:apply_bonus', enchantment: 'minecraft:fortune', formula: 'minecraft:ore_drops' },
                                { function: 'minecraft:explosion_decay' },
                            ],
                        },
                    ],
                })
            })
        })
    })
})

ServerEvents.recipes(e => {
    global.hxOreBlocks.forEach(b => e.smelting(`hxpack:${b.ore.id}`, `hxpack:${b.block}`).id(`hxpack:ores/smelting/${b.block}`))
})
