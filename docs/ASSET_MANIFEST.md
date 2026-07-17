# Manifeste des vrais assets de décor

Les images de référence ne sont jamais chargées par Phaser. Le sanctuaire utilise des tuiles et des PNG RGBA alignés sur la grille de 48 px. `npm run validate:assets` contrôle actuellement **92 fichiers de runtime**.

La composition est hybride : deux macro-prefabs originaux portent uniquement les frontières entièrement non praticables (le sanctuaire puis la rive est), tandis que le sol jouable, le chemin, le parvis, l’escalier, le pont et les accessoires restent indépendants. Aucune capture aplatie de la scène complète ne sert de décor.

## Terrain

| Asset | Dimensions | Découpage |
|---|---:|---|
| `sanctuary-terrain.png` | 192 × 192 | 16 tuiles de 48 × 48 : 4 herbes, 4 dalles, 4 bords et 4 coins |
| `paving-grass-overlay.png` | 144 × 144 | Transition dalles/herbe à superposer au sol |
| `paving-moss-overlay.png` | 144 × 144 | Dalles irrégulières et moussues à superposer au sol |

Les quatre tuiles d’herbe proviennent de zones intérieures voisines d’un même panneau source : elles partagent donc la même teinte et évitent les grands carrés de couleurs différentes.

## Architecture principale

- `sanctuary-massif.png` : 1536 × 1056, soit 32 × 22 cases. Le fichier source détouré n’est ni étiré ni fusionné au terrain praticable.
- `east-island-rim.png` : 1536 × 1056, soit 32 × 22 cases. Il ne contient que le contour organique de l’île ouverte et son ancrage de pont ; son vaste intérieur reste transparent pour recevoir les vraies tuiles.
- L’ancienne statue angélique indépendante de 864 × 672 reste disponible dans le kit pour d’autres compositions.
- Parvis `landing-v3.png` de 288 × 144 et escalier court `stairs-v3.png` de 240 × 96 pour garder une arrivée compacte devant la statue.
- Variante de travail `landing-v2.png` de 288 × 192 conservée dans le kit, mais non utilisée dans la composition actuelle.
- Pont droit v2 en trois pièces de 240 × 144 : `bridge-v2-west.png`, `bridge-v2-middle.png` répétable et `bridge-v2-east.png`.
- Les sections actives milieu/est possèdent un calque `*-front.png` transparent qui dessine la rambarde basse devant le joueur, sans rendre le reste du pont non praticable.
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

Les modules v2 restent disponibles pour les extensions. Le massif actuel remplace leur empilement dans le seul cadrage d’apparition, où il garantit une silhouette organique et une échelle homogène.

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

Les planches maîtresses détourées sont conservées dans `art/source/decor`. `npm run build:decor` reconstruit tous les PNG du runtime et ajoute les deux contours sans les déformer. Les paires `sanctuary-massif-{chroma,alpha}.png` et `east-island-rim-{chroma,alpha}.png` conservent les générations originales et leurs versions détourées. `art/source` est exclu du déploiement mais reste versionné sur GitHub.

## Contrat de composition de la zone de départ

Le cadrage initial applique un budget visuel strict : **une statue, un parvis, un escalier court, un chemin vertical, un pont droit et deux cascades**. Le massif fournit la richesse des bords ; le centre conserve de grandes respirations et un axe de marche dégagé.

Il est interdit d’y réintroduire les ruines autonomes, les grandes compositions de végétation ou une multiplication d’accessoires. La richesse doit venir de la silhouette continue de l’île, de la statue et des deux cascades, pas du nombre d’objets dispersés.

## Interdiction structurelle

Le validateur échoue si l’ancien `sanctuary-map.png` aplati ou les sprites du héros sont présents dans `public/game`. Le personnage ne sera réintroduit qu’après validation de ce décor.
