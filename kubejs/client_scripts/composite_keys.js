// HxPack — Clés de composites, côté client. Interrupteur : startup_scripts/composite_keys.js

// Clés désactivées : la Twilight Key reste enregistrée mais ne sert plus, on la masque.
JEIEvents.hideItems(e => {
    if (!global.hxCompositeKeys) e.hide('hxpack:twilight_key')
})
