# Règles du premier jalon

- Le futur héros apparaîtra devant la statue, case `(20, 15)`.
- Le joueur touche une case praticable pour s’y rendre.
- Le trajet est calculé sur quatre directions, sans diagonale.
- Le déplacement reste logique case par case, avec une interpolation visuelle de 150 ms par pas.
- La statue, les falaises, le vide, la végétation dense et les rambardes sont bloquants.
- Le tablier du pont est praticable ; il n’existe aucun passage sous le pont.
- La première sortie vers la zone ouverte se trouve en `(61, 25)`.
- La caméra suit le héros et conserve le pixel art sans l’étirer.

Cette logique locale est volontairement indépendante de Phaser afin de pouvoir devenir plus tard autoritaire côté serveur.

Le jalon actuel n’affiche volontairement aucun personnage : il sert à valider le vrai décor modulaire et les raccords du monde ouvert.
