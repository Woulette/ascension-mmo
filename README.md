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

- terrain praticable composé de vraies tuiles 48 × 48, jamais d’une capture de la map ;
- massif non praticable original regroupant la statue, la façade, les falaises et exactement deux cascades ;
- bordure organique non praticable distincte pour la première île ouverte à l’est ;
- parvis, escalier, chemin, pont, rive est et accessoires conservés comme objets/tuiles indépendants ;
- monde logique de 80 × 48 cases chargé par chunks de 32 × 32 ;
- collisions et navigation indépendantes du rendu ;
- clic ou toucher pour déplacer le repère de navigation, glissement pour déplacer la caméra ;
- pont réellement traversable sur son tablier, avec rambardes bloquantes ;
- rendu vérifié en jeu aux formats 874 × 402, 1536 × 864 et 1672 × 941.

Les décisions artistiques et techniques sont documentées dans `docs/`.
