# Le Tunnel

[Citadel](../../README.md) › Le Tunnel

Quiz par équipes pour la soirée du nouvel an 2026, sur la route `/tunnel` : un projet mixte, où le présentateur se connecte et où les joueurs regardent la partie avec un simple code. Le [cahier des charges](cahier_des_charges.md) fait foi pour les règles, les écrans et le modèle de données ; ce fichier dit ce qui est construit, les décisions prises en l'intégrant à Citadel, et où se trouve le code. Ce qui reste à faire est dans le [todo](../todo/todo.md#10-le-tunnel).

## Sommaire

1. [État](#1-état)
2. [Décisions](#2-décisions)
3. [Données](#3-données)
4. [Interface](#4-interface)
5. [Code](#5-code)
6. [Lancer](#6-lancer)
7. [Maquettes](#7-maquettes)

## 1. État

Les trois lots du cahier (§10) se construisent dans l'ordre. Du lot 1, la banque de questions est faite : thèmes privés et publics, questions, import JSON avec aperçu. La saisie en série et les filtres de la page d'un thème, prévus au lot 3, sont faits aussi. Les parties, le moteur de jeu et les écrans restent à faire.

## 2. Décisions

Ce que le cahier, écrit sans connaître Citadel, ne fixait pas, ou ce qui a changé en l'intégrant.

### 2.1 Ton de l'interface

L'interface du Tunnel, plus conviviale que le reste du site, parle à l'infinitif (« Afficher la question », « Créer un thème ») au lieu de vouvoyer, avec des formulations plus libres. C'est la seule exception à la règle de l'[architecture, §2.1](../architecture/architecture.md#21-langue). Les maquettes tutoient : ne pas les suivre là-dessus. La doc, elle, vouvoie.

### 2.2 Emoji d'un thème

L'emoji d'un thème est une donnée saisie et rangée en base, comme un nom : la règle « aucun emoji dans l'interface » ([architecture, §5.1](../architecture/architecture.md#51-composants)) vise le texte écrit dans le code, et l'interface n'en écrit aucun elle-même. Le serveur n'accepte qu'un seul graphème pictographique (drapeaux et séquences composées compris), contrôlé par `isSingleEmoji` dans les specs.

### 2.3 Écritures

- La banque (thèmes, questions) et la configuration d'une partie suivent la règle commune : tout est optimiste ([architecture, §5.5](../architecture/architecture.md#55-écriture)).
- **Exception, pour les actions de jeu** (juger, continuer, s'arrêter, annuler…) : elles ne sont pas optimistes. Le serveur refuse une action si le numéro du dernier événement (`seq`) a changé depuis ce que la tablette a vu, et la tablette reçoit le nouvel état par son propre flux SSE, côté présentateur. Une action de jeu appliquée à tort puis défaite se verrait sur la TV.
- L'import n'est pas optimiste non plus : jusqu'à 2 000 questions d'un coup, tout ou rien. La page attend la réponse, puis relit les thèmes.

### 2.4 Modèle de données

- **Couleurs** : la base stocke une clé en anglais, comme tout le code ; le front lui associe sa teinte claire et sa teinte sombre, et son nom français (`helper/palette/tunnelPalette.ts`).

| Cahier | Clé |
| --- | --- |
| rouge, orange, or, vert, turquoise | `red`, `orange`, `gold`, `green`, `teal` |
| bleu, indigo, violet, rose, ardoise | `blue`, `indigo`, `violet`, `pink`, `slate` |

- **Question de réserve** : une copie sans position (`position` à `NULL`). Elle ne rend pas sa question « utilisée », sinon chaque tirage brûlerait toute la réserve du thème : seules comptent les copies placées dans une partie qui n'est pas de test.
- **Pas de `winner_team_id`** : le gagnant se lit dans l'événement `result_locked` du journal. La colonne aurait créé une clé étrangère circulaire entre la partie et ses équipes.
- **Code de partie et jeton de récapitulatif** en `ascii_bin` : deux codes qui ne diffèrent que par la casse restent deux codes.
- **Thèmes publics** (`user_id` à `NULL`) : insérés à la main en base, aucune migration ne les crée (§6). Deux thèmes publics peuvent porter le même nom, la contrainte d'unicité ne jouant pas sur `NULL` : à éviter en les insérant.
- **Import** : 2 Mo de corps accepté sur la seule route `/tunnel/imports` (100 ko ailleurs), 2 000 questions au plus.
- **Suppression du compte** : ses parties, ses questions (y compris celles rangées dans des thèmes publics) et ses thèmes privés partent avec lui ; les thèmes publics restent. Aucune purge des vieilles parties : rien n'y est sensible.

### 2.5 Divers

- **Fiche de secours** : une page imprimable (feuille de style d'impression), à enregistrer en PDF par le navigateur.
- **Explications en Markdown** : rendues par `react-markdown`, HTML brut ignoré. Leurs images viennent de n'importe quel site en https : la CSP du [Caddyfile](../../infra/Caddyfile) ouvre `img-src` à `https:`.
- **« quiz »**, jamais « quizz », dans l'interface comme dans les docs.

## 3. Données

| Table | Contenu |
| --- | --- |
| `tunnel_theme` | nom (100), emoji, clé de couleur, `user_id` (`NULL` pour un thème public) ; un nom par compte |
| `tunnel_question` | niveau (1 à 4), énoncé (1 000), réponse (255), explication en Markdown, note du présentateur (1 000), `user_id` de l'auteur |
| `tunnel_game` | code (8) et jeton de récapitulatif (24) uniques, statut, options (chrono, questions par thème, exclusion des questions utilisées, partie de test, premier palier), dates de tirage, de lancement, de fin, de verrouillage et de clôture |
| `tunnel_team`, `tunnel_team_member` | équipes (nom, couleur et ordre de passage uniques dans la partie) et leurs membres |
| `tunnel_game_theme`, `tunnel_game_question` | les thèmes et les questions copiés dans la partie au tirage, figés ; une question sans position est en réserve |
| `tunnel_game_event` | le journal de la partie : `seq` unique par partie, type, données en JSON, date d'annulation |

- Tables créées par V031. Tout part en cascade avec le compte ; les copies d'une partie gardent leur texte si la question ou le thème d'origine est supprimé (`SET NULL`).
- « Utilisée » se calcule à la lecture : une copie placée dans une partie qui n'est pas de test.
- Les compteurs d'un thème (questions par niveau, questions utilisées) ne portent que sur les questions du compte qui lit, même dans un thème public.

Endpoints, sous `/api/tunnel`, tous `protected` :

| Endpoint | Rôle |
| --- | --- |
| `GET /themes`, `POST /themes` | Mes thèmes et les thèmes publics, avec mes compteurs ; créer un thème privé |
| `PUT /themes/:id`, `DELETE /themes/:id` | Modifier, supprimer un thème privé (un thème public répond `404`) |
| `GET /themes/:themeId/questions`, `POST /themes/:themeId/questions` | Mes questions d'un thème ; en ajouter une |
| `PUT /questions/:id`, `DELETE /questions/:id` | Modifier, supprimer une de mes questions |
| `POST /imports` | Importer un fichier JSON (format du cahier, §5) ; un thème inconnu ou privé à un autre compte refuse tout l'import |

## 4. Interface

- **Pages**, toutes réservées au présentateur connecté : le menu (`/tunnel`), les thèmes (`/tunnel/themes`), un thème et ses questions (`/tunnel/themes/<id>`), l'import (`/tunnel/import`). Le projet est public dans le routeur, et chaque page se garde (`ProjectAccessGuard`) : l'écran joueurs, à venir, s'ouvrira sans compte.
- **Thèmes** : une carte par thème, avec son emoji sur sa couleur, son identifiant (celui de l'import), ses questions par niveau et celles déjà utilisées. Un thème privé se modifie sur place ; sa suppression se confirme, en disant combien de questions partent avec.
- **Page d'un thème** : filtres par niveau et par statut ; saisie en série (après un enregistrement, le formulaire se vide et reste sur le même niveau, curseur dans l'énoncé). Échap ferme un formulaire, Ctrl + Entrée l'enregistre. Une question se supprime sans confirmation.
- **Import** : un fichier ou un texte collé, relu à chaque frappe avec le schéma de l'endpoint et la liste des thèmes visibles (`buildImportPreview`) : compte par thème et par niveau, et toutes les erreurs situées dans le fichier (« Bloc 1 (thème 12), question 3 : la réponse manque »). Le bouton n'est actif que sans erreur. La page montre aussi le format, un exemple à copier et l'identifiant de chaque thème.
- **Identité** : le motif des arches emboîtées (`components/Arches`), dont le nombre allumé dit le niveau ; Unbounded pour les titres, Figtree pour le texte ; aplats bleu nuit, sans ombre ni dégradé ; thème clair et sombre (`tunnelTheme` du design system). Sur la homepage, des arches qui viennent du fond comme un tunnel qu'on traverse ; la transition vers le projet ouvre des arches emboîtées depuis le bouton.

## 5. Code

- Specs : `packages/specs/src/projects/tunnel/` (niveaux et leurs règles, couleurs, schémas des champs, endpoints).
- Serveur : `apps/server/src/projects/tunnel/`, avec `userData/` pour la suppression et l'export des données d'un compte. Utilitaires de test : `apps/server/src/testUtils/integration/tunnel/`.
- Front : `apps/client/src/projects/tunnel/` (`api/`, `components/`, `helper/`, `pages/`). Le fond animé de la vitrine est dans `projects/homepage/effects/backgroundEffects/createArchesEffect.ts`, la transition dans `react/appNavigation/projectTransition/painters/createArchesPainter.ts`, l'arche elle-même dans `traceArch` (`packages/common`).

## 6. Lancer

Inclus dans Citadel, sans prérequis propre : voir [Lancer en local](../../README.md#2-lancer-en-local), puis http://localhost:3001/tunnel. Les thèmes publics s'insèrent à la main, par exemple :

```sql
INSERT INTO tunnel_theme (user_id, name, icon, color) VALUES (NULL, 'Géographie', '🌍', 'blue');
```

## 7. Maquettes

Sept écrans dans [`maquettes/`](maquettes/), chacun en `.png` (le rendu) et en `.html` (couleurs, tailles et espacements exacts). Ils donnent la direction visuelle, pas le code à recopier : taille fixe, données d'exemple, QR code décoratif. Les vrais écrans s'adaptent à l'horizontale et à la verticale, en clair et en sombre. En cas de désaccord, le cahier l'emporte. Les deux schémas du cahier (déroulé d'un tour, tables) sont dans [`media/`](media/).

| Maquette | Écran | Taille | Mode |
| --- | --- | --- | --- |
| `tv-question` | TV, question en cours | 1920 × 1080 | sombre |
| `tv-plateau` | TV, choix du thème et classement | 1920 × 1080 | sombre |
| `tv-palier` | TV, palier atteint | 1920 × 1080 | sombre |
| `tablette-jugement` | Présentateur, juger la réponse | 1180 × 820 | sombre |
| `tablette-continuer-ou-arreter` | Présentateur, continuer ou s'arrêter | 1180 × 820 | sombre |
| `telephone-accueil` | Joueur, accueil de la partie | 390 × 844 | clair |
| `telephone-theme` | Joueur, détail d'un thème | 390 × 844 | clair |
