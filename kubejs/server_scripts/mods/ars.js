ServerEvents.recipes(e => {

    //Andesite alloy
    e.custom({
        "type": "ars_nouveau:enchanting_apparatus",
        "keepNbtOfReagent": false,
        "output": {
            "item": "create:andesite_alloy"
        },
        "pedestalItems": [
            {
                "tag": "forge:andesite"
            },
            {
                "tag": "forge:nuggets/iron"
            },
            {
                "tag": "forge:andesite"
            },
            {
                "tag": "forge:nuggets/iron"
            }
        ],
        "reagent": [
            {
                "item": 'ars_nouveau:manipulation_essence'
            }
        ],
        "sourceCost": 0
    })

})