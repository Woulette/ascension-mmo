# Manifeste des vrais assets de décor

Les images de référence ne sont jamais chargées par Phaser. Le sanctuaire utilise des PNG RGBA world-space et une grille logique indépendante de 48 px. `npm run validate:assets` contrôle actuellement **96 fichiers de runtime**.

La composition est hybride : un prefab original cohérent porte tout le rendu visible de la zone d’apparition, tandis que le pont, le héros, la navigation et les collisions restent indépendants. La rive est garde son contour séparé et son intérieur en tuiles. Aucune capture aplatie de la scène de référence ne sert de décor.

## Terrain

| Asset | Dimensions | Découpage |
|---|---:|---|
| `sanctuary-terrain.png` | 192 × 192 | 16 tuiles de 48 × 48 : 4 herbes, 4 dalles, 4 bords et 4 coins |
| `paving-grass-overlay.png` | 144 × 144 | Transition dalles/herbe à superposer au sol |
| `paving-moss-overlay.png` | 144 × 144 | Dalles irrégulières et moussues à superposer au sol |

Les quatre tuiles d’herbe proviennent de zones intérieures voisines d’un même panneau source : elles partagent donc la même teinte et évitent les grands carrés de couleurs différentes.

## Architecture principale

- `sanctuary-scene-v2.png` : 1536 × 1024. Prefab original complet de la zone d’apparition, détouré et placé en world-space ; sa navigation n’est jamais déduite de ses pixels.
- `sanctuary-massif.png` : ancien prefab de frontière 1536 × 1056 conservé dans le kit, mais non chargé par la composition actuelle.
- `east-island-rim.png` : 1536 × 1056, soit 32 × 22 cases. Il ne contient que le contour organique de l’île ouverte et son ancrage de pont ; son vaste intérieur reste transparent pour recevoir les vraies tuiles.
- L’ancienne statue angélique indépendante de 864 × 672 reste disponible dans le kit pour d’autres compositions.
- `sky-bridge-v3.png` : pont droit continu de 1200 × 384 avec tablier et arches, sans raccord répété visible.
- `sky-bridge-v3-front.png` : calque d’occlusion de 1200 × 384 dessiné devant le joueur.
- `public/game/characters/hero/idle.png` : héros original de 96 × 96 remplaçant l’ancien marqueur de navigation.
- Les anciens escaliers, landings, ponts, transitions, rambardes et piliers restent disponibles comme modules indépendants pour les zones futures.
- Quatre anciens modules de plateforme-falaise de 240 × 240 sont réservés aux îlots éloignés ; ils ne structurent plus la zone de départ.

## Kit complet de bordure de falaise

Les 16 cellules de `cliff-edge-atlas-alpha.png` sont exportées dans `public/game/decor/structures` selon cet ordre stable :

| Assets | Dimensions | Usage |
|---|---:|---|
| `cliff-edge-south-a.png`, `cliff-edge-south-b.png` | 240 × 240 | Bords droits avec deux variations |
| `cliff-edge-west-a.png`, `cliff-edge-east-a.png` | 240 × 240 | Bords latéraux |
| `cliff-corner-nw.png`, `cliff-corner-ne.png`, `cliff-corner-sw.png`, `cliff-corner-se.png` | 240 × 240 | Coins extérieurs |
| `cliff-inner-nw.png`, `cliff-inner-ne.png`, `cliff-inner-sw.png`, `cliff-inner-se.png` | 240 × 240 | Coins rentrants |
| `cliff-waterfall.png` | 240 × 288 | Falaise et chute d’eau intégrée |
| `cliff-ivy.png` | 240 × 240 | Falaise couverte de lierre |
| `cliff-rubble.png` | 240 × 240 | Transition vers un éboulis |
| `cliff-ruin.png` | 240 × 240 | Transition vers dallage et ruine |

### Modules v2 disponibles

| Assets | Dimensions | Usage |
|---|---:|---|
| `cliff-v2-south-a.png`, `cliff-v2-south-b.png` | 240 × 144 | Bord sud continu, avec alternance légère |
| `cliff-v2-west.png`, `cliff-v2-east.png` | 144 × 240 | Petits raccords latéraux disponibles dans le kit |
| `cliff-v2-corner-nw.png`, `cliff-v2-corner-ne.png`, `cliff-v2-corner-sw.png` | 240 × 240 | Coins organiques disponibles pour les extensions |
| `cliff-v2-waterfall.png` | 336 × 288 | Variante de falaise avec cascade intégrée |
| `cliff-side-left-v2.png`, `cliff-side-right-v2.png` | 288 × 576 | Grandes bordures latérales cohérentes, placées séparément du terrain |

Les modules v2 restent disponibles pour les extensions. Le prefab `sanctuary-scene-v2` remplace leur empilement dans le cadrage d’apparition, où il garantit une silhouette organique et une échelle homogène.

## Ruines modulaires

| Asset | Dimensions |
|---|---:|
| `ruin-column-tall.png` | 144 × 240 |
| `ruin-column-short.png` | 144 × 144 |
| `ruin-wall-star.png` | 192 × 240 |
| `ruin-wall-arches.png` | 240 × 144 |
| `ruin-corner.png` | 240 × 192 |
| `ruin-arch.png`, `ruin-wing.png`, `ruin-shrine.png` | 192 × 192 |

Ces assets restent dans la bibliothèque pour des zones futures. La zone de départ n’en place aucun : ni arche, ni colonne isolée, ni mur sculpté, afin de préserver la hiérarchie visuelle de la statue.

## Nature et petits détails

- Rochers de 1 × 1 à 3 × 3 cases.
- Fleurs, touffe d’herbe, buisson, lierre et petit arbre céleste.
- Blocs sculptés, cristaux, piédestal et rocher flottant.
- Quatre compositions supplémentaires : `vegetation-flower-rock.png` (144 × 96), `vegetation-shrub-flower.png` (144 × 96), `vegetation-rock-ivy.png` (144 × 144) et `vegetation-rubble.png` (96 × 96).

Les quatre compositions de végétation sont également réservées aux zones futures. Dans le cadrage de départ, seuls quelques rochers et fleurs simples sont posés près des bords ; de larges surfaces d’herbe restent volontairement calmes.

Le build calcule désormais le cadre utile depuis un masque alpha solide avant de redimensionner le RGBA original. Cela supprime les pixels parasites de bordure qui rendaient auparavant les petits rochers, fleurs et touffes anormalement minuscules, sans sacrifier leurs contours transparents.

## Eau et effets

| Asset | Dimensions | Animation/usage |
|---|---:|---|
| `waterfall.png` | 768 × 384 | 4 frames de 192 × 384 disponibles pour les zones futures |
| `cloud-mist.png` | 1152 × 144 | 4 silhouettes de 288 × 144, dérive douce sans morphing |
| `waterfall-lip.png` | 192 × 192 | Petite chute avec couronnement de pierre |
| `waterfall-splash.png` | 192 × 144 | Gerbe indépendante pour le pied d’une chute |

## Sources et reconstruction

Les planches maîtresses détourées sont conservées dans `art/source/decor`. `npm run build:decor` reconstruit tous les PNG du runtime. Les paires `sanctuary-scene-v2-{chroma,alpha}.png`, `sky-bridge-v3-{chroma,alpha}.png` et `hero-idle-{chroma,alpha}.png` conservent les générations originales et leurs versions détourées. `art/source` est exclu du déploiement mais reste versionné sur GitHub.

## Contrat de composition de la zone de départ

Le cadrage initial applique un budget visuel strict : **une statue, un parvis, un escalier court, un chemin vertical, un pont droit et deux cascades**. Le prefab fournit la richesse des bords ; son axe de marche reste dégagé.

Il est interdit d’y réintroduire les ruines autonomes, les grandes compositions de végétation ou une multiplication d’accessoires. La richesse doit venir de la silhouette continue de l’île, de la statue et des deux cascades, pas du nombre d’objets dispersés.

## Interdiction structurelle

Le validateur échoue si l’ancien `sanctuary-map.png` aplati ou les anciens sprites temporaires `walk-*` sont présents dans `public/game`. Le héros original actuel est explicitement validé comme asset de runtime séparé.
