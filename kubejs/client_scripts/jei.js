JEIEvents.hideItems(e => {
    e.hide('extendedcrafting:singularity')
    e.hide('ae2:facade')
    e.hide('projecte:collector_mk1')
    e.hide('projecte:collector_mk2')
    e.hide('projecte:collector_mk3')
    e.hide('avaritia:tesseract')
    e.hide('extendedcrafting:ultimate_singularity')
    e.hide('extendedcrafting:compressor')
    e.hide('aetherdelight:quickroot_crate') // Quickroot was removed from Aether Redux 2.x, its recipes are disabled

    // Botany Pots: keep only the base terracotta pot (+ hopper) of each tier, not the 16 colors / glazed / concrete
    e.hide(/^botanypots(tiers)?:([a-z]+_)?(white|orange|magenta|light_blue|yellow|lime|pink|gray|light_gray|cyan|purple|blue|brown|green|red|black)_(glazed_terracotta|terracotta|concrete)_(hopper_)?botany_pot$/)
})
