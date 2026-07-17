# Architecture technique

## Stack

- Next.js 16 et React 19 pour la coque mobile et le HUD.
- Phaser 3 pour le rendu 2D, la caméra, les entrées tactiles et les animations.
- TypeScript strict.
- Vitest pour la grille et le calcul des chemins.

## Séparation importante

- `src/game/core` ne dépend ni du navigateur ni de Phaser.
- `src/game/content` décrit le monde global, les chunks, les collisions et les placements d’objets.
- `src/game/client` assemble et affiche les tuiles et prefabs séparés.
- `src/components/game` contient le canvas et l’écran de rotation.

Le premier jalon utilise une autorité locale. Une passerelle réseau pourra remplacer cette autorité sans modifier les règles de grille.

## Rendu modulaire

- Aucune image complète de carte n’est chargée. Deux grands prefabs portent uniquement les frontières non praticables du sanctuaire et de la rive est ; le gameplay reste construit séparément.
- Terrain : atlas de seize tuiles 48 × 48, avec variantes de sol homogènes et usure rare.
- Parvis, escalier, pont, rive est, rochers, fleurs et végétation : PNG transparents indépendants.
- La zone d’apparition est dessinée par un prefab world-space cohérent ; un masque logique indépendant interdit au joueur de passer sous les falaises et les tuiles runtime ne sont rendues que sur l’île est.
- Nuages en plusieurs plans : silhouettes fixes animées par une dérive légère, sans morphing entre formes différentes.
- Les chunks de 32 × 32 cases sont chargés/déchargés autour de la caméra.
- Le calque de navigation reste indépendant du rendu.
- Le clic/toucher déclenche un pathfinding cardinal puis un déplacement interpolé de 135 ms par case.
- Le corps du pont est sous le joueur et un calque de rambarde avant est au-dessus de lui.
- Zoom de caméra recalculé avec la taille du téléphone.
- La profondeur des objets est affinée à partir de leur pied afin de préparer les futurs passages devant/derrière le héros.
