ServerEvents.recipes(e => {

    //Solar Panel 1 (Solarite à la place de la redstone)
    //La recette d'origine est générée par le mod : désactivée dans config/solarflux/recipes.cfg
    e.shaped('solarflux:sp_1', ["mmm", "psp", "ppp"], {
        m: 'solarflux:mirror',
        p: "#minecraft:planks",
        s: 'hxpack:solarite'
    })

})
