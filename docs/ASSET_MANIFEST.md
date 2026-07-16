# Manifeste des vrais assets de décor

L’image de référence n’est jamais chargée par Phaser. Le sanctuaire est assemblé avec les fichiers ci-dessous.

## Terrain

| Asset | Dimensions | Découpage |
|---|---:|---|
| `sanctuary-terrain.png` | 192 × 192 | 16 tuiles de 48 × 48 : herbe, dalles, bords et coins |

## Architecture

- Trois modules d’escalier/landing de 240 × 192.
- Trois modules de pont droit de 240 × 144, répétables horizontalement.
- Rambardes, embouts, pilier et pilier à cristal séparés.
- Quatre modules de falaise de 240 × 240.
- Statue angélique transparente de 864 × 672.

## Nature

- Rochers de 1 × 1 à 3 × 3 cases.
- Fleurs, touffe d’herbe, buisson, lierre et petit arbre céleste.
- Blocs sculptés, cristaux, piédestal et rocher flottant.

## Effets

| Asset | Dimensions | Animation |
|---|---:|---|
| `waterfall.png` | 768 × 384 | 4 frames de 192 × 384 |
| `cloud-mist.png` | 1152 × 144 | 4 frames de 288 × 144 |

## Sources

Les planches maîtresses détourées sont conservées dans `art/source/decor`. `npm run build:decor` reconstruit tous les PNG du runtime. `art/source` est exclu du déploiement Vercel mais reste versionné sur GitHub.

## Interdiction structurelle

Le validateur échoue si l’ancien `sanctuary-map.png` aplati ou les sprites du héros sont présents dans `public/game`. Le personnage ne sera réintroduit qu’après validation de ce décor.
