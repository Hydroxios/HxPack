const composites = [
    { name: "ars_nouveau", animation: "magic", color: "#d446d4" },
    { name: "mystical", animation: "magic", color: "#1aee1a"},
    { name: "forbidden", animation: "magic", color: "#272727" },
    { name: "botania", animation: "magic", color: "#00ffff"},
    { name: "natures_aura", animation: "magic", color: "#eec923" },
    { name: "blood_magic", animation: "magic", color: "#ff1a1a"},
    { name: "psi", animation: "magic", color: "#8673A1" },
    
    { name: "create", animation: "tech", color: "#aaaaaa" },
    { name: "thermal", animation: "tech", color: "#0c5d7b" },
    { name: "industrial_foregoing", animation: "tech", color: "#d16ff9" },
    { name: "mekanism", animation: "tech", color: "#a6ff00" },
    { name: "applied", animation: "tech", color: "#95ddfa" },
    { name: "refined_storage", animation: "tech", color: "#dad8d8" },
    { name: "ender_io", animation: "tech", color: "#10941b" },
    
    { name: "aether", animation: "exploration", color: "#ffff00" },
    { name: "twilight_forest", animation: "exploration", color: "#73e217" },
    { name: "cataclysm", animation: "exploration", color: "#e97a1b" },
    { name: "divine_rpg", animation: "exploration", color: "#0099ff" },
    { name: "deep_and_darker", animation: "exploration", color: "#003322" },
    { name: "ice_and_fire", animation: "exploration", color: "#bbbbbb" },
    { name: "bumblezone", animation: "exploration", color: "#d79a29" },

    { name: "draconic", animation: "draconic", color: "#6f00ff" },
    { name: "creative", animation: "creative", color: "#b700ff", glow: true }
]

const upperCaseWords = ["io", "rpg", "psi"]
const camelBlacklist = ["and"]
const formatCompositeName = (name) => {
    return name.split("_").map((word) => {
        if(upperCaseWords.includes(word)) return word.toUpperCase()
        if(camelBlacklist.includes(word)) return word
        return word.charAt(0).toLocaleUpperCase() + word.slice(1)
    }).join(" ")
}

StartupEvents.registry('item', e => {

    e.create("hxpack:time_dilating_fertilizer")
        .displayName("Time Dilating Fertilizer")
        .rarity("epic")
        .glow(true)

    composites.forEach((composite) => {
        const name = formatCompositeName(composite.name)
        e.create(`hxpack:${composite.name}_composite`)
            .displayName(`${name} Composite`)
            .texture(`hxpack:item/composite_${composite.animation}`)
            .rarity("epic").glow(true)
            .color(0, composite.color)
            .glow(composite.glow ?? false)
    })

    e.create("hxpack:psigem_shard")
        .displayName("Psigem Shard")

    e.create("hxpack:arcane_heart")
        .displayName("Arcane Heart")

    e.create("hxpack:omniversal_compass")
        .displayName("Omniversal Compass")

    e.create("hxpack:blank_composite_matrix")
        .displayName('Blank Composite Matrix')
        .texture('hxpack:item/composite')
        .color(0, 0xBAC5D4)
        .rarity('rare')

    e.create('hxpack:unstable_creative_matrix')
        .displayName('Unstable Creative Matrix')
        .texture('hxpack:item/unstable_creative_matrix')
        .rarity('epic')

    //Gemstone Gauntlet : gemmes en NBT, texture selon CustomModelData (voir server_scripts/gauntlet.js)
    //Textures et modèles des 64 états : tools/build_gemstone_gauntlet.py
    const gauntletOverrides = []
    for (let state = 1; state < 64; state++) {
        gauntletOverrides.push({
            predicate: { custom_model_data: state },
            model: `hxpack:item/gauntlet/gemstone_gauntlet_${state}`
        })
    }
    e.create('hxpack:gemstone_gauntlet')
        .displayName('Gemstone Gauntlet')
        .maxStackSize(1)
        .rarity('epic')
        .containerItem('hxpack:gemstone_gauntlet')
        .modelJson({
            parent: 'minecraft:item/generated',
            textures: { layer0: 'hxpack:item/gauntlet/gemstone_gauntlet_0' },
            overrides: gauntletOverrides
        })

    //Infusions Mekanism enrichies (voir server_scripts/mods/mekanism.js)
    e.create('hxpack:enriched_ironwood')
        .displayName('Enriched Ironwood')
        .texture('hxpack:item/enriched')
        .color(0, 0x9A8A58)

    e.create('hxpack:enriched_dragonsteel')
        .displayName('Enriched Dragonsteel')
        .texture('hxpack:item/enriched')
        .color(0, 0x5766BE)
})