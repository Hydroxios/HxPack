// Gemstone Gauntlet (kubejs/startup_scripts/items.js) : les 6 gemmes des minerais de progression
// se posent dans n'importe quel ordre. Elles sont stockées en NBT (Gems:{<minerai>:1b}) et dans
// CustomModelData (masque de bits, ordre de GAUNTLET_GEMS) qui choisit la texture.
// Le gant complet (CustomModelData:63) entre dans l'Infinity Catalyst, qui rend un gant vide.
const GAUNTLET_GEMS = ['aerolite', 'astralite', 'cindrite', 'solarite', 'lumenite', 'selenite']

ServerEvents.recipes(e => {

    //Gant vide
    e.shaped('hxpack:gemstone_gauntlet', ["N N", "NCN", "NNN"], {
        N: 'avaritia:neutron_ingot',
        C: 'avaritia:crystal_matrix_ingot'
    })

    //Pose d'une gemme
    GAUNTLET_GEMS.forEach(gem => {
        e.shapeless('hxpack:gemstone_gauntlet', ['hxpack:gemstone_gauntlet', `hxpack:${gem}`])
            .replaceIngredient('hxpack:gemstone_gauntlet', 'minecraft:air')
            .modifyResult((grid, result) => {
                let gauntlet = grid.find('hxpack:gemstone_gauntlet')
                if (gauntlet.isEmpty()) return result

                let out = gauntlet.copy()
                out.setCount(1)
                let tag = out.getOrCreateTag()
                let gems = tag.getCompound('Gems')
                if (gems.getBoolean(gem)) return Item.empty

                gems.putBoolean(gem, true)
                tag.put('Gems', gems)
                let state = 0
                GAUNTLET_GEMS.forEach((g, i) => {
                    if (gems.getBoolean(g)) state |= 1 << i
                })
                tag.putInt('CustomModelData', state)
                return out
            })
            .id(`hxpack:gauntlet/${gem}`)
    })

})
