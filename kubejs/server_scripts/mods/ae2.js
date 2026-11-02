ServerEvents.recipes(e => {

    //Inscriber (Infused Alloy Mekanism à la place du cuivre)
    e.shaped('ae2:inscriber', ["aba", "c a", "aba"], {
        a: "#forge:ingots/iron",
        b: 'minecraft:sticky_piston',
        c: "#mekanism:alloys/infused"
    })

    //Controller (Steel Casing au centre)
    e.shaped('ae2:controller', ["aba", "bSb", "aca"], {
        a: 'ae2:smooth_sky_stone_block',
        b: 'ae2:fluix_crystal',
        c: 'ae2:engineering_processor',
        S: 'mekanism:steel_casing'
    })

    //ME Drive (acier à la place du fer)
    e.shaped('ae2:drive', ["aba", "c c", "aba"], {
        a: "#forge:ingots/steel",
        b: 'ae2:engineering_processor',
        c: 'ae2:fluix_glass_cable'
    })

    //Fluix Crystal (Selenite à la place du quartz, aussi au mixer Create et à la Reaction Chamber)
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
    })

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
    })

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
    })

})
