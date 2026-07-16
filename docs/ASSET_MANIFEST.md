# Manifeste des vrais assets de décor

L’image de référence n’est jamais chargée par Phaser. Le sanctuaire est assemblé avec des PNG RGBA indépendants, tous dimensionnés sur la grille de 48 px. `npm run validate:assets` contrôle actuellement 72 fichiers de runtime.

## Terrain

| Asset | Dimensions | Découpage |
|---|---:|---|
| `sanctuary-terrain.png` | 192 × 192 | 16 tuiles de 48 × 48 : 4 herbes, 4 dalles, 4 bords et 4 coins |
| `paving-grass-overlay.png` | 144 × 144 | Transition dalles/herbe à superposer au sol |
| `paving-moss-overlay.png` | 144 × 144 | Dalles irrégulières et moussues à superposer au sol |

Les quatre tuiles d’herbe proviennent de zones intérieures voisines d’un même panneau source : elles partagent donc la même teinte et évitent les grands carrés de couleurs différentes.

## Architecture principale

- Trois modules d’escalier/landing de 240 × 192.
- Un escalier court de 240 × 144, un parvis compact et deux transitions séparées entre l’île et le pont.
- Trois modules de pont droit de 240 × 144, répétables horizontalement.
- Rambardes, embouts, pilier et pilier à cristal séparés.
- Quatre anciens modules de plateforme-falaise de 240 × 240.
- Statue angélique transparente de 864 × 672.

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

## Ruines modulaires

| Asset | Dimensions |
|---|---:|
| `ruin-column-tall.png` | 144 × 240 |
| `ruin-column-short.png` | 144 × 144 |
| `ruin-wall-star.png` | 192 × 240 |
| `ruin-wall-arches.png` | 240 × 144 |
| `ruin-corner.png` | 240 × 192 |
| `ruin-arch.png`, `ruin-wing.png`, `ruin-shrine.png` | 192 × 192 |

## Nature et petits détails

- Rochers de 1 × 1 à 3 × 3 cases.
- Fleurs, touffe d’herbe, buisson, lierre et petit arbre céleste.
- Blocs sculptés, cristaux, piédestal et rocher flottant.
- Quatre compositions supplémentaires : `vegetation-flower-rock.png` (144 × 96), `vegetation-shrub-flower.png` (144 × 96), `vegetation-rock-ivy.png` (144 × 144) et `vegetation-rubble.png` (96 × 96).

Le build calcule désormais le cadre utile depuis un masque alpha solide avant de redimensionner le RGBA original. Cela supprime les pixels parasites de bordure qui rendaient auparavant les petits rochers, fleurs et touffes anormalement minuscules, sans sacrifier leurs contours transparents.

## Eau et effets

| Asset | Dimensions | Animation/usage |
|---|---:|---|
| `waterfall.png` | 768 × 384 | 4 frames de 192 × 384 |
| `cloud-mist.png` | 1152 × 144 | 4 frames de 288 × 144 |
| `waterfall-lip.png` | 192 × 192 | Petite chute avec couronnement de pierre |
| `waterfall-splash.png` | 192 × 144 | Gerbe indépendante pour le pied d’une chute |

## Sources et reconstruction

Les planches maîtresses détourées sont conservées dans `art/source/decor`. `npm run build:decor` reconstruit tous les PNG du runtime, dont les 32 modules provenant de `cliff-edge-atlas-alpha.png` et `sanctuary-detail-atlas-alpha.png`, puis les quatre modules compacts provenant de `compact-architecture-atlas-alpha.png`. `art/source` est exclu du déploiement Vercel mais reste versionné sur GitHub.

## Interdiction structurelle

Le validateur échoue si l’ancien `sanctuary-map.png` aplati ou les sprites du héros sont présents dans `public/game`. Le personnage ne sera réintroduit qu’après validation de ce décor.
