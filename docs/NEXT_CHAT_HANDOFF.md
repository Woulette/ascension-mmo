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
- Décor obligatoire en tuiles, prefabs et effets séparés.
- Le héros est un jeune ange en forme presque humaine ; ses transformations réveillent les pouvoirs de sa race.
- Objectif global : refermer les failles qui déstabilisent la Terre.

## État du décor — sanctuaire jouable vérifié

- Next.js 16, React 19, Phaser 3 et Vitest.
- Atlas terrain de seize tuiles 48 × 48.
- 92 assets runtime validés.
- `sanctuary-massif.png` réunit uniquement la frontière non praticable : statue, façade, falaises organiques, végétation de bord et exactement deux cascades.
- Le sol en tuiles déborde derrière le massif pour remplir son ouverture sans coutures ; les collisions restent limitées à l’intérieur sûr.
- Parvis `landing-v3`, escalier `stairs-v3`, chemin vertical lisible et pont v2 à raccord carré.
- Corps du pont sous le joueur, calques de rambarde avant au-dessus ; seule la rangée centrale du tablier est praticable.
- `east-island-rim.png` donne à la rive est un contour organique continu, avec une ouverture de pont, un centre en vraies tuiles et une sortie en `(61, 25)`.
- Repère angélique temporaire déplaçable au clic/toucher ; caméra suiveuse après le premier déplacement.
- Nuages en plusieurs plans, sans changement brutal de silhouette.
- Monde logique 80 × 48, chunks 32 × 32.
- Apparition `(20, 15)`, première sortie `(61, 25)`.
- Le fond aplati et les sprites du héros ont été retirés de `public/game`.
- Le sol jouable, le pont, les collisions et la rive ouverte restent indépendants du macro-prefab ; la scène complète n’est jamais exportée en image.

## Critères visuels à ne pas reperdre

- La cible actuelle est `art/source/starting-zone-reference-v2.png` ; elle sert uniquement de direction artistique.
- Aucun grand rectangle d’herbe nu ne doit toucher directement le ciel dans le cadrage initial.
- La composition initiale suit un budget strict : une statue, un petit parvis, un escalier, un chemin, un pont droit et deux cascades.
- La statue, son parvis, le chemin, le virage et le début du pont doivent être lisibles ensemble.
- Quelques rochers et fleurs simples se concentrent près des bords ; de grandes zones d’herbe restent calmes et l’axe de marche reste dégagé.
- Ne placer aucune ruine autonome ni composition de végétation préassemblée dans cette zone, même si ces assets restent disponibles pour les régions futures.
- Ne jamais remplacer les modules par une capture complète de la scène.

## Validation avant publication

Exécuter `npm run build:decor` puis `npm run check`. Vérifier le spawn en 874 × 402, 1536 × 864 et 1672 × 941, puis déplacer le repère au moins jusqu’à `(32, 22)` sur le pont et `(61, 25)` sur la rive est. Contrôler les erreurs console, la continuité des rambardes et l’absence de ciel entre le massif et le terrain. Comparer à `art/source/starting-zone-reference-v2.png` avant publication.
