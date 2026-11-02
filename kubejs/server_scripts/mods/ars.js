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
