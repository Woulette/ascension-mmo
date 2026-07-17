# Relais — Ascension MMO

Dernière mise à jour : 17 juillet 2026.

## Périmètre strict

- Dépôt cible : `Woulette/ascension-mmo`.
- Ne jamais modifier VoidSector, Chroniques de Solenne ou `Nouveau-jeu-avec-gpt`.
- Le dépôt est le vrai nouveau jeu ; `Nouveau-jeu-avec-gpt` reste uniquement un laboratoire séparé.

## Direction validée

- MMORPG 2D mobile en paysage.
- Déplacement au clic, case par case, sans joystick.
- Zone d’apparition isolée devant une statue angélique monumentale.
- Chemin unique, virage droit et pont horizontal.
- L’image conceptuelle ne doit jamais être utilisée comme fond de niveau.
- Décor obligatoire en assets world-space, tuiles, prefabs et effets de jeu ; jamais l’image conceptuelle collée.
- Le héros est un jeune ange en forme presque humaine ; ses transformations réveillent les pouvoirs de sa race.
- Objectif global : refermer les failles qui déstabilisent la Terre.

## État du décor — sanctuaire jouable vérifié

- Next.js 16, React 19, Phaser 3 et Vitest.
- Atlas terrain de seize tuiles 48 × 48.
- 96 assets runtime validés.
- `sanctuary-scene-v2.png` réunit en une seule passe artistique originale le sol visible, la statue, les falaises, le parvis, le chemin et exactement deux cascades.
- Les collisions restent une grille indépendante et aucune tuile rectangulaire n’est rendue sous le prefab d’apparition.
- Pont continu `sky-bridge-v3` avec arches profondes, corps sous le joueur et rambarde avant au-dessus ; seule la rangée centrale du tablier est praticable.
- `east-island-rim.png` donne à la rive est un contour organique continu, avec une ouverture de pont, un centre en vraies tuiles et une sortie en `(61, 25)`.
- Héros chibi original de 96 × 96 déplaçable au clic/toucher ; caméra suiveuse après le premier déplacement.
- Nuages en plusieurs plans, sans changement brutal de silhouette.
- Monde logique 80 × 48, chunks 32 × 32.
- Apparition `(20, 15)`, première sortie `(61, 25)`.
- L’ancien fond conceptuel aplati et les sprites temporaires `walk-*` restent interdits dans `public/game`.
- Le pont, le héros, les collisions et la rive ouverte restent indépendants du prefab visuel ; l’image conceptuelle n’est jamais chargée.

## Critères visuels à ne pas reperdre

- La cible actuelle est `art/source/starting-zone-reference-v2.png` ; elle sert uniquement de direction artistique.
- Aucun grand rectangle d’herbe nu ne doit toucher directement le ciel dans le cadrage initial.
- La composition initiale suit un budget strict : une statue, un petit parvis, un escalier, un chemin, un pont droit et deux cascades.
- La statue, son parvis, le chemin, le virage et le début du pont doivent être lisibles ensemble.
- Les falaises et l’herbe peuvent être densément détaillées, mais l’axe de marche doit toujours rester dégagé.
- Ne jamais remplacer le prefab original par une capture de l’image conceptuelle ou du jeu.

## Validation avant publication

Exécuter `npm run build:decor` puis `npm run check`. Vérifier le spawn en 874 × 402, 1536 × 864 et 1672 × 941, puis déplacer le héros au moins jusqu’à `(32, 22)` sur le pont et `(61, 25)` sur la rive est. Contrôler les erreurs console, la continuité des rambardes et le raccord prefab–pont. Comparer à `art/source/starting-zone-reference-v2.png` avant publication.
