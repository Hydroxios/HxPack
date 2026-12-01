// Every hxpack item except the progression ore gems (ores.js).

// ---------- Composites ----------

const composites = [
    { name: 'ars_nouveau', animation: 'magic', color: '#d446d4' },
    { name: 'mystical', animation: 'magic', color: '#1aee1a' },
    { name: 'forbidden', animation: 'magic', color: '#272727' },
    { name: 'botania', animation: 'magic', color: '#00ffff' },
    { name: 'natures_aura', animation: 'magic', color: '#eec923' },
    { name: 'blood_magic', animation: 'magic', color: '#ff1a1a' },
    { name: 'psi', animation: 'magic', color: '#8673a1' },

    { name: 'create', animation: 'tech', color: '#aaaaaa' },
    { name: 'thermal', animation: 'tech', color: '#0c5d7b' },
    { name: 'industrial_foregoing', animation: 'tech', color: '#d16ff9' },
    { name: 'mekanism', animation: 'tech', color: '#a6ff00' },
    { name: 'applied', animation: 'tech', color: '#95ddfa' },
    { name: 'refined_storage', animation: 'tech', color: '#dad8d8' },
    { name: 'ender_io', animation: 'tech', color: '#10941b' },

    { name: 'aether', animation: 'exploration', color: '#ffff00' },
    { name: 'twilight_forest', animation: 'exploration', color: '#73e217' },
    { name: 'cataclysm', animation: 'exploration', color: '#e97a1b' },
    { name: 'divine_rpg', animation: 'exploration', color: '#0099ff' },
    { name: 'deep_and_darker', animation: 'exploration', color: '#003322' },
    { name: 'ice_and_fire', animation: 'exploration', color: '#bbbbbb' },
    { name: 'bumblezone', animation: 'exploration', color: '#d79a29' },

    { name: 'draconic', animation: 'draconic', color: '#6f00ff' },
    { name: 'creative', animation: 'creative', color: '#b700ff', glow: true },
]

const upperCaseWords = ['io', 'rpg', 'psi']
const lowerCaseWords = ['and']
const formatCompositeName = name => name.split('_').map(word => {
    if (upperCaseWords.includes(word)) return word.toUpperCase()
    if (lowerCaseWords.includes(word)) return word
    return word.charAt(0).toUpperCase() + word.slice(1)
}).join(' ')

// ---------- Cross-branch catalysts ----------
// One per pair of mods from two different branches.
// The 7 catalysts of a branch pair + the 14 composites of both branches (kept) make a
// Convergence Core; the 3 cores run the Convergence Nexus (tools/build_convergence_nexus.py).
// Recipes: server_scripts/catalysts.js. Textures (grayscale, animated, tinted here): tools/build_catalyst_textures.py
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

// Composite names per branch (same names as the composites above)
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
    // ---------- Composites ----------
    composites.forEach(composite => {
        e.create(`hxpack:${composite.name}_composite`)
            .displayName(`${formatCompositeName(composite.name)} Composite`)
            .texture(`hxpack:item/composite_${composite.animation}`)
            .rarity('epic')
            .color(0, composite.color)
            .glow(composite.glow ?? false)
    })

    e.create('hxpack:blank_composite_matrix')
        .displayName('Blank Composite Matrix')
        .texture('hxpack:item/composite')
        .color(0, 0xbac5d4)
        .rarity('rare')

    e.create('hxpack:unstable_creative_matrix')
        .displayName('Unstable Creative Matrix')
        .texture('hxpack:item/unstable_creative_matrix')
        .rarity('epic')

    // ---------- Cross-branch catalysts and Convergence Cores ----------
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

    // ---------- Renewable chaos chain ----------
    // Incubator (eats a large fragment) -> Mekanism slurry -> Blood Altar -> End condenser -> Nucleosynthesizer.
    // Recipes: server_scripts/chaos.js and data/custommachinery/recipes/chaos_*. Slurries: mekanism.js.
    // Textures: tools/build_chaos_textures.py
    e.create('hxpack:chaotic_residue')
        .displayName('Chaotic Residue')
        .texture('hxpack:item/chaos/chaotic_residue')
        .rarity('uncommon')

    e.create('hxpack:unstable_chaos_crystal')
        .displayName('Unstable Chaos Crystal')
        .texture('hxpack:item/chaos/unstable_chaos_crystal')
        .rarity('rare')

    e.create('hxpack:bound_chaos_crystal')
        .displayName('Bound Chaos Crystal')
        .texture('hxpack:item/chaos/bound_chaos_crystal')
        .rarity('rare')
        .glow(true)

    e.create('hxpack:chaos_dust')
        .displayName('Chaos Dust')
        .texture('hxpack:item/chaos/chaos_dust')
        .rarity('epic')

    // ---------- Misc ----------
    e.create('hxpack:time_dilating_fertilizer')
        .displayName('Time Dilating Fertilizer')
        .rarity('epic')
        .glow(true)

    e.create('hxpack:psigem_shard')
        .displayName('Psigem Shard')

    e.create('hxpack:arcane_heart')
        .displayName('Arcane Heart')

    e.create('hxpack:omniversal_compass')
        .displayName('Omniversal Compass')

    // Hexagem Core: the 6 progression ore gems fused in the Enchanting Apparatus (server_scripts/mods/ars.js)
    // Texture: tools/build_hexagem_core.py
    e.create('hxpack:hexagem_core')
        .displayName('Hexagem Core')
        .texture('hxpack:item/hexagem_core')
        .rarity('epic')
        .glow(true)

    // Enriched Mekanism infusions (server_scripts/mods/mekanism.js)
    e.create('hxpack:enriched_ironwood')
        .displayName('Enriched Ironwood')
        .texture('hxpack:item/enriched')
        .color(0, 0x9a8a58)

    e.create('hxpack:enriched_dragonsteel')
        .displayName('Enriched Dragonsteel')
        .texture('hxpack:item/enriched')
        .color(0, 0x5766be)
})
