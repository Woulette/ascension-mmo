# Règles du premier jalon

- Un repère angélique temporaire apparaît devant la statue, case `(20, 15)`, en attendant le sprite définitif du héros.
- Le joueur touche une case praticable pour s’y rendre.
- Le trajet est calculé sur quatre directions, sans diagonale.
- Le déplacement reste logique case par case, avec une interpolation visuelle de 135 ms par pas.
- La statue, les falaises, le vide, la végétation dense et les rambardes sont bloquants.
- Le tablier du pont est praticable ; il n’existe aucun passage sous le pont.
- La première sortie vers la zone ouverte se trouve en `(61, 25)`.
- La caméra suit le héros et conserve le pixel art sans l’étirer.

Cette logique locale est volontairement indépendante de Phaser afin de pouvoir devenir plus tard autoritaire côté serveur.

Le repère actuel sert à tester le trajet réel, les collisions, la caméra et l’occultation par les rambardes. Il ne remplace pas le futur personnage animé.
