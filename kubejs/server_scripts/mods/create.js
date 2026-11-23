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

    //Liquid Source (version Create, la centrifugeuse Thermal rend 500 mB)
    e.custom({
        "type": "create:mixing",
        "ingredients": [
            {
                "tag": "forge:gems/source"
            },
            {
                "amount": 250,
                "fluid": "minecraft:water"
            }
        ],
        "results": [
            {
                "amount": 250,
                "fluid": "hxpack:source"
            }
        ]
    })

    //Andesite Alloy (le démarrage passe par l'Enchanting Apparatus, voir ars.js)
    e.custom({
        "type": "create:mixing",
        "ingredients": [
            {
                "item": "minecraft:andesite"
            },
            {
                "tag": "forge:nuggets/iron"
            },
            {
                "amount": 25,
                "fluid": "hxpack:source"
            }
        ],
        "results": [
            {
                "item": "create:andesite_alloy"
            }
        ]
    })

    //Brass
    e.custom({
        "type": "create:mixing",
        "heatRequirement": "heated",
        "ingredients": [
            {
                "tag": "forge:ingots/copper"
            },
            {
                "tag": "forge:ingots/zinc"
            },
            {
                "amount": 50,
                "fluid": "hxpack:source"
            }
        ],
        "results": [
            {
                "count": 2,
                "item": "create:brass_ingot"
            }
        ]
    })

    //Blaze Burner
    e.shaped("create:empty_blaze_burner", ["IFI", "IAI", " I "], {
        I: "#forge:plates/iron",
        A: "#forge:netherrack",
        F: "ars_nouveau:fire_essence"
    })

    //Precision Mechanism (étape de remplissage en source à chaque boucle)
    const incomplete = { "item": "create:incomplete_precision_mechanism" }
    e.custom({
        "type": "create:sequenced_assembly",
        "ingredient": {
            "tag": "forge:plates/gold"
        },
        "loops": 5,
        "results": [
            { "chance": 120.0, "item": "create:precision_mechanism" },
            { "chance": 8.0, "item": "create:golden_sheet" },
            { "chance": 8.0, "item": "create:andesite_alloy" },
            { "chance": 5.0, "item": "create:cogwheel" },
            { "chance": 3.0, "item": "minecraft:gold_nugget" },
            { "chance": 2.0, "item": "create:shaft" },
            { "chance": 2.0, "item": "create:crushed_raw_gold" },
            { "item": "minecraft:iron_ingot" },
            { "item": "minecraft:clock" }
        ],
        "sequence": [
            {
                "type": "create:deploying",
                "ingredients": [incomplete, { "item": "create:cogwheel" }],
                "results": [incomplete]
            },
            {
                "type": "create:deploying",
                "ingredients": [incomplete, { "item": "create:large_cogwheel" }],
                "results": [incomplete]
            },
            {
                "type": "create:deploying",
                "ingredients": [incomplete, { "tag": "forge:nuggets/iron" }],
                "results": [incomplete]
            },
            {
                "type": "create:filling",
                "ingredients": [incomplete, { "amount": 25, "fluid": "hxpack:source" }],
                "results": [incomplete]
            }
        ],
        "transitionalItem": incomplete
    })

    //Mechanical Arm
    e.shaped("create:mechanical_arm", ["LLA", "LM ", "IC "], {
        L: "#forge:plates/brass",
        A: "create:andesite_alloy",
        M: "ars_nouveau:manipulation_essence",
        I: "create:precision_mechanism",
        C: "create:brass_casing"
    })

    //Rose Quartz : plus de craft quartz + redstone, il faut aller au Crystalline Chasm (Nether, Biomes O' Plenty)
    e.remove({ id: "create:crafting/materials/rose_quartz" })
    e.shapeless("create:rose_quartz", ["biomesoplenty:rose_quartz_chunk"]).id("hxpack:create/rose_quartz_from_chunk")
    e.shapeless("4x create:rose_quartz", ["biomesoplenty:rose_quartz_block"]).id("hxpack:create/rose_quartz_from_block")

})