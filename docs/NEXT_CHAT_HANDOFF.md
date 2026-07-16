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

## État du décor — passe 2

- Next.js 16, React 19, Phaser 3 et Vitest.
- Atlas terrain de seize tuiles 48 × 48.
- 72 assets runtime séparés : statue, architecture, falaises raccordables, ruines, végétation, cascades et nuages.
- Le plateau principal forme une île irrégulière bordée de modules de falaise continus ; les anciens `cliff-platform-*` servent uniquement aux îlots éloignés.
- Terrasse réduite, chemin vertical lisible, virage à l’est et pont droit limité à trois modules.
- Nuages en plusieurs plans et cascades ancrées dans le contour, jamais flottantes au milieu du ciel.
- Monde logique 80 × 48, chunks 32 × 32.
- Apparition future `(20, 15)`, première sortie `(61, 25)`.
- Aperçu tactile déplaçable pour valider le décor avant de produire le personnage.
- Le fond aplati et les sprites du héros ont été retirés de `public/game`.

## Critères visuels à ne pas reperdre

- La référence reste `art/source/starting-zone-reference.jpeg` ; elle sert uniquement de direction artistique.
- Aucun grand rectangle d’herbe nu ne doit toucher directement le ciel dans le cadrage initial.
- La statue, son petit parvis, le chemin, le virage et le début du pont doivent être lisibles ensemble.
- La végétation se concentre en amas asymétriques près des falaises et ruines ; l’axe de marche reste dégagé.
- Ne jamais remplacer les modules par une capture complète de la scène.

## Validation avant publication

Exécuter `npm run build:decor` puis `npm run check`. Vérifier en paysage que le sanctuaire est bien assemblé à partir des petits assets, que les cascades bougent et que le glissement de caméra révèle la continuité vers l’est. Ne commencer le héros qu’après validation du décor par l’utilisateur.
