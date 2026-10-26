ServerEvents.recipes(e => {

    //Philosopher's Stone
    e.custom({
        "type": "extendedcrafting:shaped_table",
        "pattern": [
          "   AAA   ",
          "  ABBBA  ",
          " ABCCCBA ",
          "ABCCCCCBA",
          "ABCCDCCBA",
          "ABCCCCCBA",
          " ABCCCBA ",
          "  ABBBA  ",
          "   AAA   "
        ],
        "key": {
          "A": {
            "item": "divinerpg:eden_block"
          },
          "B": {
            "item": "divinerpg:apalachia_block"
          },
          "C": {
            "item": "botania:dragonstone_block"
          },
          "D": {
            "item": "avaritia:eternal_singularity"
          }
        },
        "result": {
          "item": 'projecte:philosophers_stone'
        }
      })

})