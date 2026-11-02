ServerEvents.recipes(e => {

    //Processors (Induction Smelter à la place du four)
    //Le Quartz Enriched Iron ne se fait plus qu'à l'Induction Smelter (recette Thermal Integration)
    const processors = [
        { raw: 'refinedstorage:raw_basic_processor', alloy: 'forge:ingots/lead', output: 'refinedstorage:basic_processor', energy: 2000 },
        { raw: 'refinedstorage:raw_improved_processor', alloy: 'forge:ingots/electrum', output: 'refinedstorage:improved_processor', energy: 4000 },
        { raw: 'refinedstorage:raw_advanced_processor', alloy: 'forge:ingots/signalum', output: 'refinedstorage:advanced_processor', energy: 8000 }
    ]

    processors.forEach(p => e.custom({
        "type": "thermal:smelter",
        "ingredients": [
            {
                "item": p.raw
            },
            {
                "tag": p.alloy
            }
        ],
        "result": [
            {
                "item": p.output
            }
        ],
        "energy": p.energy
    }))

})
