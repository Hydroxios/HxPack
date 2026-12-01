// Resource seeds: the tier seed replaces the Prosperity Seed Base in the center of the Infusion Altar.
// E.g. Diamond seed (tier 5) = Supremium seed in the center, 4 diamonds + 4 Supremium essences around it.
// Tier seeds (mystical_tier_seeds.js), the Inferium seed and mob seeds are left alone.
// Mystical Customization crops have "recipes": { "infusion": false } so the dynamic recipe is not kept.
const MysticalCropRegistry = Java.loadClass('com.blakebr0.mysticalagriculture.registry.CropRegistry')

const SEED_BASE_BY_TIER = {
    1: 'mysticalagriculture:inferium_seeds',
    2: 'mysticalagriculture:prudentium_seeds',
    3: 'mysticalagriculture:tertium_seeds',
    4: 'mysticalagriculture:imperium_seeds',
    5: 'mysticalagriculture:supremium_seeds',
    6: 'mysticalagriculture:insanium_seeds',
    7: 'mysticalagriculture:ornium_seeds',
    8: 'mysticalagriculture:lightium_seeds',
    9: 'mysticalagriculture:tornium_seeds',
    10: 'mysticalagriculture:ouranium_seeds',
}

const SEED_BASE_EXCLUDED = [
    'inferium',
    'prudentium', 'tertium', 'imperium', 'supremium', 'insanium',
    'ornium', 'lightium', 'tornium', 'ouranium',
    'extremium', 'etherium', 'divinium',
]

ServerEvents.recipes(e => {
    // Inferium seed: Prosperity Seed Base instead of wheat seeds
    e.remove({ id: 'mysticalagriculture:inferium_seeds' })
    e.shaped('mysticalagriculture:inferium_seeds', ['EEE', 'ESE', 'EEE'], {
        E: 'mysticalagriculture:inferium_essence',
        S: 'mysticalagriculture:prosperity_seed_base'
    }).id('hxpack:mysticalagriculture/inferium_seeds')

    for (const crop of MysticalCropRegistry.getInstance().getCrops()) {
        let name = String(crop.getName())
        if (!crop.isEnabled() || SEED_BASE_EXCLUDED.includes(name)) continue
        if (String(crop.getType().getCraftingSeed().getId()) !== 'mysticalagriculture:prosperity_seed_base') continue

        let base = SEED_BASE_BY_TIER[crop.getTier().getValue()]
        let material = crop.getCraftingMaterial()
        if (!base || material.isEmpty()) continue

        let essence = { item: String(crop.getTier().getEssence().getId()) }
        let ingredients = []
        for (let i = 0; i < 4; i++) {
            ingredients.push(material.toJson())
            ingredients.push(essence)
        }

        e.remove({ id: `mysticalagriculture:seed/infusion/${name}` })
        e.custom({
            type: 'mysticalagriculture:infusion',
            input: { item: base },
            ingredients: ingredients,
            result: { item: String(crop.getSeedsItem().getId()) }
        }).id(`hxpack:mysticalagriculture/seed_infusion/${name}`)
    }
})
