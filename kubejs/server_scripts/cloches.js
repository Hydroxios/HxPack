// Mystical Agriculture seeds in the Immersive Engineering Garden Cloche.
const CropRegistry = Java.loadClass('com.blakebr0.mysticalagriculture.registry.CropRegistry')

// Tier seeds (mods/mystical_tier_seeds.js) grow their tier essence: 1 on the farmland of their tier, +1 per tier above
const TIER_SEED_ESSENCES = [
    'mysticalagriculture:prudentium_essence',
    'mysticalagriculture:tertium_essence',
    'mysticalagriculture:imperium_essence',
    'mysticalagriculture:supremium_essence',
    'mysticalagradditions:insanium_essence',
    'mystical_extended_tier:ornium_essence',
    'mystical_extended_tier:lightium_essence',
    'mystical_extended_tier:tornium_essence',
    'mystical_extended_tier:ouranium_essence',
    'mysticalexpansion:extremium_essence',
    'mysticalexpansion:etherium_essence',
    'mysticalexpansion:divinium_essence',
]

ServerEvents.recipes(e => {
    if (!Platform.isLoaded('immersiveengineering')) return

    const registry = CropRegistry.getInstance()
    const id = name => `hxpack:immersiveengineering/cloche/mysticalagriculture/${name}`
    const cloche = (crop, count, soil) => ({
        type: 'immersiveengineering:cloche',
        results: [{ count: count, item: crop.getEssenceItem().getId() }],
        input: Ingredient.of(crop.getSeedsItem()).toJson(),
        soil: Ingredient.of(soil).toJson(),
        time: 60,
        render: { type: 'crop', block: crop.getCropBlock().getId() }
    })

    for (const crop of registry.getCrops()) {
        if (!crop.isEnabled()) continue
        let name = crop.getName()

        // Crops with a crux block grow on it only
        if (crop.getCruxBlock()) {
            e.custom(cloche(crop, 14, crop.getCruxBlock())).id(id(name))
            continue
        }

        let tier = crop.getTier().getValue()
        let isTierSeed = TIER_SEED_ESSENCES.includes(String(crop.getEssenceItem().getId()))
        for (let i = tier; i < 11; i++) {
            let farmland = registry.getTiers().find(t => t.getValue() === i).getFarmland().getIdLocation()
            e.custom(cloche(crop, isTierSeed ? 1 + i - tier : 4 + i, farmland)).id(id(`${name}_${i}`))
        }
    }
})
