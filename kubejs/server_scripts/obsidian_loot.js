// Progression loot: the player reaches the Nether before the Overworld and
// must be able to build a Nether portal without relying on a lucky structure.
ServerEvents.chestLootTables(event => {
    const commonFortressChests = [
        // chestLootTables automatically prefixes every path with "chests/".
        'minecraft:nether_bridge',
        'minecraft:bastion_bridge',
        'minecraft:bastion_hoglin_stable',
        'minecraft:bastion_other',

        // YUNG's Better Nether Fortresses
        'betterfortresses:beacon',
        'betterfortresses:extra',
        'betterfortresses:hall',
        'betterfortresses:keep',
        'betterfortresses:obsidian',
        'betterfortresses:puzzle',
        'betterfortresses:quarters',
        'betterfortresses:storage',
        'betterfortresses:worship',

        // Bygone Nether and Moog's structures
        'bygonenether:citadel',
        'mns:mega_fortress/brewing_scraps',
        'mns:mega_fortress/intact',
        'mns:mega_fortress/intact_base',
        'mns:mega_fortress/intact_library',
        'mns:mega_fortress/intact_uncommon',
        'mns:mega_fortress/ravaged',
        'mns:mega_fortress/ruined',
        'mns:mega_fortress/tnt_room',

        // Repurposed Structures underground bastions
        'repurposed_structures:bastions/underground/bridge',
        'repurposed_structures:bastions/underground/other',
        'repurposed_structures:bastions/underground/skeleton_horse_stable'
    ]

    const treasureChests = [
        'minecraft:bastion_treasure',
        'mns:mega_fortress/intact_gold_treasure',
        'mns:mega_fortress/intact_treasure',
        'mns:mega_fortress/ravaged_treasure',
        'repurposed_structures:bastions/underground/treasure'
    ]

    commonFortressChests.forEach(id => {
        event.modify(id, table => {
            table.addPool(pool => {
                pool.setUniformRolls(1, 1)
                pool.addItem('minecraft:obsidian', 1, [4, 7])
            })
        })
    })

    treasureChests.forEach(id => {
        event.modify(id, table => {
            table.addPool(pool => {
                pool.setUniformRolls(1, 1)
                pool.addItem('minecraft:obsidian', 1, [10, 16])
            })
        })
    })
})

// This Moog table is stored at loot_tables/ruined_nether_fortress.json rather
// than loot_tables/chests/..., so it must use the generic loot-table event.
ServerEvents.genericLootTables(event => {
    event.modify('mbs:ruined_nether_fortress', table => {
        table.addPool(pool => {
            pool.setUniformRolls(1, 1)
            pool.addItem('minecraft:obsidian', 1, [4, 7])
        })
    })
})
