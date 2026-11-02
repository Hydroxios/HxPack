ServerEvents.recipes(e => {

    //Inscriber (Infused Alloy Mekanism à la place du cuivre)
    e.shaped('ae2:inscriber', ["aba", "c a", "aba"], {
        a: "#forge:ingots/iron",
        b: 'minecraft:sticky_piston',
        c: "#mekanism:alloys/infused"
    })

    //Controller (Steel Casing au centre)
    e.shaped('ae2:controller', ["aba", "bSb", "aca"], {
        a: 'ae2:smooth_sky_stone_block',
        b: 'ae2:fluix_crystal',
        c: 'ae2:engineering_processor',
        S: 'mekanism:steel_casing'
    })

    //ME Drive (acier à la place du fer)
    e.shaped('ae2:drive', ["aba", "c c", "aba"], {
        a: "#forge:ingots/steel",
        b: 'ae2:engineering_processor',
        c: 'ae2:fluix_glass_cable'
    })

})
