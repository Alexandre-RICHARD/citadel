# Satisfactory

[Citadel](../../README.md) › Satisfactory

Outils pour le jeu *Satisfactory*, sur la route `/satisfactory`, publique. Les pages des machines, d'exploration et d'optimisation sont réalisées ; les idées et les endpoints à exploiter sont dans le [todo](../todo/todo.md#9-satisfactory).

## Sommaire

1. [Fonctionnement](#1-fonctionnement)
2. [Code](#2-code)
3. [Lancer](#3-lancer)

## 1. Fonctionnement

- **Source** : le serveur web du mod Ficsit Remote Monitoring (FRM), qui tourne avec la partie, sur `http://localhost:8080`. La page l'appelle directement depuis le navigateur, sans passer par l'API de Citadel : elle ne marche que sur le PC où le jeu tourne. En prod aussi : la Content-Security-Policy du [Caddyfile](../../infra/Caddyfile) autorise cette adresse, et Chrome ou Edge peuvent demander la permission d'accéder au réseau local.
- **Navigation** : le menu latéral du design system (`SideNavigation`), collé au bord gauche : le logo, les outils (homepage, recipes, calculator, machines, exploration, optimisation) en haut ; settings, le choix clair / sombre et le retour à la Citadel en bas. Déplié par défaut, il se replie en colonne d'icônes qui s'ouvre au survol (choix retenu dans le navigateur, clé `citadel:satisfactory:navigation`) et passe derrière un bouton menu sous 768 px. Les pages homepage, recipes, calculator et settings sont provisoires.
- **Machines** (`/satisfactory/frm/all-machines`) : extracteurs, usines et générateurs relus toutes les 5 s, puits AWESOME (ressources et exploration) toutes les 30 s. Tableau trié par efficacité croissante (nom, surcadençage, efficacité, consommation, production, coordonnées), filtre « Uniquement les non efficient », brûleurs de biomasse du HUB ignorables (retirés aussi de la moyenne), moyenne d'efficacité, points restants avant le prochain coupon. Un clic sur des coordonnées pose un ping dans le jeu (`createPing`).
- **Exploration** (`/satisfactory/exploration`) : ce qu'il y a à ramasser autour du joueur, vu à la première personne, au-dessus d'un plan quadrillé (sans relief ni carte). La vue suit la position, le cap et l'inclinaison lus dans le jeu, lissés entre deux lectures, et couvre 90° en largeur comme le jeu par défaut.
  - Neuf catégories, les 2 objets les plus proches de chacune, à 1 km au plus : disques durs (capsules non pillées, avec ce qu'il faut pour les ouvrir), sphères de Mercer, somersloops, électrolimaces, restes d'aliens, cassettes, objets au sol, cueillette (noix, baies, champignons), ennemis (sangliers, cracheurs, dardeuses, écloseurs et crabes, reconnus à leur nom de classe ; les autres créatures sont écartées). Les cadeaux FICSMAS et les buissons déjà cueillis sont écartés. En haut, le nombre d'objets de chaque catégorie dans ce rayon.
  - Un viseur marque le centre du regard. Un trait relie chaque objet au plan ; son étiquette donne la distance et, à partir de 5 m, l'écart de hauteur. Les objets qui se cacheraient l'un l'autre sont empilés. Son opacité baisse de 10 % tous les 100 m à partir de 100 m, jusqu'à 10 % à 1 km ; un survol la rétablit. Hors de la vue, l'objet est au bord de l'écran, en plus petit, avec l'angle dont se tourner : sur les côtés juste hors de la vue, puis de plus en plus bas, jusqu'au milieu du bas pour ce qui est derrière. En face mais trop haut ou trop bas, il est au bord du haut ou du bas, avec l'écart de hauteur.
  - Un clic ignore l'objet, et le suivant prend sa place ; les objets ignorés sont retenus dans le navigateur (clé `citadel:satisfactory:ignoredCollectibles`), et se réaffichent un par un ou tous à la fois.
  - Deux délais de mise à jour se règlent sur la page, retenus dans le navigateur (clé `citadel:satisfactory:explorationDelays`) : la position du joueur (25 ms à 2 s, 200 ms par défaut), et les objets et ennemis (1 à 30 s, 3 par défaut).
  - Le jeu ne donne les objets au sol qu'à environ 600 m autour du joueur ; les capsules et les cassettes sont connues de plus loin. À plusieurs, la vue est celle du premier joueur connecté.
- **Optimisation** (`/satisfactory/optimisation`) : un bouton lit l'usine une fois, suit les convoyeurs et les ascenseurs d'une machine à l'autre (chacun donne l'identifiant de ce qu'il relie), et liste les anomalies, des plus graves aux moins graves, avec le réglage conseillé, la raison et un ping dans le jeu.
  - Le calcul part des débits des recettes, pas de ce qui tourne à l'instant : il reste juste usine éteinte. Il part de la fin de chaîne et réduit l'amont à ce qui est consommé ; s'il manque de matière, il réduit l'aval, à parts égales comme les répartiteurs.
  - Un conteneur en bout de chaîne prend tout : la machine qui le remplit garde son réglage. Aucun conseil au-delà de 100 %, qui demande des éclats : le manque est signalé à la place.
  - Une gare (train, camion, drone) coupe la chaîne : elle prend tout d'un côté, et de l'autre son débit est inconnu, donc les machines qu'elle alimente n'ont pas de conseil. De même pour un conteneur rempli à la main.
  - Limites : les fluides ne sont pas calculés (les machines qui en utilisent sont signalées) ; quand plusieurs objets partagent un convoyeur, chacun est compté comme s'il y était seul ; le filtre des répartiteurs intelligents est ignoré.
- Serveur de jeu injoignable : la page des machines reste affichée, tableau vide, sans message ; celle d'exploration le dit et réessaie seule, celle d'optimisation le dit.

## 2. Code

- Front : `apps/client/src/projects/satisfactory/` ; `api/` (un hook par lecture de FRM, intervalles dans `dictionaries/loopRequestDelay.ts`), `pages/`, `helper/` (coût des paliers de coupons, machines affichables, projection de la vue d'exploration dans `exploration/`, équilibrage de l'usine dans `optimisation/`), `enums/gameClassNames.enum.ts` (noms de classes du jeu).
- Specs : `packages/specs/src/projects/satisfactory/` décrit les réponses de FRM utilisées (`getExtractor`, `getFactory`, `getGenerators`, `getResourceSink`, `getExplorationSink`, `getPlayer`, `getItemPickups`, `getDropPod`, `getUnlockItems`, `getCreatures`, `getBelts`, `getLifts`, `getSplitterMerger`, `getStorageInv`). Aucun code serveur.

## 3. Lancer

Inclus dans Citadel : voir [Lancer en local](../../README.md#2-lancer-en-local), puis http://localhost:3001/satisfactory. Pour les pages des machines, d'exploration et d'optimisation : une partie lancée avec le mod FRM et son serveur web actif. Les scénarios end-to-end sont M5, M6, M9 et M10 des [scénarios](../e2e/scenarios.md).
