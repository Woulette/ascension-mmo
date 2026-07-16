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

- Aucune grande image de carte n’est chargée.
- Terrain : atlas de seize tuiles 48 × 48, avec variantes de sol homogènes et usure rare.
- Architecture, statue, contours de falaise, ruines, rochers, fleurs et végétation : PNG transparents indépendants.
- Cascades en trois pièces et nuages en plusieurs plans : assets séparés avec animation légère côté Phaser.
- Les chunks de 32 × 32 cases sont chargés/déchargés autour de la caméra.
- Le calque de navigation reste indépendant du rendu.
- Zoom de caméra recalculé avec la taille du téléphone.
- La profondeur des objets est affinée à partir de leur pied afin de préparer les futurs passages devant/derrière le héros.
