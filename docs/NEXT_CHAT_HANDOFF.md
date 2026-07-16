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

## Jalon décor implémenté localement

- Next.js 16, React 19, Phaser 3 et Vitest.
- Atlas terrain de seize tuiles 48 × 48.
- Statue, escaliers, pont, falaises, piliers, rochers, fleurs et végétation séparés.
- Cascades et brume animées séparément.
- Monde logique 80 × 48, chunks 32 × 32.
- Apparition future `(20, 15)`, première sortie `(64, 23)`.
- Aperçu tactile déplaçable pour valider le décor avant de produire le personnage.
- Le fond aplati et les sprites du héros ont été retirés de `public/game`.

## Validation avant publication

Exécuter `npm run build:decor` puis `npm run check`. Vérifier en paysage que le sanctuaire est bien assemblé à partir des petits assets, que les cascades bougent et que le glissement de caméra révèle la continuité vers l’est. Ne commencer le héros qu’après validation du décor par l’utilisateur.
