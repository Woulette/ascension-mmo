# Ascension MMO

Première tranche jouable d’un MMORPG fantasy 2D mobile. Le héros, un jeune ange aux pouvoirs endormis, apparaît dans un sanctuaire céleste avant de rejoindre le monde ouvert et de refermer les failles qui menacent la Terre.

## Commandes

```bash
npm install
npm run dev
npm run validate:assets
npm run typecheck
npm run lint
npm test
npm run build
```

## Jalon actuel

- vraie carte de départ sans HUD ni personnage incrustés ;
- héros séparé, quatre directions et six frames de marche ;
- déplacement tactile au clic, case par case ;
- cheminement cardinal et collisions indépendantes du rendu ;
- caméra mobile paysage et HUD sans joystick ;
- sortie provisoire au bout du pont droit.

Les décisions artistiques et techniques sont documentées dans `docs/`.
