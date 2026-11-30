// Renewable chaos chain (recipes: server_scripts/chaos.js and data/custommachinery/recipes/chaos_*).
// Incubator (eats a large fragment) -> Mekanism slurry -> Blood Altar -> End condenser -> Nucleosynthesizer.
// Textures: tools/build_chaos_textures.py
StartupEvents.registry('item', e => {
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
})

StartupEvents.registry('mekanism:slurry', e => {
    e.create('hxpack:dirty_chaos', 'dirty').color(0x5A1A3A).displayName('Dirty Chaos Slurry')
    e.create('hxpack:clean_chaos', 'clean').color(0xB0306A).displayName('Clean Chaos Slurry')
})
