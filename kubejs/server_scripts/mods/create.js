ServerEvents.recipes(e => {

    //Holy Water
    e.custom({
        "type": "create:mixing",
        "ingredients": [
            {
                "item": "thermal:gold_dust"
            },
            {
                "amount": 250,
                "fluid": "minecraft:water"
            }
        ],
        "results": [
            {
                "amount": 250,
                "fluid": "hxpack:holy_water"
            }
        ]
    })

    //Holystone
    e.custom({
        "type": "create:mixing",
        "ingredients": [
            {
                "item": "minecraft:stone"
            },
            {
                "amount": 10,
                "fluid": "hxpack:holy_water"
            }
        ],
        "results": [
            {
                "item": "aether:holystone"
            }
        ]
    })

    //Furnace
    e.shaped("minecraft:furnace", ["SSS", "S S", "SSS"], {S: "aether:holystone"})

})