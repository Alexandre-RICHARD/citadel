# Satisfactory

[Citadel](../../README.md) › Satisfactory

Outils pour le jeu *Satisfactory*, sur la route `/satisfactory`, publique. Les pages des machines et d'exploration sont réalisées ; les idées et les endpoints à exploiter sont dans le [todo](../todo/todo.md#9-satisfactory).

## Sommaire

1. [Fonctionnement](#1-fonctionnement)
2. [Code](#2-code)
3. [Lancer](#3-lancer)

## 1. Fonctionnement

- **Source** : le serveur web du mod Ficsit Remote Monitoring (FRM), qui tourne avec la partie, sur `http://localhost:8080`. La page l'appelle directement depuis le navigateur, sans passer par l'API de Citadel : elle ne marche que sur le PC où le jeu tourne.
- **Navigation** : le menu latéral du design system (`SideNavigation`), collé au bord gauche : le logo, les outils (homepage, recipes, calculator, machines, exploration) en haut ; settings, le choix clair / sombre et le retour à la Citadel en bas. Déplié par défaut, il se replie en colonne d'icônes qui s'ouvre au survol (choix retenu dans le navigateur, clé `citadel:satisfactory:navigation`) et passe derrière un bouton menu sous 768 px. Les pages homepage, recipes, calculator et settings sont provisoires.
- **Machines** (`/satisfactory/frm/all-machines`) : extracteurs, usines et générateurs relus toutes les 5 s, puits AWESOME (ressources et exploration) toutes les 30 s. Tableau trié par efficacité croissante (nom, surcadençage, efficacité, consommation, production, coordonnées), filtre « Uniquement les non efficient », brûleurs de biomasse du HUB ignorables (retirés aussi de la moyenne), moyenne d'efficacité, points restants avant le prochain coupon. Un clic sur des coordonnées pose un ping dans le jeu (`createPing`).
- **Exploration** (`/satisfactory/exploration`) : ce qu'il y a à ramasser autour du joueur, vu à la première personne, au-dessus d'un plan quadrillé (sans relief ni carte). La vue suit la position, le cap et l'inclinaison lus dans le jeu, lissés entre deux lectures, et couvre 90° en largeur comme le jeu par défaut.
  - Neuf catégories, les 2 objets les plus proches de chacune, à 1 km au plus : disques durs (capsules non pillées, avec ce qu'il faut pour les ouvrir), sphères de Mercer, somersloops, électrolimaces, restes d'aliens, cassettes, objets au sol, cueillette (noix, baies, champignons), ennemis (sangliers, cracheurs, dardeuses, écloseurs et crabes, reconnus à leur nom de classe ; les autres créatures sont écartées). Les cadeaux FICSMAS et les buissons déjà cueillis sont écartés. En haut, le nombre d'objets de chaque catégorie dans ce rayon.
  - Un viseur marque le centre du regard. Un trait relie chaque objet au plan ; son étiquette donne la distance et, à partir de 5 m, l'écart de hauteur. Les objets qui se cacheraient l'un l'autre sont empilés. Son opacité baisse de 10 % tous les 100 m à partir de 100 m, jusqu'à 10 % à 1 km ; un survol la rétablit. Hors de la vue, l'objet est au bord de l'écran, en plus petit, avec l'angle dont se tourner : sur les côtés juste hors de la vue, puis de plus en plus bas, jusqu'au milieu du bas pour ce qui est derrière. En face mais trop haut ou trop bas, il est au bord du haut ou du bas, avec l'écart de hauteur.
  - Un clic ignore l'objet, et le suivant prend sa place ; les objets ignorés sont retenus dans le navigateur (clé `citadel:satisfactory:ignoredCollectibles`), et se réaffichent un par un ou tous à la fois.
  - Deux délais de mise à jour se règlent sur la page, retenus dans le navigateur (clé `citadel:satisfactory:explorationDelays`) : la position du joueur (25 ms à 2 s, 200 ms par défaut), et les objets et ennemis (1 à 30 s, 3 par défaut).
  - Le jeu ne donne les objets au sol qu'à environ 600 m autour du joueur ; les capsules et les cassettes sont connues de plus loin. À plusieurs, la vue est celle du premier joueur connecté.
- Serveur de jeu injoignable : la page des machines reste affichée, tableau vide, sans message ; celle d'exploration le dit et réessaie seule.

## 2. Code

- Front : `apps/client/src/projects/satisfactory/` ; `api/` (un hook par lecture de FRM, intervalles dans `dictionaries/loopRequestDelay.ts`), `pages/`, `helper/` (coût des paliers de coupons, machines affichables, projection de la vue d'exploration dans `exploration/`), `enums/gameClassNames.enum.ts` (noms de classes du jeu).
- Specs : `packages/specs/src/projects/satisfactory/` décrit les réponses de FRM utilisées (`getExtractor`, `getFactory`, `getGenerators`, `getResourceSink`, `getExplorationSink`, `getPlayer`, `getItemPickups`, `getDropPod`, `getUnlockItems`, `getCreatures`). Aucun code serveur.

## 3. Lancer

Inclus dans Citadel : voir [Lancer en local](../../README.md#2-lancer-en-local), puis http://localhost:3001/satisfactory. Pour les pages des machines et d'exploration : une partie lancée avec le mod FRM et son serveur web actif. Les scénarios end-to-end sont M5, M6 et M9 des [scénarios](../e2e/scenarios.md).
