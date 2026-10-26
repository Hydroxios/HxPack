AvaritiaEvents.singularity(event => {
    event.register("avaritia:bedrock", s => {
        s
            .setDisplayName("Bedrock")
            .setColors(0x000000, 0x555555) // [overlay color, underlay color]
            .setCount(1000)
            .setTimeCost(200)
            .setIngredient(Ingredient.of("minecraft:bedrock"))
            .setEnabled(true)
            .setRecipeEnabled(true)
    })
})

ServerEvents.recipes(event => {
    if (!Platform.isLoaded('extendedcrafting')) return

    // Duplicate table recipes without removing their Avaritia originals.
    // Keep explicit tiers: a tier 4 recipe still requires the 9x9 Ultimate Table.
    const tableTypes = {
        'avaritia:shaped_table': 'extendedcrafting:shaped_table',
        'avaritia:shapeless_table': 'extendedcrafting:shapeless_table',
        'avaritia:no_consume_catalyst_shaped': 'extendedcrafting:shaped_table'
    }

    Object.keys(tableTypes).forEach(type => {
        event.forEachRecipe({ type: type }, recipe => {
            // Version avec clé Mekanism : composite_keys.js
            if (global.hxCompositeKeys && String(recipe.getId()) === 'avaritia:neutron_collector') return
            const copy = JSON.parse(recipe.json.toString())
            copy.type = tableTypes[type]
            const folder = type === 'avaritia:no_consume_catalyst_shaped'
                ? 'avaritia_tables/keep_catalyst/' : 'avaritia_tables/'
            event.custom(copy).id('hxpack:' + folder + String(recipe.getId()).replace(':', '/'))
        })
    })

    // Only the Eternal Singularity variant is available for the Infinity Catalyst.
    // Its ingredients are explicit: no access to the not-yet-loaded singularity registry.
    event.forEachRecipe({ type: 'avaritia:infinity_catalyst' }, recipe => {
        const source = JSON.parse(recipe.json.toString())
        if ((source.group || 'default') === 'default') {
            event.remove({ id: String(recipe.getId()) })
            return
        }
        if (source.group !== 'eternal_singularity') return

        event.custom({
            type: 'extendedcrafting:shapeless_table',
            tier: 4,
            ingredients: source.ingredients,
            result: { item: 'avaritia:infinity_catalyst', count: source.count || 1 }
        }).id('hxpack:avaritia_tables/' + String(recipe.getId()).replace(':', '/'))
    })
    // Eternal Singularity itself retains its native Avaritia recipe.
})
// Extended Crafting uses Cucumber's remainder transformer for its tables.
// Restore every Infinity Catalyst, including its NBT, for no-consume recipes.
ServerEvents.afterRecipes(event => {
    if (!Platform.isLoaded('extendedcrafting')) return
    event.forEachRecipe({ id: /^hxpack:avaritia_tables\/keep_catalyst\// }, recipe => {
        recipe.setTransformer((column, row, stack) => {
            if (stack.id === 'avaritia:infinity_catalyst') return stack.copyWithCount(1)
            return stack.hasCraftingRemainingItem() ? stack.getCraftingRemainingItem() : Item.empty
        })
    })
})
