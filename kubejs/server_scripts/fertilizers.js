ServerEvents.recipes(e => {
    const fertilizer = (item, growthModifier) => e.custom({
        "type": "immersiveengineering:fertilizer",
        "growthModifier": growthModifier,
        "input": { "item": item }
    }).id(`hxpack:immersiveengineering/fertilizer/${item.split(':')[1]}`)

    // Floral Fertilizer
    fertilizer('botania:fertilizer', 2)

    // Phyto-Gro
    fertilizer('thermal:phytogro', 4)

    // Mystical Fertilizer
    fertilizer('mysticalagriculture:mystical_fertilizer', 5)
    e.shaped('mysticalagriculture:mystical_fertilizer', ['IFI', 'FDF', 'IFI'], {
        I: 'mysticalagriculture:inferium_essence',
        F: 'botania:fertilizer',
        D: '#forge:gems/diamond'
    }).id('hxpack:mysticalagriculture/mystical_fertilizer')

    // Time Dilating Fertilizer
    fertilizer('hxpack:time_dilating_fertilizer', 10)
    e.shaped('8x hxpack:time_dilating_fertilizer', ['FNF', 'NSN', 'FNF'], {
        F: 'mysticalagriculture:mystical_fertilizer',
        N: 'avaritia:neutron_ingot',
        S: 'ae2:singularity'
    }).id('hxpack:time_dilating_fertilizer')
})
