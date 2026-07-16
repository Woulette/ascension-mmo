# Relais — Ascension MMO

Dernière mise à jour : 16 juillet 2026.

## Périmètre strict

- Dépôt cible : `Woulette/ascension-mmo`.
- Ne jamais modifier VoidSector, Chroniques de Solenne ou `Nouveau-jeu-avec-gpt`.
- Le dépôt est le vrai nouveau jeu ; `Nouveau-jeu-avec-gpt` reste uniquement un laboratoire séparé.

## Direction validée

- MMORPG 2D mobile en paysage.
- Déplacement au clic, case par case, sans joystick.
- Zone d’apparition isolée devant une statue angélique monumentale.
- Chemin unique, virage droit et pont horizontal.
- L’image conceptuelle ne doit jamais être utilisée comme fond de niveau.
- Décor obligatoire en tuiles, prefabs et effets séparés.
- Le héros est un jeune ange en forme presque humaine ; ses transformations réveillent les pouvoirs de sa race.
- Objectif global : refermer les failles qui déstabilisent la Terre.

## État du décor — passe 3 cohérente

- Next.js 16, React 19, Phaser 3 et Vitest.
- Atlas terrain de seize tuiles 48 × 48.
- 88 assets runtime séparés et validés : statue, architecture, falaises raccordables, ruines en réserve, végétation, cascades et nuages.
- Le plateau principal forme une île irrégulière bordée par `cliff-side-left-v2`, `cliff-side-right-v2` et les bords sud v2 ; les anciens `cliff-platform-*` restent réservés aux îlots éloignés.
- Parvis `landing-v3`, escalier court `stairs-v3`, chemin vertical lisible, virage à l’est et pont v2 assemblé avec ses modules ouest/milieu/est.
- Nuages en plusieurs plans et cascades ancrées dans le contour, jamais flottantes au milieu du ciel.
- Monde logique 80 × 48, chunks 32 × 32.
- Apparition future `(20, 15)`, première sortie `(61, 25)`.
- Aperçu tactile déplaçable pour valider le décor avant de produire le personnage.
- Le fond aplati et les sprites du héros ont été retirés de `public/game`.
- Les grandes bordures latérales sont elles-mêmes des prefabs transparents séparés : la scène n’est jamais exportée en une seule image.

## Critères visuels à ne pas reperdre

- La référence reste `art/source/starting-zone-reference.jpeg` ; elle sert uniquement de direction artistique.
- Aucun grand rectangle d’herbe nu ne doit toucher directement le ciel dans le cadrage initial.
- La composition initiale suit un budget strict : une statue, un petit parvis, un escalier, un chemin, un pont droit et deux cascades.
- La statue, son parvis, le chemin, le virage et le début du pont doivent être lisibles ensemble.
- Quelques rochers et fleurs simples se concentrent près des bords ; de grandes zones d’herbe restent calmes et l’axe de marche reste dégagé.
- Ne placer aucune ruine autonome ni composition de végétation préassemblée dans cette zone, même si ces assets restent disponibles pour les régions futures.
- Ne jamais remplacer les modules par une capture complète de la scène.

## Validation avant publication

Exécuter `npm run build:decor` puis `npm run check`. Vérifier en paysage et aux largeurs mobiles que le sanctuaire est bien assemblé à partir des modules séparés, que les deux cascades sont correctement ancrées, que les espaces calmes restent lisibles et que le glissement de caméra révèle la continuité vers l’est. Comparer le cadrage à `art/source/starting-zone-reference.jpeg` avant publication. Ne commencer le héros qu’après validation du décor par l’utilisateur.
