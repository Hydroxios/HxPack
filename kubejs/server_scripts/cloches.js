const CropRegistry = Java.loadClass(
    "com.blakebr0.mysticalagriculture.registry.CropRegistry"
);

const TIER_SEED_ESSENCES = [
    "mysticalagriculture:prudentium_essence",
    "mysticalagriculture:tertium_essence",
    "mysticalagriculture:imperium_essence",
    "mysticalagriculture:supremium_essence",
    "mysticalagradditions:insanium_essence",
    "mystical_extended_tier:ornium_essence",
    "mystical_extended_tier:lightium_essence",
    "mystical_extended_tier:tornium_essence",
    "mystical_extended_tier:ouranium_essence",
    "mysticalexpansion:extremium_essence",
    "mysticalexpansion:etherium_essence",
    "mysticalexpansion:divinium_essence",
];

ServerEvents.recipes((e) => {
    let CropRegistryInstance = CropRegistry.getInstance();
    let Crops = [];
    let CropList = CropRegistryInstance.getCrops();
    for (const Crop of CropList) {
        let CropName = Crop.getName();
        if (Crop.isEnabled()) {
            Crops.push(CropName);
        }
    }

    if (Platform.isLoaded("immersiveengineering")) {
        Crops.forEach((cropName) => {
            let Crop = CropRegistryInstance.getCropByName(cropName);
            let tierValue = Crop.getTier().getValue();
            if (Crop.getCruxBlock()) {
                e.custom({
                    type: "immersiveengineering:cloche",
                    results: [
                        {
                            count:14,
                            item: Crop.getEssenceItem().getId(),
                        }
                    ],
                    input: Ingredient.of(Crop.getSeedsItem()).toJson(),
                    soil: Ingredient.of(
                        Crop.getCruxBlock()
                    ).toJson(),
                    time: 60,
                    render: {
                        type: "crop",
                        block: Crop.getCropBlock().getId(),
                    },
                }).id(
                    `hxpack:immersiveengineering/cloche/mysticalagriculture/${cropName}`
                );
                return;
            }
            // Graines de tier (mystical_tier_seeds.js) : 1 essence sur la farmland du tier, +1 par tier au-dessus
            let isTierSeed = TIER_SEED_ESSENCES.includes(String(Crop.getEssenceItem().getId()));
            for (let i = tierValue; i < 11; i++) {
                e.custom({
                    type: "immersiveengineering:cloche",
                    results: [
                        {
                            count: isTierSeed ? 1 + i - tierValue : 4 + i,
                            item: Crop.getEssenceItem().getId(),
                        }
                    ],
                    input: Ingredient.of(Crop.getSeedsItem()).toJson(),
                    soil: Ingredient.of(
                        Crop.getCruxBlock() ??
                        CropRegistryInstance.getTiers()
                            .find((t) => t.getValue() === i)
                            .getFarmland()
                            .getIdLocation()
                    ).toJson(),
                    time: 60,
                    render: {
                        type: "crop",
                        block: Crop.getCropBlock().getId(),
                    },
                }).id(
                    `hxpack:immersiveengineering/cloche/mysticalagriculture/${cropName}_${i}`
                );
            }
        });
    }

});
