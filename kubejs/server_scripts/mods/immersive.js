ServerEvents.recipes(e => {
    // Pity Machine Frame
    e.shaped('industrialforegoing:machine_frame_pity', ['WIW', 'ICI', 'WIW'], {
        W: '#minecraft:logs',
        I: '#forge:ingots/iron',
        C: 'create:andesite_casing'
    }).id('hxpack:industrialforegoing/machine_frame_pity')

    // Garden Cloche
    e.shaped('immersiveengineering:cloche', ['geg', 'gfg', 'wcw'], {
        c: 'immersiveengineering:component_iron',
        e: 'immersiveengineering:light_bulb',
        f: 'mysticalagriculture:inferium_farmland',
        g: '#forge:glass',
        w: '#forge:treated_wood'
    }).id('hxpack:immersiveengineering/cloche')
})
