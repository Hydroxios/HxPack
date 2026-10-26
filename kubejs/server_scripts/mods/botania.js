ServerEvents.recipes(e => {

    //Living Rock
    e.custom({
        "type": "botania:pure_daisy",
        "input": {
            "type": "block",
            "block": 'aether:holystone'
        },
        "output": {
            "name": "botania:livingrock"
        }
    })

    //Living Wood
    e.custom({
        "type": "botania:pure_daisy",
        "input": {
            "type": "block",
            "block": 'ars_nouveau:blue_archwood_log'
        },
        "output": {
            "name": "botania:livingwood_log"
        }
    })

})