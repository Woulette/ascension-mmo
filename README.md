# Ascension MMO

Prototype jouable de MMORPG fantasy 2D mobile. Le joueur apparaît dans un sanctuaire céleste, descend du parvis de la statue puis emprunte un pont vers la première zone ouverte.

## Commandes

```bash
npm install
npm run build:decor
npm run dev
npm run validate:assets
npm run typecheck
npm run lint
npm test
npm run build
```

## Jalon actuel : sanctuaire jouable

- prefab world-space original et cohérent regroupant le sol visible, la statue, les falaises et exactement deux cascades, jamais l’image de référence ;
- bordure organique non praticable distincte pour la première île ouverte à l’est ;
- pont original conservé comme objet séparé, avec corps et rambarde avant ;
- monde logique de 80 × 48 cases chargé par chunks de 32 × 32 ;
- collisions et navigation indépendantes du prefab visuel ;
- clic ou toucher pour déplacer le héros, glissement pour déplacer la caméra ;
- pont réellement traversable sur son tablier, avec rambardes bloquantes ;
- rendu vérifié en jeu aux formats 874 × 402, 1536 × 864 et 1672 × 941.

Les décisions artistiques et techniques sont documentées dans `docs/`.
