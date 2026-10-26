// priority: -10
// HxPack — Clés de composites T1/T2/T3. Plan : docs/COMPOSITE_KEYS_PLAN.md
// Interrupteur : global.hxCompositeKeys dans startup_scripts/composite_keys.js.
//
// Le composite reste dans la grille (keepIngredient). Les recettes de mods gardent leur ID
// d'origine : quêtes, JEI et avancements restent valides. Priorité -10 : ce fichier passe
// après tags.js, dont il remplace l'activateur du portail Twilight.
// Pas de const au niveau racine : Rhino partage la portée entre scripts (« redeclaration of var »).
// Recettes liées hors de ce fichier (même interrupteur) : thermal.js (Machine Frame),
// custom_machinery.js (Hephaestus Simulator), avaritia.js (copie du Neutron Collector).

ServerEvents.recipes(e => {
    if (!global.hxCompositeKeys) return
    const composite = name => `hxpack:${name}_composite`
    // Recette en grille ; K = composite non consommé.
    const shaped = (id, output, pattern, key, comp) => {
        e.remove({ id: id })
        key.K = composite(comp)
        e.shaped(output, pattern, key).keepIngredient(composite(comp)).id(id)
    }
    const shapeless = (id, output, ingredients, comp) => {
        e.remove({ id: id })
        e.shapeless(output, ingredients.concat([composite(comp)])).keepIngredient(composite(comp)).id(id)
    }

    // ---------- T1 -> T2 ----------

    // Create -> Thermal (l'ancienne recette de thermal.js est coupée par le même interrupteur)
    shaped('hxpack:composite_keys/thermal_machine_frame', 'thermal:machine_frame', ['IKI', 'GFG', 'IGI'], {
        I: '#forge:ingots/iron', G: '#forge:glass', F: 'industrialforegoing:machine_frame_pity'
    }, 'create')

    // Create -> Psi
    shaped('psi:assembler', 'psi:cad_assembler', ['IPI', 'IKI', ' I '], {
        I: '#forge:ingots/iron', P: 'minecraft:piston'
    }, 'create')

    // Refined Storage -> AE2
    shaped('ae2:network/blocks/inscribers', 'ae2:inscriber', ['aba', 'cKa', 'aba'], {
        a: '#forge:ingots/iron', b: 'minecraft:sticky_piston', c: '#forge:ingots/copper'
    }, 'refined_storage')

    // Refined Storage -> Ender IO
    shaped('enderio:void_chassis', 'enderio:void_chassis', ['BIB', 'IGI', 'BKB'], {
        B: 'minecraft:iron_bars', I: '#forge:ingots/iron', G: '#forge:dusts/grains_of_infinity'
    }, 'refined_storage')
    shaped('enderio:primitive_alloy_smelter', 'enderio:primitive_alloy_smelter', ['FFF', 'DGD', 'DKD'], {
        F: 'minecraft:furnace', D: 'minecraft:deepslate', G: '#forge:dusts/grains_of_infinity'
    }, 'refined_storage')

    // Nature's Aura -> Ars Nouveau (Chimère -> Wilden Tribute -> Archmage Spell Book)
    shapeless('ars_nouveau:ritual_wilden_summon', 'ars_nouveau:ritual_wilden_summon', [
        'ars_nouveau:purple_archwood_log', '#ars_nouveau:wilden_drop', '#ars_nouveau:wilden_drop',
        '#ars_nouveau:wilden_drop', 'minecraft:lapis_block'
    ], 'natures_aura')
    shapeless('ars_nouveau:wilden_summon_alt', 'ars_nouveau:ritual_wilden_summon', [
        'ars_nouveau:purple_archwood_log', 'minecraft:emerald_block', 'minecraft:iron_sword',
        'minecraft:bow', 'minecraft:lapis_block'
    ], 'natures_aura')

    // Nature's Aura -> Forbidden (Hephaestus Forge, Deorum). Le Hephaestus Simulator est juste en dessous.
    shapeless('forbidden_arcanus:mundabitur_dust', '4x forbidden_arcanus:mundabitur_dust', [
        'forbidden_arcanus:arcane_crystal_dust', 'minecraft:redstone', 'minecraft:blaze_powder',
        'minecraft:bone_meal', 'minecraft:phantom_membrane', 'minecraft:gunpowder'
    ], 'natures_aura')

    // Nature's Aura -> Hephaestus Simulator (fabrique l'Eternal Stella sans forge)
    // (l'ancienne recette de custom_machinery.js est coupée par le même interrupteur)
    e.shaped(Item.of('custommachinery:custom_machine_item', { machine: 'custommachinery:hephaestus_simulator' }),
        ['ABA', 'CKC', 'AEA'], {
            A: 'forbidden_arcanus:arcane_polished_darkstone', B: 'forbidden_arcanus:arcane_crystal_block',
            C: 'minecraft:gold_block', E: 'forbidden_arcanus:enchanted_soul',
            K: composite('natures_aura')
        }).keepIngredient(composite('natures_aura')).id('hxpack:controllers/hephaestus_simulator')

    // Aether -> Twilight Forest (activateur du portail, voir les tags plus bas)
    e.shaped('hxpack:twilight_key', [' A ', 'ZDZ', ' K '], {
        A: 'aether:ambrosium_shard', Z: 'aether:zanite_gemstone', D: 'rftoolsbase:infused_diamond',
        K: composite('aether')
    }).keepIngredient(composite('aether')).id('hxpack:composite_keys/twilight_key')

    // Bumblezone -> Deeper and Darker
    shaped('deeperdarker:reinforced_echo_shard', 'deeperdarker:reinforced_echo_shard', ['PCP', 'CEC', 'PKP'], {
        P: 'minecraft:phantom_membrane', C: 'deeperdarker:warden_carapace', E: 'minecraft:echo_shard'
    }, 'bumblezone')

    // ---------- T2 -> T3 ----------

    // Thermal -> Mekanism (fission)
    shaped('mekanismgenerators:fission_reactor/casing', '4x mekanismgenerators:fission_reactor_casing', [' K ', 'IXI', ' I '], {
        I: '#forge:ingots/lead', X: 'mekanism:steel_casing'
    }, 'thermal')

    // AE2 -> Mekanism (tier Ultimate)
    shaped('mekanism:control_circuit/ultimate', 'mekanism:ultimate_control_circuit', ['ACA', ' K '], {
        A: '#mekanism:alloys/atomic', C: '#forge:circuits/elite'
    }, 'applied')

    // Ender IO -> Industrial Foregoing
    shaped('industrialforegoing:dissolution_chamber', 'industrialforegoing:dissolution_chamber', ['PKP', 'BMB', 'GDG'], {
        P: '#forge:plastic', B: 'minecraft:bucket',
        M: '#industrialforegoing:machine_frame/pity', D: '#forge:gears/diamond', G: '#forge:ingots/gold'
    }, 'ender_io')

    // Ars Nouveau -> Botania (Gaia Guardian)
    shaped('botania:gaia_pylon', 'botania:gaia_pylon', [' D ', 'EPE', ' K '], {
        D: 'botania:pixie_dust', E: '#botania:elementium_ingots', P: 'botania:mana_pylon'
    }, 'ars_nouveau')

    // Forbidden -> Blood Magic (autel tier 4)
    shapeless('bloodmagic:largebloodstonebrick', '8x bloodmagic:largebloodstonebrick', [
        '#forge:stone', 'bloodmagic:weakbloodshard'
    ], 'forbidden')

    // Psi -> Mystical Agriculture (Awakened Supremium)
    shaped('mysticalagriculture:awakening_altar', 'mysticalagriculture:awakening_altar', ['GKG', ' S ', 'SSS'], {
        G: '#forge:ingots/gold', S: 'mysticalagriculture:soulstone'
    }, 'psi')

    // Deeper and Darker -> Cataclysm (repérage des boss, invocation d'Ignis)
    shaped('cataclysm:void_eye', 'cataclysm:void_eye', ['#S#', 'EVE', 'PKP'], {
        '#': 'minecraft:purpur_pillar', S: 'minecraft:shulker_shell', E: 'minecraft:end_stone_bricks',
        V: 'minecraft:ender_eye', P: 'minecraft:purpur_block'
    }, 'deep_and_darker')
    shaped('cataclysm:flame_eye', 'cataclysm:flame_eye', ['#K#', 'NEN', 'SSS'], {
        '#': 'minecraft:blaze_powder', N: 'minecraft:netherite_scrap', E: 'minecraft:ender_eye', S: 'minecraft:soul_sand'
    }, 'deep_and_darker')
    shaped('cataclysm:cursed_eye', 'cataclysm:cursed_eye', ['gBg', 'PEP', 'gKg'], {
        g: 'minecraft:gold_ingot', B: 'minecraft:bone', P: 'minecraft:phantom_membrane',
        E: 'minecraft:ender_eye'
    }, 'deep_and_darker')
    shaped('cataclysm:desert_eye', 'cataclysm:desert_eye', ['gCE', 'DOG', 'RKB'], {
        g: 'minecraft:gold_ingot', C: 'minecraft:chiseled_sandstone', E: 'minecraft:emerald',
        D: 'minecraft:dead_bush', O: 'minecraft:ender_eye', G: 'minecraft:cactus',
        R: 'minecraft:rotten_flesh', B: 'minecraft:bone'
    }, 'deep_and_darker')
    shaped('cataclysm:burning_ashes', 'cataclysm:burning_ashes', [' # ', '#K#', ' # '], {
        '#': 'cataclysm:dying_ember'
    }, 'deep_and_darker')

    // Twilight -> DivineRPG (portails Eden -> Mortum)
    shaped('divinerpg:shaped/twilight_clock', 'divinerpg:twilight_clock', ['CCC', 'CKC', 'CCC'], {
        C: 'minecraft:clock'
    }, 'twilight_forest')

    // Twilight -> Ice and Fire (forges à dragon)
    ;['fire', 'ice', 'lightning'].forEach(element => {
        shaped(`iceandfire:dragonforge_${element}_core_disabled`, `iceandfire:dragonforge_${element}_core_disabled`,
            ['BKB', 'BHB', 'BBB'], {
                B: `iceandfire:dragonforge_${element}_brick`, H: `iceandfire:${element}_dragon_heart`
            }, 'twilight_forest')
    })

    // ---------- T3 -> fin de partie ----------

    // Ice and Fire -> Draconic Evolution (Fusion Crafting)
    shaped('draconicevolution:machines/crafting_core', 'draconicevolution:crafting_core', ['AKA', 'BCB', 'ABA'], {
        A: '#forge:storage_blocks/lapis', B: '#forge:gems/diamond', C: 'draconicevolution:draconium_core'
    }, 'ice_and_fire')

    // Industrial Foregoing -> Extended Crafting (recettes 9x9)
    shaped('extendedcrafting:ultimate_table', 'extendedcrafting:ultimate_table', ['BAB', 'CKC', 'BSB'], {
        B: 'extendedcrafting:ultimate_component', A: 'extendedcrafting:ultimate_catalyst',
        C: ['extendedcrafting:elite_table', 'extendedcrafting:elite_auto_table'],
        S: 'extendedcrafting:black_iron_slate'
    }, 'industrial_foregoing')

    // Mekanism -> Avaritia (Neutronium). Uniquement en table Extended Crafting : la table
    // Avaritia consommerait le composite. avaritia.js ne copie plus l'original.
    e.remove({ id: 'avaritia:neutron_collector' })
    e.custom({
        type: 'extendedcrafting:shaped_table',
        tier: 4,
        pattern: [
            'IIQQQQQII',
            'I QQQQQ I',
            'I  RRR  I',
            'C RRRRR C',
            'I RRCRR I',
            'C RRRRR C',
            'I  RRR  I',
            'I   K   I',
            'IIICICIII'
        ],
        key: {
            C: { item: 'avaritia:crystal_matrix_ingot' }, I: { item: 'minecraft:iron_block' },
            Q: { item: 'minecraft:quartz_block' }, R: { item: 'minecraft:redstone_block' },
            K: { item: composite('mekanism') }
        },
        result: { item: 'avaritia:neutron_collector' }
    }).id('hxpack:composite_keys/neutron_collector')
})

// Les tables Extended Crafting ignorent keepIngredient : on rend le composite via le transformer.
ServerEvents.afterRecipes(e => {
    if (!global.hxCompositeKeys) return
    const composite = name => `hxpack:${name}_composite`
    e.forEachRecipe({ id: 'hxpack:composite_keys/neutron_collector' }, recipe => {
        recipe.setTransformer((column, row, stack) => {
            if (stack.id === composite('mekanism')) return stack.copyWithCount(1)
            return stack.hasCraftingRemainingItem() ? stack.getCraftingRemainingItem() : Item.empty
        })
    })
})

// Portail Twilight : la clé remplace le diamant infusé posé par tags.js.
ServerEvents.tags('item', e => {
    if (!global.hxCompositeKeys) return
    e.removeAll('twilightforest:portal/activator')
    e.add('twilightforest:portal/activator', 'hxpack:twilight_key')
})
