ServerEvents.recipes(e => {
    // Livingrock (Holystone instead of stone)
    e.custom({
        "type": "botania:pure_daisy",
        "input": { "type": "block", "block": "aether:holystone" },
        "output": { "name": "botania:livingrock" }
    }).id('hxpack:botania/pure_daisy/livingrock')

    // Livingwood (Blue Archwood instead of logs)
    e.custom({
        "type": "botania:pure_daisy",
        "input": { "type": "block", "block": "ars_nouveau:blue_archwood_log" },
        "output": { "name": "botania:livingwood_log" }
    }).id('hxpack:botania/pure_daisy/livingwood')
})
