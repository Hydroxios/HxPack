// Infuse types for the Mekanism alloys (recipes: server_scripts/mods/mekanism.js)
StartupEvents.registry('mekanism:infuse_type', e => {
    e.create('hxpack:ironwood').color(0x83764a)
    e.create('hxpack:dragonsteel').color(0x4852a6)
})

// Slurries of the renewable chaos chain (recipes: data/hxpack/recipes/chaos)
StartupEvents.registry('mekanism:slurry', e => {
    e.create('hxpack:dirty_chaos', 'dirty').color(0x5a1a3a).displayName('Dirty Chaos Slurry')
    e.create('hxpack:clean_chaos', 'clean').color(0xb0306a).displayName('Clean Chaos Slurry')
})
