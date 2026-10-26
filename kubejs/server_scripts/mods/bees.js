ServerEvents.recipes((e) => {
    e.forEachRecipe({ type: "productivebees:centrifuge" }, (r) => {
        const jsonRecipe = r.json;
        const outputs = jsonRecipe && jsonRecipe.get("outputs")

        if (!outputs || !outputs.isJsonArray()) {
            console.warn(`[bees.js] Recette centrifuge ignorée (outputs manquant) : ${r.getId()}`)
            return
        }

        e.remove({id: r.getId()})
        const newOutputs = []

        outputs.getAsJsonArray().forEach(o => {
            const output = o.getAsJsonObject().deepCopy()
            output.remove("chance")
            newOutputs.push(output)
        })

        const newRecipe = {
            "type": "productivebees:centrifuge",
            "ingredient": jsonRecipe.get("ingredient"),
            "outputs": newOutputs
        }

        if(jsonRecipe.get("fluid")) newRecipe.fluid = jsonRecipe.get("fluid")

        e.custom(newRecipe)
    })
})
