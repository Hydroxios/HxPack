ServerEvents.recipes(e => {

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
