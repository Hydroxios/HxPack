// Gemstone Gauntlet : liste des gemmes posées (voir server_scripts/gauntlet.js)
const GAUNTLET_TOOLTIP_GEMS = [
    { id: 'aerolite', name: 'Aerolite', color: 0xFBF0C0 },
    { id: 'astralite', name: 'Astralite', color: 0xFFA8F0 },
    { id: 'cindrite', name: 'Cindrite', color: 0xFFE396 },
    { id: 'solarite', name: 'Solarite', color: 0xFBE49B },
    { id: 'lumenite', name: 'Lumenite', color: 0xA6F1F7 },
    { id: 'selenite', name: 'Selenite', color: 0xF0EDFC }
]

ItemEvents.tooltip(e => {
    e.addAdvanced('hxpack:gemstone_gauntlet', (item, advanced, text) => {
        let tag = item.getTag()
        let gems = tag ? tag.getCompound('Gems') : null
        let count = 0
        GAUNTLET_TOOLTIP_GEMS.forEach((g, i) => {
            let set = gems != null && gems.getBoolean(g.id)
            if (set) count++
            text.add(i + 1, set
                ? Text.of(`✔ ${g.name}`).color(g.color)
                : Text.of(`✘ ${g.name}`).darkGray())
        })
        text.add(7, Text.of(`${count}/6`).gold())
    })
})
