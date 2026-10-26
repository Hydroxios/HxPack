// Cross-branch catalysts and Convergence Cores (items: startup_scripts/catalysts.js).
// Each recipe uses a machine from one mod and materials from the other.
// Two catalysts live as data files because their machine copies are generated from them
// (tools/build_catalyst_automation.py):
// - Echo-Resonant Plate: data/hxpack/recipes/catalysts/echo_resonant_plate.json (Psi trick)
//   -> also in the Psionic Synthesizer
// - Draconic Arcane Scale: data/forbidden_arcanus/forbidden_arcanus/hephaestus_forge/ritual/
//   draconic_arcane_scale.json -> also in the Hephaestus Simulator
ServerEvents.recipes(e => {
    const out = id => ({ item: `hxpack:${id}` })
    const id = name => `hxpack:catalysts/${name}`

    // ---------- Magic + Tech ----------

    // Botania + Create
    e.custom({
        type: 'create:mechanical_crafting',
        acceptMirrored: false,
        pattern: ['SMS', 'MCM', 'SPS'],
        key: {
            S: { item: 'create:brass_sheet' },
            M: { item: 'botania:manasteel_ingot' },
            C: { item: 'create:precision_mechanism' },
            P: { item: 'botania:mana_pearl' }
        },
        result: out('mana_geared_rotor')
    }).id(id('mana_geared_rotor'))

    // Ars Nouveau + AE2
    e.custom({
        type: 'ars_nouveau:imbuement',
        count: 1,
        input: { item: 'ae2:logic_processor' },
        output: 'hxpack:glyph_etched_processor',
        pedestalItems: [
            { item: { item: 'ars_nouveau:manipulation_essence' } },
            { item: { item: 'ae2:engineering_processor' } },
            { item: { item: 'ars_nouveau:source_gem' } },
            { item: { item: 'ars_nouveau:source_gem' } }
        ],
        source: 5000
    }).id(id('glyph_etched_processor'))

    // Blood Magic + Industrial Foregoing (altar tier 3)
    e.custom({
        type: 'bloodmagic:altar',
        input: { item: 'industrialforegoing:pink_slime_ingot' },
        output: out('sanguine_latex_core'),
        upgradeLevel: 2,
        altarSyphon: 10000,
        consumptionRate: 10,
        drainRate: 10
    }).id(id('sanguine_latex_core'))

    // Mystical Agriculture + Mekanism
    e.custom({
        type: 'mekanism:combining',
        mainInput: { ingredient: { item: 'mekanism:alloy_reinforced' } },
        extraInput: { amount: 4, ingredient: { item: 'mysticalagriculture:imperium_essence' } },
        output: out('essence_enriched_alloy')
    }).id(id('essence_enriched_alloy'))

    // Nature's Aura + Thermal
    e.custom({
        type: 'naturesaura:altar',
        input: { item: 'thermal:electrum_gear' },
        output: out('aura_tempered_gear'),
        aura: 30000,
        time: 200
    }).id(id('aura_tempered_gear'))

    // Psi + Refined Storage (RS has no machine)
    e.shaped('hxpack:psionic_storage_matrix', ['PGP', 'RAR', 'PGP'], {
        P: 'psi:psimetal',
        G: 'psi:psigem',
        R: 'refinedstorage:improved_processor',
        A: 'refinedstorage:advanced_processor'
    }).id(id('psionic_storage_matrix'))

    // Forbidden Arcanus + Ender IO
    e.custom({
        type: 'enderio:alloy_smelting',
        energy: 10000,
        experience: 0.5,
        inputs: [
            { count: 2, ingredient: { item: 'enderio:soularium_ingot' } },
            { count: 2, ingredient: { item: 'forbidden_arcanus:arcane_crystal_dust' } },
            { count: 1, ingredient: { item: 'forbidden_arcanus:soul' } }
        ],
        result: { count: 1, item: 'hxpack:arcane_soul_conduit' }
    }).id(id('arcane_soul_conduit'))

    // ---------- Magic + Exploration ----------

    // Botania + Aether
    e.custom({
        type: 'botania:runic_altar',
        ingredients: [
            { item: 'botania:rune_air' },
            { item: 'botania:rune_mana' },
            { item: 'aether:enchanted_gravitite' },
            { item: 'aether:zanite_gemstone' },
            { item: 'aether:golden_amber' },
            { item: 'aether:ambrosium_shard' }
        ],
        mana: 20000,
        output: out('skyborne_petal')
    }).id(id('skyborne_petal'))

    // Ars Nouveau + Twilight Forest
    e.custom({
        type: 'ars_nouveau:enchanting_apparatus',
        keepNbtOfReagent: false,
        reagent: [{ item: 'twilightforest:naga_scale' }],
        pedestalItems: [
            { item: 'ars_nouveau:source_gem' },
            { item: 'ars_nouveau:source_gem' },
            { item: 'twilightforest:liveroot' },
            { item: 'twilightforest:torchberries' },
            { item: 'ars_nouveau:conjuration_essence' },
            { item: 'ars_nouveau:abjuration_essence' }
        ],
        output: out('twilit_spellbound_shard'),
        sourceCost: 5000
    }).id(id('twilit_spellbound_shard'))

    // Blood Magic + Cataclysm (altar tier 4)
    e.custom({
        type: 'bloodmagic:altar',
        input: { item: 'cataclysm:ignitium_ingot' },
        output: out('ignis_blood_sigil'),
        upgradeLevel: 3,
        altarSyphon: 25000,
        consumptionRate: 20,
        drainRate: 20
    }).id(id('ignis_blood_sigil'))

    // Mystical Agriculture + Bumblezone
    e.custom({
        type: 'mysticalagriculture:infusion',
        input: { item: 'the_bumblezone:royal_jelly_bottle' },
        ingredients: [
            { item: 'mysticalagriculture:prudentium_essence' },
            { item: 'the_bumblezone:honey_crystal_shards' },
            { item: 'mysticalagriculture:prudentium_essence' },
            { item: 'the_bumblezone:pollen_puff' },
            { item: 'mysticalagriculture:prudentium_essence' },
            { item: 'the_bumblezone:honey_crystal_shards' },
            { item: 'mysticalagriculture:prudentium_essence' },
            { item: 'the_bumblezone:bee_bread' }
        ],
        result: out('royal_essence_comb')
    }).id(id('royal_essence_comb'))

    // Nature's Aura + DivineRPG (Natural Altar: hopper/pipe automatable, unlike the tree ritual)
    e.custom({
        type: 'naturesaura:altar',
        input: { item: 'divinerpg:arcanium' },
        output: out('arcanium_aura_vessel'),
        aura: 50000,
        time: 300
    }).id(id('arcanium_aura_vessel'))

    // ---------- Tech + Exploration ----------

    // Create + Aether
    const plate = { item: 'hxpack:incomplete_skyforged_plate' }
    e.custom({
        type: 'create:sequenced_assembly',
        ingredient: { item: 'create:brass_sheet' },
        transitionalItem: plate,
        loops: 3,
        sequence: [
            { type: 'create:deploying', ingredients: [plate, { item: 'aether:enchanted_gravitite' }], results: [plate] },
            { type: 'create:deploying', ingredients: [plate, { item: 'aether:zanite_gemstone' }], results: [plate] },
            { type: 'create:pressing', ingredients: [plate], results: [plate] }
        ],
        results: [{ item: 'hxpack:skyforged_plate' }]
    }).id(id('skyforged_plate'))

    // Mekanism + Ice and Fire
    e.custom({
        type: 'mekanism:combining',
        mainInput: { amount: 2, ingredient: { item: 'mekanism:alloy_infused' } },
        extraInput: { amount: 4, ingredient: { item: 'iceandfire:dragonbone' } },
        output: out('dragonbone_reactor_plating')
    }).id(id('dragonbone_reactor_plating'))

    // AE2 + Deeper and Darker
    e.custom({
        type: 'ae2:inscriber',
        mode: 'press',
        ingredients: {
            top: { item: 'deeperdarker:soul_crystal' },
            middle: { item: 'ae2:calculation_processor' },
            bottom: { item: 'deeperdarker:sculk_bone' }
        },
        result: out('sculk_entangled_processor')
    }).id(id('sculk_entangled_processor'))

    // Thermal + Cataclysm (Induction Smelter)
    e.custom({
        type: 'thermal:smelter',
        input: [
            { item: 'thermal:invar_gear' },
            { item: 'cataclysm:witherite_ingot' },
            { item: 'minecraft:blaze_powder', count: 4 }
        ],
        result: [out('cataclysmic_thermal_core')],
        energy: 20000
    }).id(id('cataclysmic_thermal_core'))

    // Industrial Foregoing + Bumblezone
    e.custom({
        type: 'industrialforegoing:dissolution_chamber',
        input: [
            { item: 'the_bumblezone:royal_jelly_bottle' },
            { item: 'the_bumblezone:honey_crystal_shards' },
            { item: 'the_bumblezone:honey_crystal_shards' },
            { item: 'the_bumblezone:pollen_puff' },
            { item: 'industrialforegoing:plastic' },
            { item: 'industrialforegoing:plastic' },
            { item: 'the_bumblezone:bee_bread' },
            { item: 'the_bumblezone:bee_bread' }
        ],
        inputFluid: '{Amount:1000,FluidName:"industrialforegoing:latex"}',
        output: { count: 1, item: 'hxpack:hive_bred_culture' },
        processingTime: 200
    }).id(id('hive_bred_culture'))

    // Refined Storage + Twilight Forest (RS has no machine)
    e.shaped('hxpack:carminite_storage_lattice', ['CKC', 'PAP', 'CKC'], {
        C: 'twilightforest:carminite',
        K: 'twilightforest:knightmetal_ingot',
        P: 'refinedstorage:improved_processor',
        A: 'refinedstorage:advanced_processor'
    }).id(id('carminite_storage_lattice'))

    // Ender IO + DivineRPG (Slice'N'Splice)
    e.custom({
        type: 'enderio:slicing',
        energy: 20000,
        inputs: [
            { item: 'divinerpg:arlemite_ingot' },
            { item: 'enderio:double_layer_capacitor' },
            { item: 'divinerpg:rupee_ingot' },
            { item: 'divinerpg:realmite_ingot' },
            { item: 'divinerpg:eden_gem' },
            { item: 'divinerpg:realmite_ingot' }
        ],
        output: out('divine_capacitor')
    }).id(id('divine_capacitor'))

    // ---------- Convergence Cores ----------
    // Advanced Table (5x5): the 7 catalysts of the pair are consumed, the 14 composites of
    // both branches are kept (transformer below), 4 Crystal Matrix Ingots fill the grid.
    global.hxConvergenceCores.forEach(core => {
        // Rhino has no flatMap / Array.fill
        const composites = []
        core.branches.forEach(b => global.hxBranches[b].forEach(m => composites.push(`hxpack:${m}_composite`)))
        const catalysts = global.hxCatalysts
            .filter(c => core.branches.every(b => c.mods.some(m => global.hxBranches[b].includes(m))))
            .map(c => `hxpack:${c.id}`)
        if (composites.length != 14 || catalysts.length != 7) {
            console.error(`catalysts.js: ${core.id} has ${composites.length} composites and ${catalysts.length} catalysts`)
            return
        }
        e.custom({
            type: 'extendedcrafting:shapeless_table',
            tier: 2,
            ingredients: composites.concat(catalysts).concat([1, 2, 3, 4].map(() => 'avaritia:crystal_matrix_ingot'))
                .map(item => ({ item: item })),
            result: { item: `hxpack:${core.id}` }
        }).id(`hxpack:convergence/${core.id}`)
    })
})

// Convergence Nexus (machine: tools/build_convergence_nexus.py). The three cores go in its
// slots and stay there; the first Infinity Catalyst and the three branch items build it.
ServerEvents.recipes(e => {
    e.shaped(Item.of('custommachinery:custom_machine_item', { machine: 'custommachinery:convergence_nexus' }),
        ['NAN', 'BXC', 'NMN'], {
            N: 'avaritia:neutron_ingot',
            M: 'avaritia:crystal_matrix_ingot',
            A: 'hxpack:arcane_heart',
            B: 'hxpack:multiversal_machine_frame',
            C: 'hxpack:omniversal_compass',
            X: 'avaritia:infinity_catalyst'
        }).id('hxpack:controllers/convergence_nexus')
})

// Extended Crafting tables ignore keepIngredient: give the composites back.
ServerEvents.afterRecipes(event => {
    event.forEachRecipe({ id: /^hxpack:convergence\// }, recipe => {
        recipe.setTransformer((column, row, stack) => {
            if (stack.id.endsWith('_composite')) return stack.copyWithCount(1)
            return stack.hasCraftingRemainingItem() ? stack.getCraftingRemainingItem() : Item.empty
        })
    })
})
