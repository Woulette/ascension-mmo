# Bible artistique — Ascension MMO

## Direction validée

- MMORPG fantasy 2D en pixel art chibi, paysage mobile.
- Vue trois-quarts uniquement graphique : toute la logique reste sur une grille orthogonale.
- Formes lisibles, contours foncés, grands groupes de pixels et nombre limité de nuances.
- Le personnage et le décor doivent partager la même densité de pixels.
- L’image de référence de la zone de départ se trouve dans `art/source/starting-zone-reference.jpeg`.

## Échelle de production

- Case logique : 48 × 48 px.
- Chunks du monde : 32 × 32 cases, chargés autour de la caméra.
- Statue : grand objet transparent de 18 × 14 cases, jamais fusionné au sol.
- Le personnage sera produit seulement après validation du décor.
- Aucun lissage lors de l’affichage ou du redimensionnement.

## Sanctuaire céleste

- Statue angélique monumentale adossée à la falaise au nord.
- Plateau isolé, nuages, cascades, pierre claire, végétation verte et fleurs bleu-blanc.
- Un seul axe de sortie : chemin vertical, virage à 90°, pont horizontal.
- Le cadrage de départ contient une seule structure dominante : statue, petit parvis, escalier court, chemin, pont et exactement deux cascades.
- Les éléments bloquants doivent être visuellement évidents.
- La grande île doit avoir un contour organique et continu, jamais une plaque rectangulaire entourée d’îlots carrés.
- Les détails se limitent à quelques amas asymétriques près des bords ; de larges espaces d’herbe calmes et le chemin central dégagé guident le regard.
- Aucune arche, colonne, aile sculptée, ruine autonome ou composition préassemblée de végétation dans la zone d’apparition.
- Les cascades sont intégrées à un module de falaise avec lèvre et écume lisibles ; ne jamais superposer une seconde gerbe flottante au même endroit.
- Le ciel utilise un dégradé, des bancs de nuages modulaires et quelques îlots lointains, sans image de fond aplatie.
- Même les grandes bordures latérales restent des prefabs transparents séparés du terrain, des cascades et de l’architecture : la map n’est jamais une illustration unique.

## Interdits

- Aucun joystick ou pavé directionnel.
- Aucun pont diagonal.
- Aucun rendu 3D ou fausse grille isométrique en losanges.
- Aucune capture ou illustration complète utilisée comme fond de niveau.
- Aucun détail réaliste incompatible avec le héros chibi.
- Aucune ressemblance directe avec Dragon Ball, Dofus, NosTale ou Solo Leveling.
