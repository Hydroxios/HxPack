// Renewable chaos chain (items: startup_scripts/items.js, slurries: startup_scripts/mekanism.js).
// 1. Chaos Incubator (eats a large fragment) -> 6 Chaotic Residue (data/custommachinery/recipes/chaos_incubator)
// 2. Mekanism dissolution/washing/crystal   -> Unstable Chaos Crystal (data/hxpack/recipes/chaos)
// 3. Blood Altar tier 5                     -> Bound Chaos Crystal
// 4. Chaos Condenser, End only              -> Chaos Dust        (data/custommachinery/recipes/chaos_condenser)
// 5. Antiprotonic Nucleosynthesizer          -> Large Chaos Fragment (data/hxpack/recipes/chaos)
// 1 fragment in -> 6 residue -> 6 dust -> 2 fragments out (3 dust each): +1 fragment per incubator cycle.
ServerEvents.recipes(e => {
    const id = name => `hxpack:chaos/${name}`

    // 2. Mekanism dissolution/washing/crystallizing: data/hxpack/recipes/chaos/*.json
    //    (as JSON because KubeJS cannot read the water tag fluid input of e.custom washing)

    // 3. Blood Altar tier 5 (upgradeLevel 4)
    e.custom({
        type: 'bloodmagic:altar',
        input: { item: 'hxpack:unstable_chaos_crystal' },
        output: { item: 'hxpack:bound_chaos_crystal' },
        upgradeLevel: 4,
        altarSyphon: 50000,
        consumptionRate: 50,
        drainRate: 50
    }).id(id('bound_chaos_crystal'))

    // Controllers
    const controller = name => Item.of('custommachinery:custom_machine_item', { machine: 'custommachinery:' + name })
    e.shaped(controller('chaos_incubator'), ['ABA', 'CDC', 'AEA'], {
        A: 'draconicevolution:awakened_draconium_block',
        B: 'draconicevolution:awakened_core',
        C: 'draconicevolution:draconic_energy_core',
        D: 'hxpack:multiversal_machine_frame',
        E: 'minecraft:dragon_head'
    }).id('hxpack:controllers/chaos_incubator')

    e.shaped(controller('chaos_condenser'), ['ABA', 'CDC', 'AEA'], {
        A: 'draconicevolution:awakened_draconium_block',
        B: 'minecraft:end_crystal',
        C: 'mekanism_extras:cosmic_control_circuit',
        D: 'hxpack:multiversal_machine_frame',
        E: 'mekanism:pellet_antimatter'
    }).id('hxpack:controllers/chaos_condenser')
})
