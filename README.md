# Ascension MMO

Prototype de décor modulaire pour un MMORPG fantasy 2D mobile. Le futur héros, un jeune ange aux pouvoirs endormis, apparaîtra dans ce sanctuaire avant de rejoindre le monde ouvert et de refermer les failles qui menacent la Terre.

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

## Jalon actuel : décor avant personnage

- aucune grande image de carte n’est affichée dans le jeu ;
- terrain composé de tuiles 48 × 48 ;
- statue, pont, escaliers, falaises, végétation et cascades séparés ;
- monde logique de 80 × 48 cases chargé par chunks de 32 × 32 ;
- collisions et navigation indépendantes des pixels ;
- aperçu mobile en paysage, déplaçable au glissement, sans joystick.

Les décisions artistiques et techniques sont documentées dans `docs/`.
