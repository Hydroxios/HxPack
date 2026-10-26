// HxPack — Clés de composites T1/T2/T3. Plan et liste des fichiers : docs/COMPOSITE_KEYS_PLAN.md
//
// INTERRUPTEUR : false = aucune clé, toutes les recettes d'origine sont rétablies.
// Le drapeau est lu au démarrage : redémarrer complètement le jeu après l'avoir changé.
global.hxCompositeKeys = false

// L'item reste enregistré même interrupteur coupé, pour ne pas casser un monde qui en contient.
StartupEvents.registry('item', e => {
    e.create('hxpack:twilight_key')
        .displayName('Twilight Key')
        .rarity('rare')
})
