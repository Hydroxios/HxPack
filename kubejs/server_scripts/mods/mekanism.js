ServerEvents.recipes(e => {

    //Metallurgic Infuser (Redstone Furnace Thermal à la place des fours)
    e.shaped('mekanism:metallurgic_infuser', ["I#I", "ROR", "I#I"], {
        I: "#forge:ingots/iron",
        "#": 'thermal:machine_furnace',
        R: "#forge:dusts/redstone",
        O: "#forge:ingots/osmium"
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
