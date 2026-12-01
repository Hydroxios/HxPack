ServerEvents.recipes(e => {
    // Processors (Induction Smelter instead of the furnace)
    // Quartz Enriched Iron is only made in the Induction Smelter now (Thermal Integration recipe)
    const processors = [
        { raw: 'refinedstorage:raw_basic_processor', alloy: 'forge:ingots/lead', output: 'refinedstorage:basic_processor', energy: 2000 },
        { raw: 'refinedstorage:raw_improved_processor', alloy: 'forge:ingots/electrum', output: 'refinedstorage:improved_processor', energy: 4000 },
        { raw: 'refinedstorage:raw_advanced_processor', alloy: 'forge:ingots/signalum', output: 'refinedstorage:advanced_processor', energy: 8000 }
    ]

    processors.forEach(p => e.custom({
        "type": "thermal:smelter",
        "ingredients": [
            { "item": p.raw },
            { "tag": p.alloy }
        ],
        "result": [
            { "item": p.output }
        ],
        "energy": p.energy
    }).id(`hxpack:thermal/smelter/${p.output.split(':')[1]}`))
})
