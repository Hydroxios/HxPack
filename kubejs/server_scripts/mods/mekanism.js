ServerEvents.recipes(e => {
    // Metallurgic Infuser (Thermal Redstone Furnace instead of furnaces)
    e.shaped('mekanism:metallurgic_infuser', ['I#I', 'ROR', 'I#I'], {
        I: '#forge:ingots/iron',
        '#': 'thermal:machine_furnace',
        R: '#forge:dusts/redstone',
        O: '#forge:ingots/osmium'
    }).id('hxpack:mekanism/metallurgic_infuser')

    // Infused Alloy (Manasteel instead of iron)
    e.custom({
        "type": "mekanism:metallurgic_infusing",
        "chemicalInput": { "amount": 10, "tag": "mekanism:redstone" },
        "itemInput": {
            "ingredient": { "item": "botania:manasteel_ingot" }
        },
        "output": { "item": "mekanism:alloy_infused" }
    }).id('hxpack:mekanism/metallurgic_infusing/alloy_infused')

    // Basic Control Circuit (Lumenite instead of osmium)
    e.custom({
        "type": "mekanism:metallurgic_infusing",
        "chemicalInput": { "amount": 20, "tag": "mekanism:redstone" },
        "itemInput": {
            "ingredient": { "item": "hxpack:lumenite" }
        },
        "output": { "item": "mekanism:basic_control_circuit" }
    }).id('hxpack:mekanism/metallurgic_infusing/basic_control_circuit')

    // Ironwood and Dragonsteel infusions (types registered in startup_scripts/mekanism.js)
    const conversions = [
        { item: 'twilightforest:ironwood_ingot', type: 'hxpack:ironwood', amount: 10 },
        { item: 'thermal_extra:dragonsteel_ingot', type: 'hxpack:dragonsteel', amount: 40 },
        { item: 'thermal_extra:dragonsteel_dust', type: 'hxpack:dragonsteel', amount: 40 },
        { item: 'hxpack:enriched_ironwood', type: 'hxpack:ironwood', amount: 80 },
        { item: 'hxpack:enriched_dragonsteel', type: 'hxpack:dragonsteel', amount: 320 }
    ]

    // Enriching (x8 infusion per enriched item)
    const enriching = [
        { input: 'twilightforest:ironwood_ingot', output: 'hxpack:enriched_ironwood' },
        { input: 'thermal_extra:dragonsteel_ingot', output: 'hxpack:enriched_dragonsteel' },
        { input: 'thermal_extra:dragonsteel_dust', output: 'hxpack:enriched_dragonsteel' }
    ]

    enriching.forEach(r => e.custom({
        "type": "mekanism:enriching",
        "input": {
            "ingredient": { "item": r.input }
        },
        "output": { "item": r.output }
    }).id(`hxpack:mekanism/enriching/${r.input.split(':')[1]}`))

    conversions.forEach(c => e.custom({
        "type": "mekanism:infusion_conversion",
        "input": {
            "ingredient": { "item": c.item }
        },
        "output": { "amount": c.amount, "infuse_type": c.type }
    }).id(`hxpack:mekanism/infusion_conversion/${c.item.split(':')[1]}`))

    // Reinforced Alloy (Ironwood instead of diamond)
    e.custom({
        "type": "mekanism:metallurgic_infusing",
        "chemicalInput": { "amount": 20, "infuse_type": "hxpack:ironwood" },
        "itemInput": {
            "ingredient": { "tag": "mekanism:alloys/infused" }
        },
        "output": { "item": "mekanism:alloy_reinforced" }
    }).id('hxpack:mekanism/metallurgic_infusing/alloy_reinforced')

    // Atomic Alloy (Thermal Extra Dragonsteel instead of refined obsidian)
    e.custom({
        "type": "mekanism:metallurgic_infusing",
        "chemicalInput": { "amount": 40, "infuse_type": "hxpack:dragonsteel" },
        "itemInput": {
            "ingredient": { "tag": "mekanism:alloys/reinforced" }
        },
        "output": { "item": "mekanism:alloy_atomic" }
    }).id('hxpack:mekanism/metallurgic_infusing/alloy_atomic')

    // Steel Casing
    e.custom({
        "type": "mekanism:combining",
        "extraInput": {
            "ingredient": { "tag": "forge:storage_blocks/steel" }
        },
        "mainInput": {
            "ingredient": { "item": "thermal:machine_frame" }
        },
        "output": { "item": "mekanism:steel_casing" }
    }).id('hxpack:mekanism/combining/steel_casing')

    // Digital Miner
    e.custom({
        "type": "mekanism:mek_data",
        "key": {
            "A": { "tag": "mekanism:alloys/atomic" },
            "C": { "tag": "forge:circuits/basic" },
            "R": { "item": "mekanism:atomic_disassembler" },
            "S": { "item": "mekanism:logistical_sorter" },
            "T": { "item": "mekanism:teleportation_core" },
            "X": { "item": "mekanism:steel_casing" }
        },
        "pattern": [
            "ACA",
            "SRS",
            "TXT"
        ],
        "result": { "item": "mekanism:digital_miner" }
    }).id('hxpack:mekanism/digital_miner')

    // Atomic Disassembler
    e.custom({
        "type": "mekanism:mek_data",
        "category": "equipment",
        "key": {
            "#": { "tag": "mekanism:alloys/atomic" },
            "A": { "tag": "mekanism:alloys/infused" },
            "E": { "item": "mekanism:energy_tablet" },
            "I": { "item": "minecraft:netherite_pickaxe" }
        },
        "pattern": [
            "AEA",
            "A#A",
            " I "
        ],
        "result": { "item": "mekanism:atomic_disassembler" }
    }).id('hxpack:mekanism/atomic_disassembler')

    // Black Iron Ingot
    e.custom({
        "type": "mekanism:painting",
        "chemicalInput": { "amount": 256, "pigment": "mekanism:black" },
        "itemInput": {
            "ingredient": { "item": "mystical_extended_tier:tornium_ingot" }
        },
        "output": { "item": "extendedcrafting:black_iron_ingot" }
    }).id('hxpack:mekanism/painting/black_iron_ingot')

    //Antimatter Block
    e.shaped("hxpack:antimatter_block", ["PPP", "PPP", "PPP"], {
        P: 'mekanism:pellet_antimatter'
    }).id('hxpack:mekanism/antimatter_block')

    e.shapeless(Item.of('mekanism:pellet_antimatter', 9), ["hxpack:antimatter_block"])
})
