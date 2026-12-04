ServerEvents.recipes(e => {
    // Inscriber (Mekanism Infused Alloy instead of copper)
    e.shaped('ae2:inscriber', ['aba', 'c a', 'aba'], {
        a: '#forge:ingots/iron',
        b: 'minecraft:sticky_piston',
        c: '#mekanism:alloys/infused'
    }).id('hxpack:ae2/inscriber')

    // Controller (Steel Casing in the center)
    e.shaped('ae2:controller', ['aba', 'bSb', 'aca'], {
        a: 'ae2:smooth_sky_stone_block',
        b: 'ae2:fluix_crystal',
        c: 'ae2:engineering_processor',
        S: 'mekanism:steel_casing'
    }).id('hxpack:ae2/controller')

    // ME Drive (steel instead of iron)
    e.shaped('ae2:drive', ['aba', 'c c', 'aba'], {
        a: '#forge:ingots/steel',
        b: 'ae2:engineering_processor',
        c: 'ae2:fluix_glass_cable'
    }).id('hxpack:ae2/drive')

    // Fluix Crystal (Selenite instead of quartz, also in the Create mixer and the Reaction Chamber)
    e.custom({
        "type": "ae2:transform",
        "circumstance": {
            "type": "fluid",
            "tag": "minecraft:water"
        },
        "ingredients": [
            { "item": "ae2:charged_certus_quartz_crystal" },
            { "item": "minecraft:redstone" },
            { "item": "hxpack:selenite" }
        ],
        "result": {
            "count": 2,
            "item": "ae2:fluix_crystal"
        }
    }).id('hxpack:ae2/fluix_crystal')

    e.custom({
        "type": "create:mixing",
        "ingredients": [
            { "tag": "forge:dusts/redstone" },
            { "item": "ae2:charged_certus_quartz_crystal" },
            { "item": "hxpack:selenite" },
            { "amount": 250, "fluid": "minecraft:water" }
        ],
        "results": [
            { "count": 2, "item": "ae2:fluix_crystal" }
        ]
    }).id('hxpack:create/mixing/fluix_crystal')

    e.custom({
        "type": "advanced_ae:reaction",
        "energy": 200000,
        "fluid": {
            "fluidStack": { "Amount": 500, "FluidName": "minecraft:water" }
        },
        "input_items": [
            { "amount": 16, "ingredient": { "item": "ae2:charged_certus_quartz_crystal" } },
            { "amount": 16, "ingredient": { "item": "minecraft:redstone" } },
            { "amount": 16, "ingredient": { "item": "hxpack:selenite" } }
        ],
        "output": { "#": 64, "#c": "ae2:i", "id": "ae2:fluix_crystal" }
    }).id('hxpack:advanced_ae/fluix_crystal')

    // The chamber uses AE (1 AE = 2 FE in HxPack) and requires a fluid input.
    const antimatterReaction = (id, item, pellets) => {
        e.custom({
            type: 'advanced_ae:reaction',
            energy: 125000000 * pellets,
            fluid: { fluidStack: { Amount: 100 * pellets, FluidName: 'minecraft:water' } },
            input_items: [
                { amount: 1, ingredient: { item: item } },
                { amount: 4 * pellets, ingredient: { item: 'advanced_ae:quantum_alloy' } }
            ],
            output: { '#': 2, '#c': 'ae2:i', id: item }
        }).id(id)
    }

    antimatterReaction('hxpack:advanced_ae/antimatter_pellet', 'mekanism:pellet_antimatter', 1)
    antimatterReaction('hxpack:advanced_ae/antimatter_block', 'hxpack:antimatter_block', 9)
})
