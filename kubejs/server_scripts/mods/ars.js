ServerEvents.recipes(e => {

    //Imbuement Chamber (Aerolite à la place de l'or)
    e.shaped('ars_nouveau:imbuement_chamber', ["xyx", "x x", "xyx"], {
        x: 'ars_nouveau:archwood_planks',
        y: 'hxpack:aerolite'
    })

    //Enchanting Apparatus (Astralite à la place du diamant)
    e.shaped('ars_nouveau:enchanting_apparatus', ["nsn", "gdg", "nsn"], {
        n: "#forge:nuggets/gold",
        s: 'ars_nouveau:sourcestone',
        g: "#forge:ingots/gold",
        d: 'hxpack:astralite'
    })

    //Hexagem Core : les 6 gemmes des minerais de progression (ingrédient de l'Infinity Catalyst)
    e.custom({
        "type": "ars_nouveau:enchanting_apparatus",
        "keepNbtOfReagent": false,
        "output": {
            "item": "hxpack:hexagem_core"
        },
        "pedestalItems": [
            { "item": "hxpack:aerolite" },
            { "item": "hxpack:astralite" },
            { "item": "hxpack:cindrite" },
            { "item": "hxpack:solarite" },
            { "item": "hxpack:lumenite" },
            { "item": "hxpack:selenite" }
        ],
        "reagent": [
            {
                "item": "hxpack:blank_composite_matrix"
            }
        ],
        "sourceCost": 10000
    })

    //Andesite alloy (démarrage de Create, voir create.js pour le mixer)
    e.custom({
        "type": "ars_nouveau:enchanting_apparatus",
        "keepNbtOfReagent": false,
        "output": {
            "item": "create:andesite_alloy",
            "count": 4
        },
        "pedestalItems": [
            {
                "tag": "forge:andesite"
            },
            {
                "tag": "forge:andesite"
            },
            {
                "tag": "forge:andesite"
            },
            {
                "tag": "forge:andesite"
            },
            {
                "tag": "forge:ingots/iron"
            },
            {
                "tag": "forge:ingots/iron"
            }
        ],
        "reagent": [
            {
                "item": "ars_nouveau:earth_essence"
            }
        ],
        "sourceCost": 1000
    })

})
