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

Les trois lots du cahier (§10) se construisent dans l'ordre. Le lot 1 est fait : la banque de questions (thèmes privés et publics, questions, import JSON avec aperçu), la préparation d'une partie, le moteur de jeu à journal, le flux SSE, la console du présentateur, l'écran joueurs et la fiche de secours. La saisie en série et les filtres de la page d'un thème, prévus au lot 3, sont faits aussi. Le lot 2 est fait : annulation d'une question et question de remplacement, passer le tour, se retirer, équipes en pause, pause de la partie, contrôle du chrono, paliers, intentions et fenêtres reflétées à la TV, répartition aléatoire des équipes, duplication d'une partie, accueil en navigation libre sur téléphone, page « Bien essayé » et garde des codes. Le lot 3 est fait : récapitulatif public et son export en image, hors compétition, clôture, import CSV, export JSON et CSV, effets et bruitages des scènes, annonce des questions extrêmes. Les tests end-to-end couvrent le quiz en onze parcours ([scénarios, §17](../e2e/scenarios.md#17-le-tunnel)).

## 2. Décisions

Ce que le cahier, écrit sans connaître Citadel, ne fixait pas, ou ce qui a changé en l'intégrant.

### 2.1 Ton de l'interface

L'interface du Tunnel, plus conviviale que le reste du site, parle à l'infinitif (« Afficher la question », « Créer un thème ») au lieu de vouvoyer, avec des formulations plus libres. C'est la seule exception à la règle de l'[architecture, §2.1](../architecture/architecture.md#21-langue). Les maquettes tutoient : ne pas les suivre là-dessus. La doc, elle, vouvoie.

### 2.2 Emoji d'un thème

Il est facultatif (chaîne vide en base) et se choisit dans un sélecteur maison (`components/EmojiPicker`), sur les noms français du paquet `emoji-picker-element-data`. La bibliothèque `emoji-picker-element` a été écartée : sa balise `<style>` est bloquée par la Content-Security-Policy.

L'emoji d'un thème est une donnée saisie et rangée en base, comme un nom : la règle « aucun emoji dans l'interface » ([architecture, §5.1](../architecture/architecture.md#51-composants)) vise le texte écrit dans le code, et l'interface n'en écrit aucun elle-même. Le serveur n'accepte qu'un seul graphème pictographique (drapeaux et séquences composées compris), contrôlé par `isSingleEmoji` dans les specs.

### 2.3 Écritures

- La banque (thèmes, questions) et la configuration d'une partie suivent la règle commune : tout est optimiste ([architecture, §5.5](../architecture/architecture.md#55-écriture)).
- **Exception, pour les actions de jeu** (juger, continuer, s'arrêter, annuler…) : elles ne sont pas optimistes. Le serveur refuse une action si le numéro du dernier événement (`seq`) a changé depuis ce que la tablette a vu, et la tablette reçoit le nouvel état par son propre flux SSE, côté présentateur. Une action de jeu appliquée à tort puis défaite se verrait sur la TV.
- Le tirage et le lancement non plus : le hasard du tirage est côté serveur, et le lancement attend que le serveur vérifie que tout est prêt.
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
- **Palier atteint** : la partie passe en pause dès l'encaissement ou l'ajustement qui l'atteint, mais la TV garde d'abord la scène de l'encaissement ; le présentateur affiche le palier quand il le veut (bouton « Afficher le menu à la TV »), puis continue ou accepte la fin.
- **Question annulée** : sa remplaçante, tirée de la réserve, est du même niveau si possible, sinon du niveau le plus proche (à égalité, le plus facile). Sans réserve, la question est seulement retirée du thème.
- **Hors compétition** : une fois le résultat verrouillé, le présentateur peut finir les questions restantes pour le plaisir. Les scores officiels sont figés au verrouillage et restent ceux du classement ; la partie reste `LOCKED` en base, les ajustements et les paliers sont coupés. La TV le dit d'un bandeau, sans confettis ni tremblement.
- **Clôture** : depuis une partie verrouillée. Les prénoms des membres sont réduits à leur initiale (« C. »), le code répond `404` et les écrans joueurs reçoivent `gone`. Seul le récapitulatif reste ouvert, à son jeton.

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

Endpoints de la banque, sous `/api/tunnel`, tous `protected` :

| Endpoint | Rôle |
| --- | --- |
| `GET /themes`, `POST /themes` | Mes thèmes et les thèmes publics, avec mes compteurs ; créer un thème privé |
| `PUT /themes/:id`, `DELETE /themes/:id` | Modifier, supprimer un thème privé (un thème public répond `404`) |
| `GET /themes/:themeId/questions`, `POST /themes/:themeId/questions` | Mes questions d'un thème ; en ajouter une |
| `PUT /questions/:id`, `DELETE /questions/:id` | Modifier, supprimer une de mes questions |
| `POST /imports` | Importer un fichier JSON (format du cahier, §5) ; un thème inconnu ou privé à un autre compte refuse tout l'import |

Endpoints des parties, `protected`, réservés au créateur de la partie (une partie d'un autre compte répond `404`). Chacun renvoie la partie entière, vue du présentateur, et la diffuse à tous les écrans connectés :

| Endpoint | Rôle |
| --- | --- |
| `GET /games`, `POST /games` | Mes parties ; en créer une (nom seul, code et jeton tirés par le serveur) |
| `GET /games/:id`, `PUT /games/:id`, `DELETE /games/:id` | Lire une partie ; modifier son nom et ses options en brouillon ; la supprimer (ses écrans reçoivent `gone`) |
| `PUT /games/:id/themes`, `POST /games/:id/draw` | Choisir les thèmes, dans l'ordre du plateau ; tirer les questions. Changer les thèmes, le nombre de questions par thème ou l'exclusion efface le tirage |
| `POST /games/:id/teams`, `PUT /teams/:id`, `DELETE /teams/:id`, `PUT /games/:id/team-order` | Équipes en brouillon : nom et couleur uniques dans la partie, membres, ordre de passage |
| `POST /games/:id/teams/random` | Répartir au hasard une liste de joueurs (200 au plus) en 2 à 10 équipes, « Équipe 1 », « Équipe 2 »… ; remplace les équipes en place |
| `POST /games/:id/duplicate` | Copier une partie, quel que soit son statut : nom suivi de « (copie) », options, thèmes encore visibles, équipes et membres ; ni tirage ni journal. Renvoie le résumé de la copie |
| `POST /games/:id/signal` | Un signal éphémère pour la TV (`gameSignalSchema`) : intention du présentateur, thème survolé, fenêtre de confirmation reflétée, équipe présentée, écran des stats. Relayé aux écrans joueurs, jamais enregistré |
| `POST /games/:id/start` | Lancer : il faut un tirage et deux équipes. Le journal reçoit un changement de scène vers le plateau, pour que la TV quitte les règles ou l'attente |
| `POST /games/:id/actions` | Une action de jeu (`gameActionSchema`), avec `lastSeq` : refusée (`409 STALE_GAME_STATE`) si le journal a bougé, ou (`409 ACTION_NOT_ALLOWED`) si elle n'a pas de sens à ce moment du jeu |

Pour les joueurs, sans compte : `GET /play/:code` renvoie la projection publique (`buildPublicGameDto`), qui n'envoie que ce que la scène doit montrer. Le code se lit sans tenir compte de la casse ; une partie clôturée répond `404`. `GET /recap/:token`, public, renvoie le récapitulatif d'une partie verrouillée ou clôturée (classement officiel, membres en initiales, questions validées avec leur réponse), sinon `404` ; `GET /games` donne ce jeton dans le résumé d'une telle partie. `POST /play/:code/cheat-attempts` compte une visite de la page « Bien essayé », montrée au présentateur dans le panneau d'infos.

Garde des codes (`live/joinGuard.ts`) : un appareil s'identifie par l'en-tête `X-Tunnel-Device` (ou `?device=` pour le flux), un identifiant tiré une fois et gardé dans le navigateur, sinon par son IP. Après 15 codes faux pour un appareil, ou 100 pour une IP, il est bloqué 5 minutes (`429 JOIN_BLOCKED`) ; les erreurs s'oublient 5 minutes après la dernière. Une partie accepte 20 appareils joueurs à la fois (`503 ROOM_FULL`, l'écran réessaie toutes les 5 secondes) ; un appareil déjà admis passe toujours. Ces compteurs, comme celui des tentatives de triche, sont en mémoire : un redémarrage du serveur les remet à zéro.

Flux SSE, hors du routeur typé : `GET /games/:id/stream` (session) et `GET /play/:code/stream`. Chaque message `state` porte l'état complet, `signal` un signal éphémère du présentateur (effacé au `state` suivant, sauf la présentation des équipes en brouillon et le défilé des stats une fois le résultat verrouillé), et `gone` annonce une partie supprimée ou clôturée ; un battement toutes les 15 secondes garde la connexion ouverte. Les en-têtes `Cache-Control: no-cache, no-transform` (pour que Caddy ne compresse pas le flux) et `X-Accel-Buffering: no` évitent toute mise en tampon. Les actions d'une même partie passent une à une (`runExclusivePerGame`), et l'arrêt du serveur ferme d'abord tous les flux.

## 4. Interface

- **Pages du présentateur**, réservées au compte connecté : les thèmes (`/tunnel/themes`), un thème et ses questions (`/tunnel/themes/<id>`), l'import (`/tunnel/import`), mes parties (`/tunnel/games`), une partie (`/tunnel/games/<id>`) et sa fiche de secours (`/tunnel/games/<id>/sheet`). Le projet est public dans le routeur, et chaque page se garde (`ProjectAccessGuard`). Le menu (`/tunnel`), lui, s'ouvre à tous : sans compte, il offre « Rejoindre une partie », les règles, et « Me créer un compte ou me connecter », qui ouvre l'inscription puis ramène au menu (`buildRegisterPath`). Sa barre porte « Se connecter » ou « Se déconnecter » (`AccountActions`). Les règles (`/tunnel/rules`) sont publiques aussi ; leur résumé en quatre étapes (`components/RulesScene`) est celui de la TV, et les précisions (`components/RulesDetails`) se lisent aussi sur les téléphones, pas à la TV. L'ensemble se lit en 1 minute 30 environ, et tait volontairement que le présentateur peut passer un tour (cahier, §3).
- **Pages des joueurs**, sans compte : la saisie du code (`/tunnel/play`), l'écran joueurs (`/tunnel/play/<code>`) et la relecture d'une question réussie, en suspens ou validée (`/tunnel/play/<code>/themes/<id>/questions/<n>`). Le bouton « Rejoindre » reste inactif tant que le code n'a pas le bon format (`isGameCode`), et une adresse au code mal formé ramène à la saisie. La saisie du code et les erreurs d'ouverture d'une partie gardent la barre du haut, avec un retour ; sans compte, elle n'a pas de profil. L'écran joueurs a deux vues, dans l'adresse : `?vue=suivre` suit le présentateur (par défaut sur un grand écran), `?vue=accueil` ouvre la navigation libre (par défaut sur un téléphone) : thèmes et état de leurs questions, classement, règles.
- **« Bien essayé »** : un appareil qui a rejoint une partie et n'est pas connecté voit cette page s'il ouvre une page du présentateur (`components/PlayerTrap`), ou une question pas encore réussie ; la visite est comptée.
- **Thèmes** : une carte par thème, avec son emoji sur sa couleur, ses questions par niveau et celles déjà utilisées. Un thème privé se modifie sur place ; sa suppression se confirme, en disant combien de questions partent avec.
- **Page d'un thème** : filtres par niveau et par statut ; saisie en série (après un enregistrement, le formulaire se vide et reste sur le même niveau, curseur dans l'énoncé). Échap ferme un formulaire, Ctrl + Entrée l'enregistre. Une question se supprime sans confirmation.
- **Import** : un fichier ou un texte collé, relu à chaque frappe avec le schéma de l'endpoint et la liste des thèmes visibles (`buildImportPreview`) : compte par thème et par niveau, et toutes les erreurs situées dans le fichier (« Bloc 1 (thème 12), question 3 : la réponse manque »). Le bouton n'est actif que sans erreur. La page montre aussi le format, un exemple à copier et l'identifiant de chaque thème.
- **Mes parties** : chaque carte se duplique d'un bouton, et la copie s'ouvre aussitôt. Une partie verrouillée ou clôturée offre d'ouvrir ou de copier le lien de son récapitulatif.
- **Récapitulatif** (`/tunnel/recap/<jeton>`), sans compte : classement officiel, membres, et par thème les questions validées avec leur réponse et leur explication. Les stats s'y revoient écran par écran. « Télécharger en image » dessine tout le bilan (classement, graphiques, trophées, chiffres) dans un PNG (`helper/recap/drawRecapImage`, un bloc par fichier dans `helper/recap/image/`).
- **Stats de fin de partie** : une fois le résultat verrouillé, « Montrer les stats à la TV » ouvre un défilé (classement, points par thème, course aux points, vols, réussite par niveau, un écran par trophée, la question maudite, un écran par chiffre). La tablette et la TV construisent la même liste (`helper/stats/buildStatsSlides`) et ne s'échangent que le numéro de l'écran. Un écran vide n'existe pas (aucun vol, trophée sans gagnante). Le serveur les calcule en rejouant le journal jusqu'au verrouillage (`stats/buildGameStatsDto`) : rien n'est enregistré, une partie déjà jouée les a aussi, et le hors compétition n'y change rien. À égalité, un trophée va à toutes les équipes concernées, chacune avec son premier exemple. La tête brûlée et la prudente se comparent en proportion de leurs choix. Le niveau des questions jamais réussies et la réponse de celles que personne n'a trouvées ne sortent pas du serveur.
- **Importer et exporter** (`/tunnel/import`) : l'import lit aussi le CSV (séparateur point-virgule, en-tête `theme_id;difficulty;statement;answer;explanation`, une ligne par question, erreurs situées par ligne). L'export prend toute la banque ou un thème, en JSON (format de l'import) ou en CSV (colonnes de l'import d'abord, puis le nom du thème, l'identifiant et « utilisée ») : un export se réimporte tel quel.
- **Préparation d'une partie** : six étapes sur la page de la partie en brouillon (invitation avec code, lien et QR code ; options ; thèmes ; tirage et sa répartition par niveau ; équipes et ordre de passage ; lancement). Un champ texte s'enregistre à sa sortie (`CommitOnBlurInput`), une case au clic. Une nouvelle équipe prend la couleur libre la plus éloignée des précédentes (`findFreeColor`). Deux boutons choisissent ce qu'affiche la TV : la préparation ou les règles. Sous les équipes, « Répartir des joueurs au hasard » prend une liste de prénoms, un par ligne ; remplacer des équipes existantes se confirme. À l'étape du lancement, « Présenter les équipes » (facultatif, dès deux équipes) les affiche à la TV une par une, puis réunies. L'étape en cours vit dans la page du présentateur (`useTeamPresentation`), qui la renvoie à chaque nouvel état (`useRepeatedSignal`) : une TV rechargée la reprend. Elle s'arrête quand il la termine, choisit une autre scène, quitte la page ou lance la partie.
- **Console du présentateur** : la même adresse, une fois la partie lancée, pensée pour une tablette à l'horizontale. Bandeau de l'équipe active, panneau selon la phase du tour (choix du thème, question avec réponse et note privée, jugement, continuer ou s'arrêter, fin), classement et ajustements sur le côté. « Faux » est isolé à gauche, « Juste » à droite, en 130 px de haut. Le bouton Annuler montre son décompte de 10 secondes, calé sur l'heure du serveur. Une fois le résultat verrouillé : lien du récapitulatif, « Finir les questions pour le plaisir » et « Clôturer la partie », tous deux confirmés.
- **Intentions** : les grands boutons de jeu (afficher, juger, continuer, encaisser, remplaçante, se retirer, palier) attendent une seconde avant d'agir ; pendant ce temps, la TV annonce l'action, et un second toucher l'annule. Les fenêtres de confirmation (annuler la question, passer le tour, pauses d'équipe, ajustement, fin, verrouillage) sont reflétées à la TV, avec le choix fait. Toucher un thème le surligne à la TV ; le retoucher le choisit (`components/HostIntentProvider`).
- **Scènes montrées à la main** : le plateau, le classement et les règles recouvrent la scène du jeu sans la perdre (`coveredScene`, dans le moteur) ; « Revenir au jeu » la rend à la TV. Un ajustement de points, qui montre le classement, fait de même. Le chrono continue pendant ce temps.
- **Fin d'un tour** : le résultat (faux, encaissement, thème terminé) reste sur la console (`TurnEndPanel`, `turnEnd` dans le DTO) comme à la TV, jusqu'à « Passer à la suite », qui montre le plateau, ou le classement si la partie est finie. « Plateau » a le même effet.
- **Mise en page** : à l'horizontale, la console tient dans l'écran : seuls ses panneaux défilent.
- **Contrôles du lot 2** : pause de la partie dans l'en-tête ; pause et reprise du chrono, +15 s et +30 s (2 minutes ajoutées au plus) ; équipes en pause, sautées dans l'ordre de passage ; panneau d'infos (tour, questions restantes, durée, écrans connectés, tentatives de triche, signalées par un « i » rouge quand elles augmentent).
- **Écran joueurs** : une vue par scène, toutes les tailles en em sur une base d'environ 27 px pour une TV de 1920 px de large (`clamp(1.6rem, 1.4vw, 8rem)`), donc lisible aussi sur un téléphone. La couleur de l'équipe active est la variable CSS `--active-team`. Le code et le QR code restent dans un coin, un bouton « Activer le son » débloque le bip de fin du chrono (synthétisé, sans fichier), et l'écran demande à rester allumé (Wake Lock). Chaque spectateur bascule en clair ou en sombre. Le son débloqué, chaque scène a son bruitage synthétisé, « juste » et « faux » en ont un par niveau, de plus en plus spectaculaire (`helper/sound/judgementSounds`, `sceneSounds`, joué par `hooks/useSceneSound` au changement de scène). La présentation des équipes et le défilé des stats restent silencieux : le présentateur y met sa propre musique, hors de l'app. Effets : verdict en plein écran pendant deux secondes et demie (`VerdictAnnouncement`), confettis à l'encaissement, au palier et à la victoire, tremblement sur une réponse fausse, éclat sur un vol de points, flamme sur un gros pot du plateau, et une annonce rayée de rouge d'environ 3 secondes avant une question extrême. `prefers-reduced-motion` coupe les confettis. Les heures du serveur sont ramenées à l'horloge de l'écran (`toLocalTime`), pour que la TV et la tablette tombent à zéro ensemble.
- **Identité** : le motif des arches emboîtées (`components/Arches`), dont le nombre allumé dit le niveau, en bleu, jaune, orange puis rouge pour une question (`components/DifficultyArches`) ; Unbounded pour les titres, Figtree pour le texte ; aplats bleu nuit, sans ombre ni dégradé ; thème clair et sombre (`tunnelTheme` du design system). Sur la homepage, des arches qui viennent du fond comme un tunnel qu'on traverse ; la transition vers le projet ouvre des arches emboîtées depuis le bouton.

## 5. Code

- Specs : `packages/specs/src/projects/tunnel/` (niveaux et leurs règles, couleurs, schémas des champs, endpoints).
- Serveur : `apps/server/src/projects/tunnel/`, avec `userData/` pour la suppression et l'export des données d'un compte. Utilitaires de test : `apps/server/src/testUtils/integration/tunnel/`.
- Serveur, pour les parties : `engine/` (le moteur : `replayGame` rejoue le journal, `decideAction` valide une action, `pickReplacement` choisit la remplaçante), `draw/` (le tirage équilibré et la répartition aléatoire), `projection/` (les vues du présentateur et des joueurs, et le récapitulatif : `buildRecapDto`), `live/` (flux SSE, signaux, file des actions, garde des codes, compteur de triche), `service/` et `query/`.
- Front : `apps/client/src/projects/tunnel/` (`api/`, `components/`, `helper/`, `hooks/`, `pages/`). Le flux SSE écrit dans le cache de TanStack Query (`api/live/useGameEventStream`). Le fond animé de la vitrine est dans `projects/homepage/effects/backgroundEffects/createArchesEffect.ts`, la transition dans `react/appNavigation/projectTransition/painters/createArchesPainter.ts`, l'arche elle-même dans `traceArch` (`packages/common`).
- Tests end-to-end : `e2e/src/tests/tunnel/`, avec leurs helpers dans `e2e/src/helpers/tunnel/` et leurs steps dans `e2e/src/steps/tunnel/`.

## 6. Lancer

Inclus dans Citadel, sans prérequis propre : voir [Lancer en local](../../README.md#2-lancer-en-local), puis http://localhost:3001/tunnel. L'écran joueurs s'ouvre sur http://localhost:3001/tunnel/play, dans une autre fenêtre ou en navigation privée. Les thèmes publics s'insèrent à la main, par exemple :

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
