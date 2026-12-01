// Productive Bees centrifuge: every output is guaranteed (chances removed).
ServerEvents.recipes(e => {
    e.forEachRecipe({ type: 'productivebees:centrifuge' }, recipe => {
        const json = recipe.json
        const outputs = json && json.get('outputs')

        if (!outputs || !outputs.isJsonArray()) {
            console.warn(`[bees.js] Centrifuge recipe skipped (no outputs): ${recipe.getId()}`)
            return
        }

        e.remove({ id: recipe.getId() })

        const newOutputs = []
        outputs.getAsJsonArray().forEach(o => {
            const output = o.getAsJsonObject().deepCopy()
            output.remove('chance')
            newOutputs.push(output)
        })

        const newRecipe = {
            type: 'productivebees:centrifuge',
            ingredient: json.get('ingredient'),
            outputs: newOutputs
        }
        if (json.get('fluid')) newRecipe.fluid = json.get('fluid')

        e.custom(newRecipe).id('hxpack:productivebees/centrifuge/' + String(recipe.getId()).replace(':', '/'))
    })
})
