// Cross-branch catalysts: one per pair of mods from two different branches.
// The 7 catalysts of a branch pair + the 14 composites of both branches (kept) make a
// Convergence Core; the 3 cores run the Convergence Nexus (tools/build_convergence_nexus.py).
// Recipes: kubejs/server_scripts/catalysts.js. Textures (grayscale, animated, tinted here): tools/build_catalyst_textures.py
global.hxCatalysts = [
    // Magic + Tech
    { id: 'mana_geared_rotor', name: 'Mana-Geared Rotor', mods: ['botania', 'create'], tint: 0x2ee6ff },
    { id: 'glyph_etched_processor', name: 'Glyph-Etched Processor', mods: ['ars_nouveau', 'applied'], tint: 0xd446d4 },
    { id: 'sanguine_latex_core', name: 'Sanguine Latex Core', mods: ['blood_magic', 'industrial_foregoing'], tint: 0xd0183a },
    { id: 'essence_enriched_alloy', name: 'Essence-Enriched Alloy', mods: ['mystical', 'mekanism'], tint: 0x2bee4a },
    { id: 'aura_tempered_gear', name: 'Aura-Tempered Gear', mods: ['natures_aura', 'thermal'], tint: 0xc8e25c },
    { id: 'psionic_storage_matrix', name: 'Psionic Storage Matrix', mods: ['psi', 'refined_storage'], tint: 0x9a82c8 },
    { id: 'arcane_soul_conduit', name: 'Arcane Soul Conduit', mods: ['forbidden', 'ender_io'], tint: 0x34c86a },
    // Magic + Exploration
    { id: 'skyborne_petal', name: 'Skyborne Petal', mods: ['botania', 'aether'], tint: 0x8fd3ff },
    { id: 'twilit_spellbound_shard', name: 'Twilit Spellbound Shard', mods: ['ars_nouveau', 'twilight_forest'], tint: 0xb04fd8 },
    { id: 'ignis_blood_sigil', name: 'Ignis Blood Sigil', mods: ['blood_magic', 'cataclysm'], tint: 0xff6a1a },
    { id: 'royal_essence_comb', name: 'Royal Essence Comb', mods: ['mystical', 'bumblezone'], tint: 0xf2b233 },
    { id: 'arcanium_aura_vessel', name: 'Arcanium Aura Vessel', mods: ['natures_aura', 'divine_rpg'], tint: 0x2f8cff },
    { id: 'echo_resonant_plate', name: 'Echo-Resonant Plate', mods: ['psi', 'deep_and_darker'], tint: 0x18b8a4 },
    { id: 'draconic_arcane_scale', name: 'Draconic Arcane Scale', mods: ['forbidden', 'ice_and_fire'], tint: 0x8a3ad2 },
    // Tech + Exploration
    { id: 'skyforged_plate', name: 'Skyforged Plate', mods: ['create', 'aether'], tint: 0x7fb2ff },
    { id: 'dragonbone_reactor_plating', name: 'Dragonbone Reactor Plating', mods: ['mekanism', 'ice_and_fire'], tint: 0xe0442e },
    { id: 'sculk_entangled_processor', name: 'Sculk-Entangled Processor', mods: ['applied', 'deep_and_darker'], tint: 0x1aa6a0 },
    { id: 'cataclysmic_thermal_core', name: 'Cataclysmic Thermal Core', mods: ['thermal', 'cataclysm'], tint: 0xff7a10 },
    { id: 'hive_bred_culture', name: 'Hive-Bred Culture', mods: ['industrial_foregoing', 'bumblezone'], tint: 0xe5a83a },
    { id: 'carminite_storage_lattice', name: 'Carminite Storage Lattice', mods: ['refined_storage', 'twilight_forest'], tint: 0xe0263b },
    { id: 'divine_capacitor', name: 'Divine Capacitor', mods: ['ender_io', 'divine_rpg'], tint: 0x2fa8ff },
]

// Composite names per branch (same names as items.js)
global.hxBranches = {
    magic: ['ars_nouveau', 'mystical', 'forbidden', 'botania', 'natures_aura', 'blood_magic', 'psi'],
    tech: ['create', 'thermal', 'industrial_foregoing', 'mekanism', 'applied', 'refined_storage', 'ender_io'],
    exploration: ['aether', 'twilight_forest', 'cataclysm', 'divine_rpg', 'deep_and_darker', 'ice_and_fire', 'bumblezone'],
}

global.hxConvergenceCores = [
    { id: 'convergence_core_magic_tech', name: 'Magic-Tech Convergence Core', branches: ['magic', 'tech'], tint: 0x9a6bff },
    { id: 'convergence_core_magic_exploration', name: 'Magic-Exploration Convergence Core', branches: ['magic', 'exploration'], tint: 0xff6fb5 },
    { id: 'convergence_core_tech_exploration', name: 'Tech-Exploration Convergence Core', branches: ['tech', 'exploration'], tint: 0x4fd6a0 },
]

StartupEvents.registry('item', e => {
    global.hxCatalysts.forEach(c => {
        e.create(`hxpack:${c.id}`)
            .displayName(c.name)
            .texture(`hxpack:item/catalyst/${c.id}`)
            .color(0, c.tint)
            .rarity('rare')
    })

    global.hxConvergenceCores.forEach(c => {
        e.create(`hxpack:${c.id}`)
            .displayName(c.name)
            .texture(`hxpack:item/catalyst/${c.id}`)
            .color(0, c.tint)
            .rarity('epic')
            .glow(true)
    })

    // Transitional item for the Skyforged Plate sequenced assembly
    e.create('hxpack:incomplete_skyforged_plate')
        .displayName('Incomplete Skyforged Plate')
        .texture('hxpack:item/catalyst/incomplete_skyforged_plate')
        .color(0, 0x7fb2ff)
})
