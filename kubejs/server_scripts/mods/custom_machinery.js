// Controllers are crafted before the composites they process; no circular dependency.
ServerEvents.recipes(event => {
    const controller = id => Item.of('custommachinery:custom_machine_item', {
        machine: 'custommachinery:' + id
    })
    event.shaped(controller('hematic_synthesizer'), ['ABA', 'CDC', 'AEA'], {
        A: 'bloodmagic:reinforcedslate', B: 'minecraft:experience_bottle',
        C: 'minecraft:gold_ingot', D: 'thermal:machine_frame', E: 'minecraft:redstone_block'
    }).id('hxpack:controllers/hematic_synthesizer')

    event.shaped(controller('arcanic_confluence'), ['ABA', 'CDC', 'AEA'], {
        A: 'forbidden_arcanus:arcane_polished_darkstone', B: 'ars_nouveau:source_gem_block',
        C: 'botania:elementium_ingot', D: 'bloodmagic:infusedslate', E: 'psi:psimetal'
    }).id('hxpack:controllers/arcanic_confluence')

    event.shaped(controller('multiversal_assembly_matrix'), ['ABA', 'CDC', 'AEA'], {
        A: 'enderio:dark_steel_ingot', B: 'ae2:engineering_processor',
        C: 'create:precision_mechanism', D: 'thermal:machine_frame', E: 'refinedstorage:advanced_processor'
    }).id('hxpack:controllers/multiversal_assembly_matrix')

    event.shaped(controller('universarium'), ['ABA', 'CDC', 'AEA'], {
        A: 'minecraft:crying_obsidian', B: 'aether:enchanted_gravitite',
        C: 'minecraft:ender_eye', D: 'minecraft:compass', E: 'twilightforest:carminite'
    }).id('hxpack:controllers/universarium')

    event.shaped(controller('psionic_synthesizer'), ['ABA', 'CDC', 'AEA'], {
        A: 'minecraft:iron_ingot', B: 'minecraft:ender_pearl',
        C: 'minecraft:gold_ingot', D: 'minecraft:dispenser', E: 'minecraft:redstone_block'
    }).id('hxpack:controllers/psionic_synthesizer')

    // Version avec clé Nature's Aura : composite_keys.js
    if (!global.hxCompositeKeys) event.shaped(controller('hephaestus_simulator'), ['ABA', 'CDC', 'AEA'], {
        A: 'forbidden_arcanus:arcane_polished_darkstone', B: 'forbidden_arcanus:arcane_crystal_block',
        C: 'minecraft:gold_block', D: 'minecraft:smithing_table', E: 'forbidden_arcanus:enchanted_soul'
    }).id('hxpack:controllers/hephaestus_simulator')

    event.shaped(controller('composite_replicator'), ['ABA', 'CEC', 'DAD'], {
        A: 'mekanism_extras:cosmic_control_circuit', B: 'advanced_ae:quantum_processor',
        C: 'avaritia:neutron_ingot', D: 'hxpack:multiversal_machine_frame', E: 'avaritia:infinity_catalyst'
    }).id('hxpack:controllers/composite_replicator')

    // The first Ultimate Ingot unlocks replication; keep another one as the model.
    event.shaped(controller('ultimate_replicator'), ['ABA', 'CEC', 'DAD'], {
        A: 'mekanism_extras:cosmic_control_circuit', B: 'advanced_ae:quantum_processor',
        C: 'avaritia:neutron_ingot', D: 'hxpack:multiversal_machine_frame', E: 'extendedcrafting:the_ultimate_ingot'
    }).id('hxpack:controllers/ultimate_replicator')
})
