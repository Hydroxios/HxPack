ServerEvents.recipes(e => {
    // Machine Frame
    e.shaped('thermal:machine_frame', ['MGM', 'GFG', 'MGM'], {
        M: 'botania:manasteel_ingot',
        G: '#forge:glass',
        F: 'industrialforegoing:machine_frame_pity'
    }).id('hxpack:thermal/machine_frame')

    // Induction Smelter (Cindrite instead of the blast furnace)
    e.shaped('thermal:machine_smelter', [' X ', 'YCY', 'IPI'], {
        X: 'hxpack:cindrite',
        Y: '#forge:sand',
        C: 'thermal:machine_frame',
        I: '#forge:gears/invar',
        P: 'thermal:rf_coil'
    }).id('hxpack:thermal/machine_smelter')

    // Redstone Reception Coil (brass instead of gold)
    e.shaped('thermal:rf_coil', ['  R', ' I ', 'R  '], {
        I: '#forge:ingots/brass',
        R: '#forge:dusts/redstone'
    }).id('hxpack:thermal/rf_coil')

    // Steel Casing
    e.custom({
        "type": "thermal:press",
        "ingredients": [
            { "item": "thermal:machine_frame" },
            { "tag": "forge:storage_blocks/steel" }
        ],
        "result": [
            { "item": "mekanism:steel_casing" }
        ],
        "energy": 10000
    }).id('hxpack:thermal/press/steel_casing')

    // Liquified Source
    e.custom({
        "type": "thermal:centrifuge",
        "ingredient": { "item": "ars_nouveau:source_gem" },
        "result": [
            { "item": "minecraft:amethyst_shard" },
            { "fluid": "hxpack:source", "amount": 500 }
        ],
        "energy": 400
    }).id('hxpack:thermal/centrifuge/source_gem')

    e.custom({
        "type": "thermal:centrifuge",
        "ingredient": { "item": "ars_nouveau:source_gem_block" },
        "result": [
            { "item": "minecraft:amethyst_block" },
            { "fluid": "hxpack:source", "amount": 2000 }
        ],
        "energy": 800
    }).id('hxpack:thermal/centrifuge/source_gem_block')

    // Prosperity Shard
    e.custom({
        "type": "thermal:bottler",
        "ingredients": [
            { "item": "hxpack:psigem_shard" },
            { "fluid": "hxpack:liquid_aureal", "amount": 250 }
        ],
        "result": [
            { "item": "mysticalagriculture:prosperity_shard", "count": 4 }
        ]
    }).id('hxpack:thermal/bottler/prosperity_shard')
})
