ServerEvents.recipes(e => {

    //Floral fertilizer
    e.custom({
        "type":"immersiveengineering:fertilizer",
        "growthModifier": 2,
        "input":{
           "item": 'botania:fertilizer'
        }
    })

    //Phyto-gro
    e.custom({
        "type":"immersiveengineering:fertilizer",
        "growthModifier": 4,
        "input":{
           "item":'thermal:phytogro'
        }
    })

    //Mystical
    e.custom({
        "type":"immersiveengineering:fertilizer",
        "growthModifier": 5,
        "input":{
           "item":'mysticalagriculture:mystical_fertilizer'
        }
    })
    e.shaped('mysticalagriculture:mystical_fertilizer', ["IFI", "FDF", "IFI"], {
        I: 'mysticalagriculture:inferium_essence',
        F: 'botania:fertilizer',
        D: "#forge:gems/diamond"
    })


    //Time dilating
    e.custom({
        "type":"immersiveengineering:fertilizer",
        "growthModifier": 10,
        "input":{
           "item":'hxpack:time_dilating_fertilizer'
        }
    })
    e.shaped("8x hxpack:time_dilating_fertilizer", ["FNF", "NSN", "FNF"], {
        F: 'mysticalagriculture:mystical_fertilizer',
        N: 'avaritia:neutron_ingot',
        S: 'ae2:singularity'
    })


})