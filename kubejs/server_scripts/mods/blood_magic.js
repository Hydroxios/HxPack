ServerEvents.recipes(e => {
    //Altar
    e.custom({
        "type": "ars_nouveau:enchanting_apparatus",
        "keepNbtOfReagent": false,
        "output": {
            "item": 'bloodmagic:altar'
        },
        "pedestalItems": [
            {
                "item": 'naturesaura:tainted_gold'
            },
            {
                "item": 'naturesaura:tainted_gold'
            },
            {
                "item": 'naturesaura:tainted_gold'
            },
            {
                "item": 'forbidden_arcanus:darkstone'
            },
            {
                "item": 'forbidden_arcanus:darkstone'
            },
            {
                "item": 'forbidden_arcanus:darkstone'
            },
        ],
        "reagent": [
            {
                "item": 'naturesaura:nature_altar'
            }
        ],
        "sourceCost": 5000
    })


    const tiers = [
        {
            "input": 'botania:mana_diamond',
            "output": 'bloodmagic:weakbloodorb',
            "blood": 2000
        },
        {
            "input": 'botania:dragonstone',
            "output": 'bloodmagic:apprenticebloodorb',
            "blood": 5000
        },
        {
            "input": 'mysticalagriculture:imperium_gemstone',
            "output": 'bloodmagic:magicianbloodorb',
            "blood": 25000
        },
        {
            "input": 'mythicbotany:alfsteel_ingot',
            "output": 'bloodmagic:masterbloodorb',
            "blood": 40000
        },
    ]

    tiers.forEach((t, idx) => e.custom({
        "type": "bloodmagic:altar",
        "altarSyphon": t.blood,
        "consumptionRate": 5 * (idx+1),
        "drainRate": 5 * (idx+1),
        "input": {
            "item": t.input
        },
        "output": {
            "item": t.output
        },
        "upgradeLevel": idx
    }))

})