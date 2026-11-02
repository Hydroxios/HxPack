ServerEvents.recipes(e => {

    //Metallurgic Infuser (Redstone Furnace Thermal à la place des fours)
    e.shaped('mekanism:metallurgic_infuser', ["I#I", "ROR", "I#I"], {
        I: "#forge:ingots/iron",
        "#": 'thermal:machine_furnace',
        R: "#forge:dusts/redstone",
        O: "#forge:ingots/osmium"
    })

    //Infused Alloy (Manasteel à la place du fer)
    e.custom({
        "type": "mekanism:metallurgic_infusing",
        "chemicalInput": {
            "amount": 10,
            "tag": "mekanism:redstone"
        },
        "itemInput": {
            "ingredient": {
                "item": "botania:manasteel_ingot"
            }
        },
        "output": {
            "item": "mekanism:alloy_infused"
        }
    })

    //Basic Control Circuit (Lumenite à la place de l'osmium)
    e.custom({
        "type": "mekanism:metallurgic_infusing",
        "chemicalInput": {
            "amount": 20,
            "tag": "mekanism:redstone"
        },
        "itemInput": {
            "ingredient": {
                "item": "hxpack:lumenite"
            }
        },
        "output": {
            "item": "mekanism:basic_control_circuit"
        }
    })

    //Infusions Ironwood et Dragonsteel (types déclarés dans startup_scripts/mekanism.js)
    const conversions = [
        { item: 'twilightforest:ironwood_ingot', type: 'hxpack:ironwood', amount: 10 },
        { item: 'thermal_extra:dragonsteel_ingot', type: 'hxpack:dragonsteel', amount: 40 },
        { item: 'thermal_extra:dragonsteel_dust', type: 'hxpack:dragonsteel', amount: 40 },
        { item: 'hxpack:enriched_ironwood', type: 'hxpack:ironwood', amount: 80 },
        { item: 'hxpack:enriched_dragonsteel', type: 'hxpack:dragonsteel', amount: 320 }
    ]

    //Enrichissement (x8 d'infusion par objet enrichi)
    const enriching = [
        { input: 'twilightforest:ironwood_ingot', output: 'hxpack:enriched_ironwood' },
        { input: 'thermal_extra:dragonsteel_ingot', output: 'hxpack:enriched_dragonsteel' },
        { input: 'thermal_extra:dragonsteel_dust', output: 'hxpack:enriched_dragonsteel' }
    ]

    enriching.forEach(r => e.custom({
        "type": "mekanism:enriching",
        "input": {
            "ingredient": {
                "item": r.input
            }
        },
        "output": {
            "item": r.output
        }
    }))

    conversions.forEach(c => e.custom({
        "type": "mekanism:infusion_conversion",
        "input": {
            "ingredient": {
                "item": c.item
            }
        },
        "output": {
            "amount": c.amount,
            "infuse_type": c.type
        }
    }))

    //Reinforced Alloy (Ironwood à la place du diamant)
    e.custom({
        "type": "mekanism:metallurgic_infusing",
        "chemicalInput": {
            "amount": 20,
            "infuse_type": "hxpack:ironwood"
        },
        "itemInput": {
            "ingredient": {
                "tag": "mekanism:alloys/infused"
            }
        },
        "output": {
            "item": "mekanism:alloy_reinforced"
        }
    })

    //Atomic Alloy (Dragonsteel Thermal Extra à la place de l'obsidienne raffinée)
    e.custom({
        "type": "mekanism:metallurgic_infusing",
        "chemicalInput": {
            "amount": 40,
            "infuse_type": "hxpack:dragonsteel"
        },
        "itemInput": {
            "ingredient": {
                "tag": "mekanism:alloys/reinforced"
            }
        },
        "output": {
            "item": "mekanism:alloy_atomic"
        }
    })

    //Steel Casing
    e.custom({
        "type": "mekanism:combining",
        "extraInput": {
            "ingredient": {
                "tag": "forge:storage_blocks/steel"
            }
        },
        "mainInput": {
            "ingredient": {
                "item": 'thermal:machine_frame'
            }
        },
        "output": {
            "item": 'mekanism:steel_casing'
        }
    })


    //Digital Miner
    e.custom({
        "type": "mekanism:mek_data",
        "key": {
            "A": {
                "tag": "mekanism:alloys/atomic"
            },
            "C": {
                "tag": "forge:circuits/basic"
            },
            "R": {
                "item": "mekanism:atomic_disassembler"
            },
            "S": {
                "item": "mekanism:logistical_sorter"
            },
            "T": {
                "item": "mekanism:teleportation_core"
            },
            "X": {
                "item": "mekanism:steel_casing"
            }
        },
        "pattern": [
            "ACA",
            "SRS",
            "TXT"
        ],
        "result": {
            "item": "mekanism:digital_miner"
        }
    })

    //Atomic Disassembler
    e.custom({
        "type": "mekanism:mek_data",
        "category": "equipment",
        "key": {
            "#": {
                "tag": "mekanism:alloys/atomic"
            },
            "A": {
                "tag": "mekanism:alloys/infused"
            },
            "E": {
                "item": "mekanism:energy_tablet"
            },
            "I": {
                "item": "minecraft:netherite_pickaxe"
            }
        },
        "pattern": [
            "AEA",
            "A#A",
            " I "
        ],
        "result": {
            "item": "mekanism:atomic_disassembler"
        }
    })

    //Black Iron Ingot
    e.custom({
        "type": "mekanism:painting",
        "chemicalInput": { 
            "amount": 256, 
            "pigment": "mekanism:black"
        }, 
        "itemInput": { 
            "ingredient": { 
                "item": "mystical_extended_tier:tornium_ingot"
            } 
        }, 
        "output": { 
            "item": 'extendedcrafting:black_iron_ingot'
        }
    })
})
