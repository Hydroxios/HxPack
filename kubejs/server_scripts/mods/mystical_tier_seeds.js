// Graines de tier : chaque graine pousse l'essence de son tier.
// Crops définis dans config/mysticalcustomization/crops (recettes par défaut désactivées).
// Infusion Altar : graine du tier précédent au centre, 4 blocs d'essence du tier visé + 4 du tier précédent.

const TIER_SEEDS = [
    // [graine, graine précédente, bloc visé, bloc précédent]
    ['prudentium', 'inferium', 'mysticalagriculture:prudentium_block', 'mysticalagriculture:inferium_block'],
    ['tertium', 'prudentium', 'mysticalagriculture:tertium_block', 'mysticalagriculture:prudentium_block'],
    ['imperium', 'tertium', 'mysticalagriculture:imperium_block', 'mysticalagriculture:tertium_block'],
    ['supremium', 'imperium', 'mysticalagriculture:supremium_block', 'mysticalagriculture:imperium_block'],
    ['insanium', 'supremium', 'mysticalagradditions:insanium_block', 'mysticalagriculture:supremium_block'],
    // Mystical Extended Tier
    ['ornium', 'insanium', 'mystical_extended_tier:ornium_block', 'mysticalagradditions:insanium_block'],
    ['lightium', 'ornium', 'mystical_extended_tier:lightium_block', 'mystical_extended_tier:ornium_block'],
    ['tornium', 'lightium', 'mystical_extended_tier:tornium_block', 'mystical_extended_tier:lightium_block'],
    ['ouranium', 'tornium', 'mystical_extended_tier:ouranium_block', 'mystical_extended_tier:tornium_block'],
    // Mystical Expansion
    ['extremium', 'insanium', 'mysticalexpansion:extremium_block', 'mysticalagradditions:insanium_block'],
    ['etherium', 'extremium', 'mysticalexpansion:etherium_block', 'mysticalexpansion:extremium_block'],
    ['divinium', 'etherium', 'mysticalexpansion:divinium_block', 'mysticalexpansion:etherium_block'],
]

ServerEvents.recipes(e => {
    TIER_SEEDS.forEach(([seed, previous, block, previousBlock]) => {
        let ingredients = []
        for (let i = 0; i < 4; i++) {
            ingredients.push({ item: block })
            ingredients.push({ item: previousBlock })
        }
        e.custom({
            type: 'mysticalagriculture:infusion',
            input: { item: `mysticalagriculture:${previous}_seeds` },
            ingredients: ingredients,
            result: { item: `mysticalagriculture:${seed}_seeds` }
        }).id(`hxpack:mysticalagriculture/infusion/${seed}_seeds`)
    })
})
