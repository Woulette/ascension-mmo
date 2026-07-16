# Manifeste des vrais assets de décor

L’image de référence n’est jamais chargée par Phaser. Le sanctuaire est assemblé avec des PNG RGBA indépendants, tous dimensionnés sur la grille de 48 px. `npm run validate:assets` contrôle actuellement **88 fichiers de runtime**.

La zone visible reste entièrement modulaire : terrain, statue, parvis, escalier, pont, falaises, cascades et petits accessoires sont chargés et placés séparément. Aucun export de la scène complète ni aucune capture aplatie ne sert de décor.

## Terrain

| Asset | Dimensions | Découpage |
|---|---:|---|
| `sanctuary-terrain.png` | 192 × 192 | 16 tuiles de 48 × 48 : 4 herbes, 4 dalles, 4 bords et 4 coins |
| `paving-grass-overlay.png` | 144 × 144 | Transition dalles/herbe à superposer au sol |
| `paving-moss-overlay.png` | 144 × 144 | Dalles irrégulières et moussues à superposer au sol |

Les quatre tuiles d’herbe proviennent de zones intérieures voisines d’un même panneau source : elles partagent donc la même teinte et évitent les grands carrés de couleurs différentes.

## Architecture principale

- Statue angélique transparente de 864 × 672, toujours séparée du sol.
- Parvis `landing-v3.png` de 288 × 144 et escalier court `stairs-v3.png` de 240 × 96 pour garder une arrivée compacte devant la statue.
- Variante de travail `landing-v2.png` de 288 × 192 conservée dans le kit, mais non utilisée dans la composition actuelle.
- Pont droit v2 en trois pièces de 240 × 144 : `bridge-v2-west.png`, `bridge-v2-middle.png` répétable et `bridge-v2-east.png`.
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

### Modules v2 utilisés par la nouvelle composition

| Assets | Dimensions | Usage |
|---|---:|---|
| `cliff-v2-south-a.png`, `cliff-v2-south-b.png` | 240 × 144 | Bord sud continu, avec alternance légère |
| `cliff-v2-west.png`, `cliff-v2-east.png` | 144 × 240 | Petits raccords latéraux disponibles dans le kit |
| `cliff-v2-corner-nw.png`, `cliff-v2-corner-ne.png`, `cliff-v2-corner-sw.png` | 240 × 240 | Coins organiques disponibles pour les extensions |
| `cliff-v2-waterfall.png` | 336 × 288 | Variante de falaise avec cascade intégrée |
| `cliff-side-left-v2.png`, `cliff-side-right-v2.png` | 288 × 576 | Grandes bordures latérales cohérentes, placées séparément du terrain |

Les deux grands côtés v2 sont des **prefabs modulaires de bordure**, pas une image de la map. Le sol, le bord sud, les cascades, l’architecture et les accessoires restent tous indépendants ; on peut donc modifier la forme logique de l’île et ses collisions sans redessiner une scène complète.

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
| `waterfall.png` | 768 × 384 | 4 frames de 192 × 384 |
| `cloud-mist.png` | 1152 × 144 | 4 frames de 288 × 144 |
| `waterfall-lip.png` | 192 × 192 | Petite chute avec couronnement de pierre |
| `waterfall-splash.png` | 192 × 144 | Gerbe indépendante pour le pied d’une chute |

## Sources et reconstruction

Les planches maîtresses détourées sont conservées dans `art/source/decor`. `npm run build:decor` reconstruit tous les PNG du runtime, notamment les modules historiques provenant de `cliff-edge-atlas-alpha.png` et `sanctuary-detail-atlas-alpha.png`, les modules compacts provenant de `compact-architecture-atlas-alpha.png`, puis le nouveau kit issu de `cliff-edge-atlas-v2-alpha.png` et `side-cliffs-v2-alpha.png`. `art/source` est exclu du déploiement Vercel mais reste versionné sur GitHub.

## Contrat de composition de la zone de départ

Le cadrage initial applique un budget visuel strict : **une statue, un parvis, un escalier court, un chemin vertical, un pont droit et deux cascades**. Le chemin reste dégagé, les fleurs et rochers servent seulement d’accents, et l’essentiel de l’herbe reste vide pour guider naturellement le joueur.

Il est interdit d’y réintroduire les ruines autonomes, les grandes compositions de végétation ou une multiplication d’accessoires. La richesse doit venir de la silhouette continue de l’île, de la statue et des deux cascades, pas du nombre d’objets dispersés.

## Interdiction structurelle

Le validateur échoue si l’ancien `sanctuary-map.png` aplati ou les sprites du héros sont présents dans `public/game`. Le personnage ne sera réintroduit qu’après validation de ce décor.
