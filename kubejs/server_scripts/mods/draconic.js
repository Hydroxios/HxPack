ServerEvents.recipes(e => {

    //Draconic Evolution placé en fin de tech : tout DE passe par le Draconium Core
    e.remove({ id: 'draconicevolution:components/draconium_core' })
    e.remove({ id: 'draconicevolution:machines/crafting_core' })
    e.remove({ id: 'draconicevolution:components/draconium_ingot_from_dust' })
    e.remove({ id: 'draconicevolution:components/draconium_ingot_from_ore' })
    //Copies des recettes de four générées par Ender IO pour l'Alloy Smelter
    e.remove({ id: 'enderio:smelting/draconicevolution/components/draconium_ingot_from_dust' })
    e.remove({ id: 'enderio:smelting/draconicevolution/components/draconium_ingot_from_ore' })
    e.remove({ id: 'mysticalagriculture:essence/draconicevolution/draconium_ingot' })
    //Lingot de More Mekanism Processing : même chemin que celui de DE (pas de four)
    e.remove({ id: 'moremekanismprocessing:processing/draconium/ingot/from_dust_smelting' })
    e.remove({ id: 'moremekanismprocessing:processing/draconium/ingot/from_dust_blasting' })
    e.remove({ id: 'enderio:smelting/moremekanismprocessing/processing/draconium/ingot/from_dust_smelting' })

    //Draconium Core (Ultimate Control Circuit + End Steel)
    e.shaped('draconicevolution:draconium_core', ['EDE', 'DUD', 'EDE'], {
        E: 'enderio:end_steel_ingot',
        D: '#forge:ingots/draconium',
        U: 'mekanism:ultimate_control_circuit'
    })

    //Fusion Crafting Core (Antimatter du SPS + Cosmic Control Circuits)
    e.shaped('draconicevolution:crafting_core', ['LBL', 'PCP', 'LBL'], {
        L: 'mekanism_extras:cosmic_control_circuit',
        B: '#forge:gems/diamond',
        P: 'mekanism:pellet_antimatter',
        C: 'draconicevolution:draconium_core'
    })

    //Lingot de Draconium : Metallurgic Infuser à la place du four
    e.custom({
        "type": "mekanism:metallurgic_infusing",
        "chemicalInput": {
            "amount": 20,
            "tag": "mekanism:refined_obsidian"
        },
        "itemInput": {
            "ingredient": {
                "tag": "forge:dusts/draconium"
            }
        },
        "output": {
            "item": "draconicevolution:draconium_ingot"
        }
    })

    //Essence Mystical : donne de la poudre au lieu du lingot
    e.shaped('draconicevolution:draconium_dust', ['EEE', 'E E', 'EEE'], {
        E: 'mysticalagriculture:draconium_essence'
    })

})
