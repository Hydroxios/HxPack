ServerEvents.recipes(e => {
    // Imbuement Chamber (Aerolite instead of gold)
    e.shaped('ars_nouveau:imbuement_chamber', ['xyx', 'x x', 'xyx'], {
        x: 'ars_nouveau:archwood_planks',
        y: 'hxpack:aerolite'
    }).id('hxpack:ars_nouveau/imbuement_chamber')

    // Enchanting Apparatus (Astralite instead of diamond)
    e.shaped('ars_nouveau:enchanting_apparatus', ['nsn', 'gdg', 'nsn'], {
        n: '#forge:nuggets/gold',
        s: 'ars_nouveau:sourcestone',
        g: '#forge:ingots/gold',
        d: 'hxpack:astralite'
    }).id('hxpack:ars_nouveau/enchanting_apparatus')

    // Hexagem Core: the 6 progression ore gems (ingredient of the Infinity Catalyst)
    e.custom({
        "type": "ars_nouveau:enchanting_apparatus",
        "keepNbtOfReagent": false,
        "output": { "item": "hxpack:hexagem_core" },
        "pedestalItems": [
            { "item": "hxpack:aerolite" },
            { "item": "hxpack:astralite" },
            { "item": "hxpack:cindrite" },
            { "item": "hxpack:solarite" },
            { "item": "hxpack:lumenite" },
            { "item": "hxpack:selenite" }
        ],
        "reagent": [
            { "item": "hxpack:blank_composite_matrix" }
        ],
        "sourceCost": 10000
    }).id('hxpack:ars_nouveau/hexagem_core')

    // Andesite Alloy (Create bootstrap, see create.js for the mixer)
    e.custom({
        "type": "ars_nouveau:enchanting_apparatus",
        "keepNbtOfReagent": false,
        "output": { "item": "create:andesite_alloy", "count": 4 },
        "pedestalItems": [
            { "tag": "forge:andesite" },
            { "tag": "forge:andesite" },
            { "tag": "forge:andesite" },
            { "tag": "forge:andesite" },
            { "tag": "forge:ingots/iron" },
            { "tag": "forge:ingots/iron" }
        ],
        "reagent": [
            { "item": "ars_nouveau:earth_essence" }
        ],
        "sourceCost": 1000
    }).id('hxpack:ars_nouveau/andesite_alloy')
})
