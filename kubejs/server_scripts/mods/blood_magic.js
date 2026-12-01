ServerEvents.recipes(e => {
    // Blood Altar
    e.custom({
        "type": "ars_nouveau:enchanting_apparatus",
        "keepNbtOfReagent": false,
        "output": { "item": "bloodmagic:altar" },
        "pedestalItems": [
            { "item": "naturesaura:tainted_gold" },
            { "item": "naturesaura:tainted_gold" },
            { "item": "naturesaura:tainted_gold" },
            { "item": "forbidden_arcanus:darkstone" },
            { "item": "forbidden_arcanus:darkstone" },
            { "item": "forbidden_arcanus:darkstone" }
        ],
        "reagent": [
            { "item": "naturesaura:nature_altar" }
        ],
        "sourceCost": 5000
    }).id('hxpack:bloodmagic/altar')

    // Blood Orbs (one per altar tier)
    const orbs = [
        { input: 'botania:mana_diamond', output: 'bloodmagic:weakbloodorb', blood: 2000 },
        { input: 'botania:dragonstone', output: 'bloodmagic:apprenticebloodorb', blood: 5000 },
        { input: 'mysticalagriculture:imperium_gemstone', output: 'bloodmagic:magicianbloodorb', blood: 25000 },
        { input: 'mythicbotany:alfsteel_ingot', output: 'bloodmagic:masterbloodorb', blood: 40000 }
    ]

    orbs.forEach((orb, tier) => e.custom({
        "type": "bloodmagic:altar",
        "altarSyphon": orb.blood,
        "consumptionRate": 5 * (tier + 1),
        "drainRate": 5 * (tier + 1),
        "input": { "item": orb.input },
        "output": { "item": orb.output },
        "upgradeLevel": tier
    }).id(`hxpack:bloodmagic/altar/${orb.output.split(':')[1]}`))
})
