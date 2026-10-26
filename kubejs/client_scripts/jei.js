JEIEvents.hideItems(e => {

    e.hide('extendedcrafting:singularity')
    e.hide('ae2:facade')
    e.hide('projecte:collector_mk1')
    e.hide('projecte:collector_mk2')
    e.hide('projecte:collector_mk3')
    e.hide('avaritia:tesseract')
    e.hide('extendedcrafting:ultimate_singularity')
    e.hide('extendedcrafting:compressor')
    e.hide('aetherdelight:quickroot_crate') // quickroot retiré d'Aether Redux 2.x, recettes désactivées

    // Botany Pots : on ne garde que le pot terracotta de base (+ hopper) de chaque tier, pas les 16 couleurs / glazed / concrete
    e.hide(/^botanypots(tiers)?:([a-z]+_)?(white|orange|magenta|light_blue|yellow|lime|pink|gray|light_gray|cyan|purple|blue|brown|green|red|black)_(glazed_terracotta|terracotta|concrete)_(hopper_)?botany_pot$/)

})