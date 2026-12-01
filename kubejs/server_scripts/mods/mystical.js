ServerEvents.recipes(e => {
    // Extremium Essence (Insanium Essence around an Infusion Crystal)
    e.remove({ id: 'mysticalexpansion:extremium_essence_recipe' })
    e.shaped('mysticalexpansion:extremium_essence', ['x x', ' o ', 'x x'], {
        x: 'mysticalagradditions:insanium_essence',
        o: '#mysticalagriculture:infusion_crystals'
    }).id('hxpack:mysticalexpansion/extremium_essence')
})
