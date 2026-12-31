# Le Tunnel — Cahier des charges v4

22 déc. 2026 · @Alex Perso

## 1. Concept et objectifs

« Le Tunnel » est un quiz par équipes, inspiré de l'émission Popcorn, à jouer lors de la soirée du nouvel an 2026. Il s'intègre comme projet « mixte » à l'application existante : l'administration demande un compte, le visionnage d'une partie non.

**Le principe en une phrase** : une équipe enchaîne des questions de plus en plus difficiles dans un thème. Elle accumule des points qu'elle ne sécurise qu'en s'arrêtant. Si elle se trompe, elle perd la série et une autre équipe peut la récupérer.

**Ce qui fait le sel du jeu** : savoir quand s'arrêter. Le jeu est volontairement injuste et stratégique.

**Objectifs du POC**

- Prêt pour le 31 décembre 2026. Les lots de la section 10 sont ordonnés pour que le jeu soit jouable dès le premier, puis s’enrichisse.
- Parties courtes, rythmées et fun : aucune action ne doit faire attendre la salle.
- Un socle simple sur lequel on greffe des fonctionnalités prudemment, une à une.
- Le présentateur garde la main sur tout : l'application assiste, elle ne décide rien à sa place.
- Les joueurs voient ce que fait le présentateur, et peuvent donc le corriger s’il se trompe.

**Hors périmètre du POC** : questions image, audio ou vidéo, mini-jeux intégrés à l'application, multi-présentateur, langues autres que le français.

**Durée de vie** : le jeu sera peut-être joué une seule fois, mais il est conçu pour plusieurs parties (exclusion des questions déjà utilisées, parties de test).

## 2. Lexique

Ces mots ont un sens précis dans tout le document et dans le code. Les trois états d'une question (à jouer, en suspens, validée) sont le cœur du jeu.

### Le contenu

| Terme | Définition simple |
| --- | --- |
| **Thème** | Un sujet de questions, avec un nom, un emoji facultatif et une couleur. Un thème créé par un utilisateur est privé. Les thèmes publics n’appartiennent à personne et sont fixes : chacun peut y ranger ses propres questions. |
| **Question** | Un énoncé, une réponse, une explication facultative et un niveau. Elle appartient à son auteur et reste toujours privée, même dans un thème public. |
| **Niveau** | Facile, intermédiaire, difficile ou extrême. Il fixe les points et le temps de réponse. |
| **Banque de questions** | Les questions d'un utilisateur, rangées par thème. Chacun n'accède qu'à la sienne. |
| **Question utilisée** | Une question tirée dans une partie qui n’est pas une partie de test, même si elle n’a jamais été affichée. |

### La partie

| Terme | Définition simple |
| --- | --- |
| **Partie** | Une session de jeu. Ses questions sont tirées dans la banque du présentateur puis copiées et figées. |
| **Partie de test** | Une partie qui ne marque aucune question comme utilisée. Elle sert à répéter avant la soirée. |
| **Équipe** | Un groupe de joueurs avec un nom et une couleur, unique dans la partie. |
| **Membre** | Un joueur d'une équipe, identifié par un prénom. Le prénom est réduit à son initiale à la clôture de la partie. |
| **Équipe en pause** | Une équipe qui ne joue plus de tour pour l'instant. Ses points restent et elle peut revenir. |
| **Plateau** | La vue d'ensemble des thèmes de la partie, de leur avancement et du classement. |
| **Tour** | Le moment où une équipe a la main. Il commence au choix d'un thème et se termine par un arrêt, une erreur, la fin du thème ou un passage. |
| **Série** | Les bonnes réponses qu'une équipe enchaîne pendant son tour. |
| **Question annulée** | Une question retirée en cours de jeu (énoncé faux, réponse contestée par tous), sans pénalité. |
| **Question de réserve** | Une question non tirée du même thème et du même niveau, qui peut remplacer une question annulée. |
| **Hors compétition** | Le jeu qui continue une fois le résultat verrouillé, pour le plaisir. Plus aucun point ne compte. |
| Résultat verrouillé | Le classement officiel, une fois les derniers ajustements faits. Il ne peut plus changer. |
| Clôture | La dernière action possible. La partie passe en lecture seule pour tous, y compris son créateur. |

### Les trois états d'une question

| État | Ce que ça veut dire | Exemple |
| --- | --- | --- |
| **À jouer** | Personne n'a encore réussi cette question. Une question ratée reste « à jouer ». | La question 6 que l'équipe A vient de rater. |
| **En suspens** | Une équipe y a répondu juste, mais ses points ne sont pas encore encaissés. | Les questions 3, 4 et 5 réussies par l'équipe A avant son erreur. |
| **Validée** | Ses points appartiennent définitivement à une équipe. Sa réponse est consultable par tous. | Les questions 1 et 2, encaissées plus tôt. |

### Les points

| Terme | Définition simple |
| --- | --- |
| **Question en cours** | La première question « à jouer » d'un thème. C'est toujours elle qu'on pose quand on choisit ce thème. |
| **Tentative** | Chaque fois qu’une équipe se voit poser une question. Une question ratée puis reprise en est à sa 2e tentative. |
| **Bonus** | Une réponse remarquable : elle rapporte les points de la question plus 1. |
| **Points obtenus** | Les points réellement attribués à une question (normaux ou avec bonus). |
| **Cagnotte** | La somme des points obtenus des questions en suspens d'un thème. Elle appartient au thème, pas à une équipe : elle survit aux erreurs. |
| **Points en jeu** | La cagnotte plus les points de la question en cours. |
| **Encaisser** | S'arrêter et transformer la cagnotte en points définitifs. Les questions en suspens deviennent validées. |
| **Remise en jeu** | Après une erreur, la cagnotte reste dans le thème. L'équipe qui réussit ensuite la question en cours la récupère, avec les points tels qu'ils ont été obtenus, incluant de potentiels points bonus. |
| **Thème terminé** | Toutes ses questions sont validées. Il est grisé et ne peut plus être choisi. |
| **Score** | Les points obtenus des questions validées par l'équipe, plus ses ajustements. |
| **Ajustement** | Des points ajoutés ou retirés à la main par le présentateur (fin de partie, jeu bonus). |
| **Score cible** | Le score du palier actuel. L’atteindre ouvre le menu de fin, où les joueurs choisissent d’arrêter ou de continuer. |
| Palier | Un des quatre scores cibles successifs : par défaut 60, 80, 100 puis 120 % de la moyenne de points par équipe. |
| Vol de points | Une équipe encaisse une cagnotte qui contient des points gagnés par une autre équipe. |

### Les écrans

| Terme | Définition simple |
| --- | --- |
| **Présentateur** | L'utilisateur connecté qui a créé la partie. Lui seul agit. |
| **Écran joueurs** | Tout écran ouvert avec le code : la TV et les téléphones des invités, jusqu’à 20 appareils. |
| **Mode « suivre »** | L'écran affiche la scène choisie par le présentateur. C'est le mode de la TV. |
| **Accueil de la partie** | La page de navigation libre d'un spectateur : thèmes, avancement, classement. C'est aussi la scène affichée entre deux tours. |
| **Scène** | Ce que l'écran en mode « suivre » affiche à un instant donné. Le présentateur la pilote, indépendamment de la page où il se trouve. |
| **Code de partie** | Un code de 8 caractères qui ouvre l'écran joueurs d'une partie. |
| **Lien de récapitulatif** | Un lien permanent, protégé par un jeton, vers le résumé d'une partie terminée. |
| **Panneau « i »** | Le panneau d'informations du présentateur : numéro de tour, questions restantes, thèmes terminés, temps, équipe en tête, tentatives de triche. |

## 3. Règles du jeu

Une équipe joue un thème jusqu'à ce qu'elle s'arrête, se trompe ou le termine. La cagnotte d'un thème ne disparaît jamais : elle attend l'équipe qui réussira la question en cours.

### Niveaux (fixes, en dur dans le code)

| Niveau | Nom | Points | Avec bonus | Temps |
| --- | --- | --- | --- | --- |
| 1 | Facile | 1 | 2 | 20 s |
| 2 | Intermédiaire | 2 | 3 | 30 s |
| 3 | Difficile | 3 | 4 | 45 s |
| 4 | Extrême | 5 | 6 | 60 s |

Le bonus vaut toujours +1 et récompense une réponse superbe. Il n’y a pas de demi-points : une réponse est acceptée ou refusée, et tous les scores sont des nombres entiers.

Au tirage, une partie retient au plus 10 questions par thème (réglable), réparties équitablement entre les niveaux. Le nombre de questions par niveau reste un mystère pour les joueurs.

### Ordre de passage

- L'ordre est fixé avant la partie, par un mini-jeu dans la vraie vie. Le présentateur le saisit dans l'application.
- Les équipes jouent ensuite à tour de rôle, en boucle. Une équipe en pause est sautée.

### Déroulé d'un tour

1. **Choix du thème** : l'équipe active choisit un thème non terminé, y compris celui où elle vient d'échouer. L'écran joueurs montre le thème, la cagnotte, le niveau de la question en cours et le numéro de la tentative (« 2e tentative »), jamais l'énoncé.
2. **Affichage** : le présentateur affiche la question. L'énoncé apparaît et le chrono démarre (si l'option est active).
3. **Fin du chrono** : un son retentit. Rien n'est automatique, le présentateur refuse les réponses tardives.
4. **Jugement** : le présentateur choisit Juste, Bonus ou Faux.
5. **Si la réponse est acceptée** : la question passe en suspens avec ses points obtenus, et la réponse et son explication s'affichent. Puis :
   - si c'était la dernière question du thème, la cagnotte est encaissée automatiquement et le tour passe ;
   - sinon, l'écran montre le niveau de la question suivante, et l'équipe choisit de **s'arrêter** (elle encaisse, le tour passe) ou de **continuer**.
6. **Si la réponse est fausse** : la réponse reste cachée. La question reste à jouer, la cagnotte reste dans le thème, et le tour passe. L'énoncé disparaît : les joueurs doivent s’en souvenir s'ils veulent retenter.
7. **Passer** : le présentateur peut faire passer le tour d'une équipe (option non annoncée aux joueurs). La cagnotte reste dans le thème.
8. **Mettre une équipe en pause** : elle ne joue plus de tour, garde ses points, et peut être réactivée. Le forfait est une pause sans retour.

### Annuler une question

Le présentateur peut annuler la question affichée si elle est fausse, mal formulée ou contestée, même après la révélation de la réponse. L’annulation n'est plus possible dès que la question suivante est affichée ou que le tour est passé : l’écart se corrige alors par un ajustement de points.

- La question est retirée avec ses points, sans pénalité.
- Une question de réserve du même niveau la remplace. À défaut, on prend le niveau le plus proche.
- L'équipe choisit : jouer la remplaçante, ou se retirer et encaisser la cagnotte.
- **Garde-fou** : une équipe qui n’a encore rien réussi pendant ce tour se retire sans rien encaisser. Sinon, elle empocherait la cagnotte des autres sans avoir répondu à une seule question.
- S’il ne reste aucune réserve et que c'était la dernière question, le thème est considéré comme terminé et l'équipe active encaisse la cagnotte.

### Le schéma du tour

*Diagram: Une erreur ne détruit rien : la cagnotte attend l’équipe suivante (déroulé d'un tour · 3 décisions)*

+ Choix du thème
+ Afficher la question
+ Réponse juste ?
+ Question en suspens
+ Dernière question ?
+ Continuer ?
+ Cagnotte remise en jeu
+ Encaisser la cagnotte
+ Tour suivant · nouveau choix de thème
+ oui : question suivante
+ Choix du thème → Afficher la question
+ Afficher la question → Réponse juste ?
+ Réponse juste ? → Question en suspens: juste ou bonus
+ Réponse juste ? → Cagnotte remise en jeu: faux
+ Question en suspens → Dernière question ?
+ Dernière question ? → Encaisser la cagnotte: oui
+ Dernière question ? → Continuer ?: non
+ Continuer ? → Encaisser la cagnotte: non : s’arrêter
+ Continuer ? → Afficher la question
+ Cagnotte remise en jeu → Tour suivant
+ Encaisser la cagnotte → Tour suivant

Un tour se termine toujours par « Tour suivant » : sur une erreur, la cagnotte reste dans le thème ; sur un arrêt ou la fin du thème, elle est encaissée. Le résultat du tour reste affiché, sur la console comme à la TV, jusqu'à ce que le présentateur touche « Passer à la suite ».

### Exemple complet

Thème A, 8 questions : Q1 et Q2 valent 1 point, Q3 et Q4 valent 2, Q5 et Q6 valent 3, Q7 et Q8 valent 5. Rouge a déjà validé Q1 et Q2.

| Étape | Ce qui se passe | Cagnotte du thème A | Scores |
| --- | --- | --- | --- |
| 1 | Bleu réussit Q3, obtient un bonus sur Q4, réussit Q5, et continue | 8 (Q3 = 2, Q4 = 3, Q5 = 3) | Rouge 2, Bleu 0, Vert 0 |
| 2 | Bleu rate Q6. Q6 reste à jouer, la réponse reste cachée. Le thème est signalé « grosse cagnotte » | 8 | inchangés |
| 3 | Vert choisit le thème A : on lui pose Q6, « 2e tentative ». Il réussit | 11 (Q3 à Q6 en suspens) | inchangés |
| 4a | Vert s'arrête et encaisse : animation « Vol de points », dont 8 pris à Bleu | 0 | Rouge 2, Bleu 0, Vert 11 |
| 4b | Ou bien Vert continue et rate Q7 : tout reste en suspens pour la prochaine équipe | 11 | inchangés |

### Une injustice assumée

L'équipe qui récupère une cagnotte hérite des points tels qu'ils ont été obtenus, bonus compris. C'est voulu : le jeu récompense la stratégie, pas la justice.

## 4. Paliers et fin de partie

Le jeu propose de s’arrêter dès qu'une équipe atteint 60 % (réglable) de la moyenne de points par équipe. Si les joueurs en veulent encore, la cible monte par paliers, avec un menu de plus en plus dramatique.

### Le calcul d’un palier

```latex
\text{cible} = \left\lceil \frac{\text{points possibles} \times \text{palier}}{\text{nombre d'équipes}} \right\rceil
```

Les points possibles sont la somme des points des questions tirées, hors bonus. Le premier palier P se règle à la configuration (60 % par défaut). Les suivants montent par pas réguliers jusqu’à 120 % : P, P + pas, P + 2 × pas, 120, avec pas = (120 − P) / 3, arrondis à l’entier inférieur. Partir de 60 donne 60, 80, 100, 120 ; partir de 65 donne 65, 83, 101, 120. Les libellés et le maximum de 120 % vivent dans une constante du code.

| Palier | Cible pour 300 points et 6 équipes | Bouton pour continuer | Bouton pour arrêter |
| --- | --- | --- | --- |
| 60 % | 30 | Continuer le quiz | Accepter la fin |
| 80 % | 40 | Dévorer le quiz | On n’en peut plus |
| 100 % | 50 | Nous sommes ACCROS au quiz | Pitié, qu’on nous sorte de là |
| 120 % | 60 | LA VICTOIRE SERA ÉCRASANTE | … ☠️ |

### Les règles des paliers

- **Vérification** : à chaque encaissement et à chaque ajustement de points.
- **Menu** : la partie se met en pause et la TV affiche l'équipe qui a atteint la cible, le classement et les deux boutons. Les joueurs décident à voix haute, le présentateur appuie. Les effets visuels montent d’un cran à chaque palier.
- **Continuer** : la cible passe au palier suivant et tous les points comptent encore.
- **Paliers sautés** : si une équipe franchit deux paliers d’un coup, seul le menu du plus élevé s'affiche.
- **Après 120 %** : plus aucun menu. On joue jusqu'à épuisement des questions ou fin manuelle.
- **Premier palier modifiable** : le présentateur choisit son pourcentage à la configuration, de 1 à 119. Il y a toujours quatre paliers, et chaque menu garde ses libellés quel que soit le pourcentage.
- **Garantie** : une cible de 100 % ou moins est toujours atteinte si toutes les questions sont validées, car une équipe a forcément au moins la moyenne. Au-delà, elle peut ne jamais l’être.

### De la fin à la clôture

1. **Fin** : les joueurs acceptent la fin, le présentateur clique sur « Terminer la partie », ou il ne reste plus de question.
2. **Ajustements** : sur le classement, le présentateur ajoute ou retire des points avec un motif court (« jeu bonus », « fair-play »). En cas d’égalité en tête, un jeu bonus hors application départage les équipes.
3. **Verrouillage du résultat** : le classement officiel est figé et le récapitulatif est créé. Le présentateur peut alors faire défiler les stats de la partie à la TV.
4. **Hors compétition (facultatif)** : depuis son compte, le créateur peut rouvrir la partie et activer « Finir les questions pour le plaisir ». Mêmes règles, ambiance plus calme, aucun point.
5. **Clôture** : le code ne fonctionne plus, les prénoms sont réduits à leur initiale et la partie passe en lecture seule pour tout le monde.

Les ajustements sont aussi possibles pendant la partie.

## 5. Banque de questions et menu principal

Toute la rédaction se fait en amont, depuis le menu principal du Tunnel. On y gère sa banque, on importe et exporte ses questions, et on prépare ses parties.

### Thèmes privés et thèmes publics

|  | Thème privé | Thème public |
| --- | --- | --- |
| Propriétaire | L’utilisateur qui l’a créé | Personne |
| Création | Depuis l’application | À la main, directement en base de données |
| Modification et suppression | Par son propriétaire | Impossible depuis l’application |
| Qui peut y ranger des questions | Son propriétaire | Tout utilisateur connecté |
| Qui voit les questions | Leur auteur | Chacun ne voit que les siennes |

Un utilisateur ne peut pas avoir deux thèmes du même nom. Deux utilisateurs différents le peuvent, et un thème privé peut porter le nom d'un thème public : un badge « public » les distingue.

### Menu principal

| Rubrique | Contenu |
| --- | --- |
| **Mes parties** | Brouillons, en cours, en pause, terminées, parties de test. Reprendre, dupliquer, supprimer un brouillon, copier le lien de récapitulatif. |
| **Thèmes** | Mes thèmes et les thèmes publics. Pour chacun : emoji, nom, nombre de mes questions par niveau, nombre déjà utilisées. |
| **Importer / Exporter** | Importer un fichier JSON ou CSV. Exporter toute ma banque ou un seul thème. |
| **Nouvelle partie** | Lancer la configuration. |
| **Rejoindre une partie** | Le champ de saisie du code, comme n'importe quel spectateur. |
| **Règles du jeu** | Le résumé montré à la TV, puis les règles en détail, lisibles sans compte. |
| **Me créer un compte ou me connecter** | Sans compte seulement : l'inscription, puis retour au menu. |

### Page d'un thème

- La liste de mes questions du thème, filtrable par niveau et par statut (utilisée ou non).
- Créer, modifier, supprimer une question. Une question déjà utilisée reste modifiable, puisque chaque partie garde sa copie.
- **Saisie en série** : après un enregistrement, le formulaire se vide et reste ouvert sur le même niveau, curseur dans l’énoncé. Un bouton « Fermer » toujours visible et la touche Échap permettent d’en sortir.

### Format d'import et d'export

Le JSON est le format principal : une IA le produit et le relit sans erreur. Le CSV sert à travailler dans un tableur. Les questions sont rattachées à un thème existant par son identifiant, jamais par son nom.

```json
{
  "format": "le-tunnel",
  "version": 1,
  "themes": [
    {
      "theme_id": 12,
      "questions": [
        {
          "difficulty": 1,
          "statement": "Quel film de 1997 raconte le naufrage d'un paquebot ?",
          "answer": "Titanic",
          "explanation": "Réalisé par **James Cameron**."
        }
      ]
    }
  ]
}
```

- **CSV** : une ligne par question, colonnes `theme_id;difficulty;statement;answer;explanation`, séparateur point-virgule et encodage UTF-8 avec BOM pour qu'Excel l'ouvre correctement.
- **Export** : ajoute le nom du thème, et pour chaque question son `id` et un champ `used`. L'import ignore ces champs.
- **Contrôle du thème** : le serveur refuse un `theme_id` inconnu ou privé à quelqu’un d’autre. Le thème doit donc être créé avant l'import.
- **Aperçu avant validation** : nombre de questions par thème et par niveau, erreurs ligne par ligne (niveau hors de 1 à 4, champ vide, thème refusé).
- **Doublons** : aucun contrôle, ils sont importés tels quels.
- **Propriété** : les questions importées appartiennent à celui qui importe. L'import ne modifie jamais une question existante.

## 6. Configuration d'une partie

Une partie se prépare en étapes et peut être sauvegardée sans être lancée. Le code d'invitation existe dès la création : les joueurs voient la préparation en direct, mais jamais les questions.

### Les étapes

1. **Création** : le présentateur nomme la partie. Le code, le lien et le QR code d'invitation sont générés.
2. **Options** : chrono, nombre maximum de questions par thème, exclusion des questions déjà utilisées, partie de test.
3. **Thèmes** : le présentateur choisit parmi ses thèmes et les thèmes publics où il a des questions. Seules ses propres questions sont tirées. Un thème qui a moins de questions que le maximum reste sélectionnable, avec un indicateur.
4. **Tirage** : un bouton tire les questions de chaque thème et les copie dans la partie. Il peut être relancé tant que la partie est en brouillon. Changer les options ou les thèmes oblige à refaire le tirage.
5. **Équipes** : de 2 à 10, avec un nom, une couleur et des membres. Deux façons de les créer, décrites plus bas.
6. **Ordre de passage** : saisi à la main après le mini-jeu de la vraie vie.
7. **Premier palier** : 60 % par défaut, modifiable. La cible en points s’affiche avec son calcul.
8. **Lancement** : la partie passe « en cours ». Juste avant, le présentateur peut présenter les équipes à la TV, avec leurs membres.

La fiche PDF de secours est disponible dès le tirage, pour pouvoir l'imprimer avant la soirée.

### Créer les équipes

- **Mode classique** : le présentateur crée chaque équipe et y inscrit ses joueurs.
- **Mode aléatoire** : il saisit tous les joueurs et le nombre d’équipes, et l’application les répartit au hasard. Les tailles diffèrent d'un joueur au plus. Chaque équipe reçoit un nom provisoire (« Équipe 1 ») et une couleur libre, modifiables ensuite. Le tirage peut être relancé.

### Le tirage équilibré

- Le maximum N est réparti le plus également possible entre les niveaux présents dans le thème. Le surplus va aux niveaux les plus bas : pour N = 10 et 4 niveaux, 3 faciles, 3 intermédiaires, 2 difficiles et 2 extrêmes.
- Si un niveau manque de questions, ses places passent aux autres niveaux.
- Les questions sont ensuite classées par niveau croissant, dans un ordre aléatoire au sein d'un même niveau.
- Les questions non tirées forment la réserve, qui sert à remplacer une question annulée.

### Quand une question devient « utilisée »

Une question est utilisée dès qu’elle est tirée dans une partie, même si elle n’est jamais affichée. L’application ne stocke pas cette information : elle la déduit de la présence d'une copie de la question dans une partie qui n’est pas de test.

Ce choix évite un piège. Avec un marquage au tirage, relancer trois fois le tirage d'un brouillon « brûlerait » trois lots de questions. Ici, un nouveau tirage efface les anciennes copies, et supprimer un brouillon libère ses questions.

### Les couleurs d'équipe

La base stocke une clé (« turquoise »), pas un code hexadécimal. Un dictionnaire côté front associe à chaque clé une teinte pour le mode clair et une pour le mode sombre. Une couleur n’est attribuée qu’une fois par partie.

| Clé | Mode clair | Mode sombre |
| --- | --- | --- |
| `rouge` | #C62828 | #FF6B62 |
| `orange` | #B4500B | #FF9A4D |
| `or` | #7A6200 | #F2CE3E |
| `vert` | #2B7A2F | #74D66B |
| `turquoise` | #00766C | #35D3C0 |
| `bleu` | #1565C0 | #62AEFF |
| `indigo` | #4338B8 | #9C93FF |
| `violet` | #8424A8 | #D183F2 |
| `rose` | #C2185B | #FF86B5 |
| `ardoise` | #4E5D6C | #B4C2D0 |

Dix paires pour dix équipes : au-delà, deux teintes deviennent trop proches pour être distinguées depuis un canapé. Rouge et rose le sont déjà un peu, donc le nom de l’équipe accompagne toujours sa couleur. Les contrastes ont été vérifiés : texte blanc sur les teintes claires, texte bleu nuit sur les teintes sombres, au moins 4,5 pour 1 partout.

Les thèmes utilisent le même dictionnaire pour leur propre couleur.

### Options de partie

| Option | Valeurs | Par défaut |
| --- | --- | --- |
| Chrono | activé ou désactivé | activé |
| Questions max par thème | 1 ou plus | 10 |
| Exclure les questions déjà utilisées | oui ou non | oui |
| Partie de test | oui ou non | non |
| Premier palier | pourcentage, de 1 à 119 | 60 % |

### Statuts d'une partie

| Statut | Sens |
| --- | --- |
| Brouillon | Préparée, tirage éventuellement fait, pas encore lancée |
| En cours | Les tours se jouent |
| En pause | Interrompue à la main ou par un palier, reprenable |
| Terminée | Plus de tour, les ajustements restent possibles |
| Verrouillée | Classement officiel figé, hors compétition possible |
| Clôturée | Lecture seule pour tous, seul le lien de récapitulatif fonctionne |

### Tout se voit en direct

Chaque action du présentateur se répercute presque immédiatement à l'écran joueurs, quand la scène le prévoit :

- un bouton ou une case à cocher : immédiatement ;
- un champ texte (nom d'équipe, de membre) : à la sortie du champ.

Le mécanisme est décrit dans les notes techniques.

## 7. Écrans et synchronisation

L'écran joueurs n'affiche pas « la page du présentateur » : il affiche une **scène**, que le présentateur fait évoluer par ses actions. Ce découplage règle d'un coup la synchronisation et la sécurité.

### Les deux écrans

| Écran | Utilisateur | Support | Droits |
| --- | --- | --- | --- |
| Présentateur | Le créateur de la partie, connecté | Tablette tactile en priorité, téléphone possible | Toutes les actions |
| Joueurs | Toute personne qui a le code, sans compte | La TV (un PC branché en HDMI) et les téléphones des invités, limités à 20 appareils | Lecture seule |

- **Orientation** : tous les affichages (TV, tablette, téléphone) fonctionnent à l’horizontale comme à la verticale. La tablette du présentateur sera utilisée à l’horizontale.
- **La TV de la soirée** : 77 pouces, 4K, HDR, regardée à 2,5 ou 3 mètres.

### Deux façons de regarder

| Mode | Utilisé par | Ce qu'on voit |
| --- | --- | --- |
| **Suivre le présentateur** | La TV, et tout téléphone qui le souhaite | La scène en cours, imposée par le présentateur |
| **Accueil de la partie** | Les téléphones, en navigation libre | Les thèmes, leur avancement, le classement et les règles du jeu. Un bouton permet de passer en mode « suivre » |

Dans l'accueil, un clic sur un thème montre ses questions. L'état se lit à l’icône et au texte, la couleur vient en renfort :

- **validée** : une coche, à la couleur de l'équipe qui a encaissé ; cliquable pour relire l'énoncé, la réponse et l'explication ;
- **en suspens** : un sablier et un contour ambré en pointillés ; cliquable, comme une question validée : la salle a déjà lu sa réponse ; l'équipe qui l'a réussie est nommée ;
- **à jouer** : en gris, non cliquable. La question en cours porte un badge « 2e tentative », « 3e tentative », etc. si elle a déjà été ratée.

### Le présentateur joue à vue

Chaque action du présentateur se voit à la TV avant de prendre effet, pour que la salle puisse le corriger. Trois temps se succèdent :

| Temps | Durée | Ce qui se passe |
| --- | --- | --- |
| **1. Intention** | 1 seconde | Le bouton touché s’illumine sur la tablette et à la TV. Rien n’est encore enregistré, et retoucher le bouton annule tout |
| **2. Effet** | immédiat | L’action est enregistrée, la scène change |
| **3. Repentir** | 10 secondes | Un bouton « Annuler » avec un décompte reste affiché sur la tablette, pour la dernière action importante seulement |

- **Fenêtres de confirmation** : elles s’affichent aussi à la TV, avec leurs deux boutons. Le choix touché s’illumine 1 seconde avant que la fenêtre se ferme.
- **Pourquoi l’intention passe en premier** : tant que rien n’est enregistré, aucune réponse n’a été envoyée aux écrans. Un doigt qui glisse sur « Juste » ne révèle donc rien.
- **Cas particulier** : annuler un « Juste » après l’affichage de la réponse ne permet plus de juger « Faux », car toute la salle l’a lue. L’application propose alors d’annuler la question et de la remplacer.
- **Nouvelle action pendant le repentir** : elle rend la précédente définitive.
- La tablette ignore tout autre appui pendant la seconde d’intention. Ses boutons sont grands et bien espacés, et « Faux » est éloigné de « Juste ».

### Pourquoi des scènes

- Le présentateur navigue librement sans que la TV le suive.
- Certaines actions changent la scène automatiquement (afficher une question, juger une réponse). Les autres non.
- Le serveur construit les données de l'écran joueurs à partir de la scène et de l'état public de la partie. Il n'envoie donc que ce que la scène doit montrer.

### Les scènes

| Scène | L'écran joueurs affiche | Déclenchée par |
| --- | --- | --- |
| Attente | Nom de la partie, code et QR code en grand | Création de la partie |
| Règles du jeu | Le principe en quelques étapes illustrées | Bouton « Règles » |
| Préparation | Options, thèmes choisis et leur nombre de questions, équipes, couleurs, membres, ordre, première cible | Modifications de configuration |
| Présentation des équipes (facultative) | Une équipe à la fois, dans l’ordre de passage, en plein écran et à sa couleur : son nom, puis ses membres un par un. À la fin, toutes les équipes réunies | Bouton « Présenter les équipes », puis « Suivante » |
| Accueil de la partie | Thèmes et avancement, cagnottes, classement, équipe active | Lancement, fin d'un tour, bouton « Plateau » |
| Thème choisi | Équipe active, thème, cagnotte, niveau et numéro de tentative | Choix d'un thème |
| Question | Énoncé, niveau, points en jeu, chrono, barre de progression, boutons de jugement en miroir | Bouton « Afficher la question » |
| Bonne réponse | Réponse, explication, nouvelle cagnotte, niveau de la question suivante | Jugement « Juste » ou « Bonus » |
| Mauvaise réponse | « Faux », cagnotte remise en jeu, sans la réponse | Jugement « Faux » |
| Question annulée | Message d'annulation, puis les deux choix de l'équipe | Bouton « Annuler la question » |
| Encaissement | Points encaissés, nouveau score, et « Vol de points » si la cagnotte venait d’une autre équipe | Arrêt ou fin du thème |
| Palier atteint | Équipe en tête, classement, les deux boutons du palier | Cible atteinte |
| Classement | Scores et ajustements | Bouton « Classement », fin de partie |
| Victoire | Équipe gagnante, classement final | Verrouillage du résultat |
| Stats | Un écran à la fois : classement, graphiques (points par thème, course aux points, vols, réussite par niveau), trophées, chiffres | Bouton « Montrer les stats à la TV », puis « Suivant » |
| Pause | Écran d'attente | Mise en pause |
| Hors compétition | Un bandeau permanent et une ambiance plus calme sur les scènes de jeu | Activation par le créateur |

### Éléments permanents de la TV

- Le code et le QR code de la partie, dans un coin, sur toutes les scènes sans exception.
- La couleur de l'équipe active à plusieurs endroits à la fois : bandeau de nom, chrono, barre de progression, contour du thème choisi. Le fond, lui, reste neutre.
- Une barre de progression façon jeu télé, qui montre l’avancement du thème : points validés, en suspens et restants.
- Un indicateur « grosse cagnotte » sur tout thème dont la cagnotte atteint 7 points.
- Une animation spéciale avant une question extrême, dans l'esprit de l'écran de mort d'Among Us (l'esprit, pas les visuels du jeu).
- Des petits bruitages, aucune musique.
- Le mode clair ou sombre de l’application, avec un bouton pour basculer. Le sombre est conseillé à la TV.

### Le panneau « i » du présentateur

Un bouton « i » dans un coin de l'écran présentateur ouvre un panneau d'informations :

- numéro de tour, questions restantes, thèmes terminés, thèmes pas commencés ;
- durée de la partie, équipe en tête ;
- nombre d'écrans joueurs connectés ;
- tentatives de triche : le « i » devient rouge à chaque nouvelle tentative, puis redevient normal une fois le panneau ouvert.

### Rejoindre l'écran joueurs

- Une page avec un champ de saisie du code, un lien qui contient le code, ou le QR code. Aucun compte, aucun pseudo.
- Vingt appareils connectés au maximum, TV comprise. Le suivant voit « La salle est pleine » et réessaie automatiquement.
- Après un rechargement, l'écran revient exactement là où il était.

## 8. Matrice des actions du présentateur

Chaque action est listée avec son effet à la TV, sa confirmation et la possibilité de l’annuler pendant 10 secondes. Les lignes approuvées en v3 sont inchangées, les nouvelles sont marquées d'un astérisque.

| Action | Moment | Visible à la TV | Confirmation | Annulable 10 s |
| --- | --- | --- | --- | --- |
| Créer la partie | Préparation | Non (aucun écran connecté) | Non | Non |
| Renommer la partie | Préparation | Oui, à la sortie du champ | Non | Non |
| Modifier une option | Préparation | Oui | Non | Non |
| Ajouter ou retirer un thème | Préparation | Oui | Non | Non |
| Lancer ou relancer le tirage | Préparation | Oui (nombre de questions) | Oui si un tirage existe | Non |
| Créer ou renommer une équipe | Préparation | Oui, à la sortie du champ | Non | Non |
| Répartir les joueurs au hasard \* | Préparation | Oui | Oui si des équipes existent | Non |
| Supprimer une équipe | Préparation | Oui | Oui | Non |
| Choisir une couleur | Préparation | Oui | Non | Non |
| Ajouter ou retirer un membre | Préparation | Oui | Non | Non |
| Modifier l'ordre de passage | Préparation | Oui | Non | Non |
| Modifier le premier palier | Préparation | Oui | Non | Non |
| Présenter les équipes \* | Préparation | Oui | Non | Non |
| Lancer la partie | Préparation | Oui | Oui | Non |
| Supprimer un brouillon | Préparation | Non | Oui | Non |
| Afficher les règles \* | Tout moment | Oui | Non | Non |
| Survoler un thème pour l'équipe \* | Jeu | Oui (surligné, éphémère) | Non | Non |
| Choisir le thème de l'équipe | Jeu | Oui | Non | Oui |
| Afficher la question | Jeu | Oui (énoncé et chrono) | Non | Non (l'énoncé a été lu) |
| Mettre le chrono en pause, le reprendre, ajouter du temps \* | Jeu | Oui | Non | Non |
| Juger Juste ou Bonus | Jeu | Oui | Non | Oui, avec remplacement de la question |
| Juger Faux | Jeu | Oui | Non | Oui |
| Continuer ou s'arrêter | Jeu | Oui | Non | Oui |
| Annuler la question | Jeu | Oui | Oui | Oui |
| Jouer la remplaçante ou se retirer \* | Jeu | Oui | Non | Oui |
| Passer le tour | Jeu | Oui (tour suivant, sans motif) | Oui | Oui |
| Mettre une équipe en pause ou la réactiver | Jeu | Oui | Oui | Oui |
| Ajuster des points | Jeu et fin | Oui | Oui | Oui |
| Afficher l'accueil ou le classement | Jeu | Oui | Non | Non |
| Mettre en pause ou reprendre la partie | Jeu | Oui | Non | Non |
| Continuer ou accepter la fin à un palier \* | Jeu | Oui | Non | Oui |
| Terminer la partie | Jeu | Oui | Oui | Oui |
| Verrouiller le résultat \* | Fin | Oui | Oui | Non |
| Activer le hors compétition | Après verrouillage | Oui | Oui | Non |
| Clôturer la partie | Après verrouillage | Oui (fin de l'accès) | Oui | Non |
| Télécharger la fiche PDF de secours | Après le tirage | Non | Non | Non |

## 9. Sécurité et anti-triche

Les joueurs seront des informaticiens curieux : tout ce qui arrive dans leur navigateur doit être considéré comme lu. La règle d'or est donc de ne jamais envoyer une donnée que l'écran ne doit pas montrer.

### Deux API séparées

- **API présentateur** : authentification obligatoire, et vérification à chaque requête que l'utilisateur est le propriétaire de la partie.
- **API joueurs** : accès par le code uniquement, et renvoie une projection publique de la partie.
- Ce sont deux familles de routes distinctes, pas une seule route avec un paramètre « mode ». Un oubli de filtre ne peut ainsi pas faire fuiter de réponse.

### Ce que reçoit l'écran joueurs

| Donnée | Quand elle est envoyée |
| --- | --- |
| Énoncé d'une question | Pendant la scène « Question » et la scène « Bonne réponse », puis en permanence une fois la question réussie (en suspens ou validée) |
| Énoncé d'une question ratée, hors de ces scènes | Jamais : les joueurs doivent s’en souvenir |
| Niveau et numéro de tentative de la question en cours | Au choix du thème et au moment de décider de continuer |
| Niveaux des autres questions d'un thème | Jamais : la répartition reste un mystère |
| Nombre de questions restantes d'un thème | Toujours |
| Réponse et explication | Pendant la scène « Bonne réponse », puis en permanence une fois la question réussie (en suspens ou validée) |
| Réponse d'une question ratée | Jamais pendant la compétition |
| Questions annulées, notes privées, identifiants de la banque | Jamais |

### Le code de partie

- 8 caractères tirés d'un alphabet sans ambiguïté (sans 0, O, 1, I, L), soit 31 symboles et environ 850 milliards de combinaisons.
- Valide de la création jusqu'à la clôture de la partie.
- Après 15 codes erronés depuis un même appareil, la saisie est bloquée 5 minutes, avec un message dédié.
- **Pourquoi par appareil et pas par adresse IP** : tous les invités partagent le wifi de la maison, donc une seule adresse. Un seul plaisantin bloquerait toute la soirée. Un second plafond de 100 erreurs par adresse arrête les robots.
- Un écran déjà connecté n’est jamais bloqué, même s’il se recharge.

### Le lien de récapitulatif

- Permanent, distinct du code, avec un jeton aléatoire d'une vingtaine de caractères dans l'URL.
- Il protège des données non personnelles : un jeton non devinable suffit, sans authentification.
- Il montre le classement, les stats, les thèmes et les questions validées avec leurs réponses. Les membres n'y apparaissent que par leur initiale.

### La page « Bien essayé »

- Elle s'affiche quand un joueur tente d'ouvrir une adresse interdite pendant la partie : une route du présentateur, ou les données d'une question pas encore validée.
- Elle renvoie un code HTTP 403, et chaque tentative fait passer le « i » du présentateur au rouge.

### Identifiants

Des entiers, comme dans le reste de l'application. Deviner un identifiant ne donne rien, à condition que chaque route du présentateur vérifie le propriétaire. Les joueurs ne manipulent que le code de partie et le jeton du récapitulatif.

### Thèmes publics

Un thème public n'expose que son nom, son emoji et sa couleur. Les questions restent toujours privées à leur auteur, donc personne ne peut lire celles du présentateur avant la soirée. Comme l’identifiant d’un thème se choisit dans un fichier d’import, le serveur vérifie toujours que ce thème est public ou appartient à l’utilisateur.

## 10. Fonctionnalités

Tout ce qui suit est visé pour le 31 décembre, en trois lots à construire dans l'ordre. Chaque lot terminé laisse un jeu qui fonctionne : si le temps manque, on s’arrête à la fin d'un lot, jamais au milieu.

### Lot 1 : une soirée jouable de bout en bout

| Domaine | Fonctionnalité |
| --- | --- |
| Banque | Créer, modifier, supprimer ses thèmes privés ; thèmes publics lus depuis la base |
| Banque | Import JSON avec aperçu ; modifier et supprimer une question |
| Partie | Créer une partie, options, choix des thèmes, tirage équilibré |
| Partie | Équipes en mode classique (nom, couleur, membres) et ordre de passage |
| Partie | Partie de test |
| Jeu | Choix du thème, affichage de la question, chrono avec son à zéro |
| Jeu | Jugement Juste, Bonus, Faux, puis Continuer ou S'arrêter |
| Jeu | Encaissement automatique à la fin d'un thème, thèmes terminés grisés |
| Jeu | Annuler la dernière action pendant 10 secondes |
| Jeu | Ajustements de points, fin manuelle, classement, verrouillage |
| Écrans | Écran joueurs par code ou lien, synchronisé par scènes, retour au bon endroit après rechargement |
| Écrans | TV lisible depuis le salon, présentateur sur tablette, modes clair et sombre |
| Écrans | Couleur de l'équipe active, code permanent dans un coin |
| Sécurité | Projection publique sans données interdites, vérification du propriétaire |
| Secours | Fiche PDF |

### Lot 2 : le confort et les imprévus

| Domaine | Fonctionnalité |
| --- | --- |
| Jeu | Paliers de 60 à 120 % et leurs menus |
| Jeu | Annuler une question, remplacement par la réserve |
| Jeu | Intention d’une seconde et fenêtres de confirmation visibles à la TV |
| Jeu | Passer un tour, mettre une équipe en pause, pause de la partie |
| Jeu | Chrono avec pause, reprise et ajout de temps |
| Jeu | Numéro de tentative sur les questions déjà ratées |
| Partie | Répartition aléatoire des joueurs, exclusion des questions utilisées, duplication d’une partie |
| Écrans | Accueil de la partie en navigation libre sur téléphone, questions validées consultables |
| Écrans | Scène « Règles du jeu », QR code permanent |
| Écrans | Mise en veille bloquée sur la TV |
| Présentateur | Panneau « i », écrans connectés, notes privées par question |
| Sécurité | Blocage après 15 erreurs, limite de 20 appareils, page « Bien essayé » |

### Lot 3 : le spectacle et l’après

| Domaine | Fonctionnalité |
| --- | --- |
| Écrans | Animation « Vol de points », confettis à l'encaissement, tremblement à l'erreur |
| Écrans | Annonce d’une question extrême, effets croissants des menus de palier |
| Écrans | Bruitages, indicateur « grosse cagnotte » dès 7 points |
| Écrans | Thème surligné à la TV pendant que l'équipe hésite |
| Banque | Import CSV, export JSON et CSV, saisie en série, filtres |
| Après la partie | Récapitulatif avec lien permanent, stats de fin de partie, export du bilan en image |
| Après la partie | Hors compétition, clôture et anonymisation des membres |

Le hors compétition, la clôture et le récapitulatif peuvent même être finis après le 31 décembre, puisque toutes les données de la partie sont déjà dans le journal.

### Idées à éprouver plus tard

- Thème bonus à points doublés (n° 4), finale en duel (n° 8).
- Questions image, audio, vidéo : blind test, bruit d'animal, code de la route (n° 19, 30).

### Rejeté

Demi-points, joker (1), indice payant (2), bouton indice (3), mode rapide (5), manches (6), pénalité d'erreur (7), choix du thème par l'adversaire (9), annuler et rétablir au-delà de la dernière action (11, 43 : l'ajustement de points suffit), mode préparation (14), raccourcis clavier (16), mode daltonien (24), duplication de thème (28), tags (32), vérification de difficulté (34), variantes de réponses (35), statistiques par question (40), miniature de la TV (47), fil des actions (50), mur de la honte (57, remplacé par le compteur du « i »), aperçu TV de l'explication (63), musique (66), prompt IA dans la page d’import (67), alerte à 10 secondes (72), revue des questions avant le lancement, création de thèmes publics par les utilisateurs, variante « série à reconstruire », jeu de départage intégré à l'application (il se joue en dehors).

## 11. Modèle conceptuel de données

Le modèle tient en trois blocs : la banque (thèmes et questions), la copie figée de la partie, et un journal d'événements qui raconte la partie. Il n'est pas encore validé et évoluera.

*Diagram: La partie ne lit la banque qu’une fois, au tirage (tables du Tunnel · banque, partie, journal)*

+ Banque (modifiable)
  + tunnel\_theme · nom, emoji, couleur
  + tunnel\_question · auteur, niveau, énoncé
+ Partie (figée)
  + tunnel\_game · code, statut, options
  + tunnel\_game\_event · journal des actions
  + tunnel\_game\_theme · copie du thème
  + tunnel\_game\_question · copie, points, état en cache
  + tunnel\_team · nom, couleur, ordre
  + tunnel\_team\_member · prénom
+ tunnel\_theme → tunnel\_question
+ tunnel\_game → tunnel\_game\_event
+ tunnel\_game → tunnel\_game\_theme
+ tunnel\_game → tunnel\_team
+ tunnel\_game\_theme → tunnel\_game\_question
+ tunnel\_team → tunnel\_team\_member
+ tunnel\_theme → tunnel\_game\_theme: copie
+ tunnel\_question → tunnel\_game\_question: copie

Les flèches pleines vont d'un parent vers ses enfants (un vers plusieurs). Les pointillés sont la copie faite au tirage : c'est le seul moment où la partie lit la banque.

### Les choix déjà tranchés

- **Copie plutôt que verrouillage** : au tirage, les thèmes et questions sont recopiés dans la partie, comme une facture recopie le prix du produit. Modifier ou supprimer une question de la banque ne touche jamais une partie.
- **Trois états d'une question** : une seule colonne `state` (`to_play`, `pending`, `validated`) plutôt que deux colonnes qui permettraient une combinaison impossible.
- **Points obtenus stockés** au moment du jugement, puisque le bonus se décide à ce moment-là.
- **Score calculé, jamais stocké** : points obtenus des questions validées par l'équipe, plus ses ajustements.

### Ce qui change depuis la v3

- **Un thème public est un thème sans propriétaire** : `user_id` vide. La colonne `visibility` disparaît, et avec elle le cas d’un thème public supprimé par son auteur.
- **`used_at` disparaît** : une question est utilisée si une copie existe dans une partie qui n'est pas de test. Rien à maintenir, et rien à corriger quand un brouillon est retiré ou supprimé.
- **Les couleurs sont des clés** du dictionnaire front, pour les équipes comme pour les thèmes.
- **`host_note`** apparaît sur la question : les notes privées du présentateur étaient prévues mais oubliées dans le modèle.
- **`locked` et `closed`** s’ajoutent aux statuts, pour séparer le résultat figé de la fermeture définitive.
- **Les paliers ne demandent qu’une colonne**, `first_tier_percent` : les suivants se calculent, et le palier courant se déduit des événements « continuer ».

### Pourquoi un journal d'événements

- **Annulation pendant 10 secondes** : le serveur marque le dernier événement comme annulé et recalcule l'état. Aucune action n’a besoin de sa propre logique inverse.
- **Reprise** : après un rechargement ou une coupure, l'état se reconstruit à l'identique.
- **Numéro de tentative et vol de points** : ils se lisent dans le journal, qui sait quelle équipe a répondu à quoi.
- **Hors compétition** : les événements postérieurs au verrouillage sont ignorés dans le calcul du score.

Une partie compte au plus quelques centaines d'événements : les rejouer prend quelques millisecondes.

### Les tables

**Banque**

```
tunnel_theme
  id, user_id? (vide = thème public), name, icon (emoji),
  color (clé de la palette), created_at, updated_at
  UNIQUE (user_id, name)

tunnel_question
  id, user_id (auteur), theme_id, difficulty (1-4),
  statement, answer, explanation? (Markdown), host_note?,
  created_at, updated_at
```

**Partie et configuration**

```
tunnel_game
  id, user_id, name, code (8 car., unique),
  status (draft | running | paused | finished | locked | closed),
  timer_enabled, max_questions_per_theme (10),
  exclude_used_questions, is_test,
  first_tier_percent (60),
  recap_token (unique), winner_team_id?,
  created_at, drawn_at?, started_at?, finished_at?, locked_at?, closed_at?

tunnel_team
  id, game_id, name, color (clé de la palette), play_order
  UNIQUE (game_id, color), UNIQUE (game_id, play_order)

tunnel_team_member
  id, team_id, name (réduit à l'initiale à la clôture)
```

La limite de 10 équipes est vérifiée par le serveur, dans une constante.

**Copie figée au tirage**

```
tunnel_game_theme
  id, game_id, source_theme_id? (SET NULL si supprimé),
  name, icon, color, position (ordre sur le plateau)

tunnel_game_question
  id, game_theme_id, source_question_id? (SET NULL),
  position, difficulty, points, timer_seconds,
  statement, answer, explanation?, host_note?,
  replaces_game_question_id? (si remplacement)
  INDEX (source_question_id)
  -- cache facultatif : state, points_awarded,
  --   answered_by_team_id, validated_by_team_id
```

**Journal**

```
tunnel_game_event
  id, game_id, seq (UNIQUE par partie), type,
  payload (JSON), created_at, undone_at?
```

### Les types d'événements

| Type | Contenu | Effet |
| --- | --- | --- |
| `theme_chosen` | équipe, thème | Ouvre un tour |
| `question_shown` | question, heure d'affichage | Révèle l'énoncé, démarre le chrono, compte une tentative |
| `answer_judged` | équipe, question, verdict (`correct`, `bonus`, `wrong`), points obtenus | Met la question en suspens, ou ferme le tour si faux |
| `streak_continued` | équipe | Autorise la question suivante du thème |
| `streak_banked` | équipe, thème | Valide les questions en suspens du thème |
| `question_cancelled` | question, remplaçante éventuelle | Retire la question sans pénalité |
| `turn_withdrawn` | équipe | L'équipe se retire après une annulation, avec encaissement si elle avait déjà réussi une question |
| `turn_passed` | équipe | Passe la main |
| `team_paused`, `team_resumed` | équipe | Retire ou remet l'équipe dans la rotation |
| `score_adjusted` | équipe, points, motif | Ajoute ou retire des points |
| `timer_paused`, `timer_resumed`, `timer_extended` | secondes | Agit sur le chrono |
| `scene_changed` | scène (vide : retour à la scène du jeu recouverte) | Change l'écran « suivre » sans toucher au jeu |
| `tier_continued` | palier refusé | Passe la cible au palier suivant |
| `game_paused`, `game_resumed` | motif (manuel ou palier) | Change le statut |
| `game_finished` | motif (palier, manuel, questions épuisées) | Arrête les tours, ouvre les ajustements |
| `result_locked` | équipe gagnante | Fige le classement officiel |
| `free_play_started` | aucun | Ouvre le hors compétition |
| `game_closed` | aucun | Invalide le code, anonymise les membres |

## 12. Notes techniques

SSE suffit pour pousser les mises à jour, ton idée de « messages » qui transitent par l'API sans passer par la base est la bonne, et le chrono ne dépend pas de la vitesse du serveur.

### SSE, WebSocket ou polling

| Technique | Principe | Pour Le Tunnel |
| --- | --- | --- |
| Polling | Le navigateur redemande l'état toutes les X secondes | Simple mais en retard d'autant, et gaspille des requêtes |
| **SSE** | Le serveur garde une connexion ouverte et pousse les mises à jour, dans un seul sens | **Idéal** : l'écran joueurs ne fait que recevoir, et le navigateur se reconnecte tout seul |
| WebSocket | Connexion ouverte dans les deux sens | Inutile : les actions du présentateur passent très bien par des requêtes HTTP classiques |

### Synchroniser les deux écrans

Chaque action suit le même chemin : le présentateur envoie une requête HTTP, le serveur enregistre si besoin, publie un message sur le canal de la partie, puis le flux SSE le transmet aux écrans abonnés. Trois sortes de messages circulent :

| Sorte | Exemple | Enregistré en base |
| --- | --- | --- |
| Événement de jeu | Un jugement, un encaissement | Oui, dans le journal |
| Modification de configuration | Un nom d'équipe, à la sortie du champ | Oui, dans les tables |
| Message éphémère | Thème survolé, bouton touché, fenêtre de confirmation ouverte | Non : le serveur le relaie sans l'enregistrer |

Un écran qui se reconnecte ne reçoit pas les messages éphémères passés, ce qui est voulu : ils n'ont de sens que sur le moment. Un canal en mémoire du serveur (un simple émetteur d'événements) suffit tant qu'il tourne en une seule instance. Avec plusieurs instances, il faudrait un relais comme Redis.

### L’intention d’une seconde

Le délai vit dans la tablette, pas sur le serveur :

1. Au toucher, la tablette envoie le message éphémère « bouton Juste touché » et illumine le bouton. La TV fait de même.
2. Elle attend 1 seconde. Retoucher le bouton annule l’envoi.
3. Elle envoie alors la vraie action, que le serveur enregistre et diffuse.

Le serveur n’a donc aucun minuteur à gérer, et la réponse n’est jamais transmise avant d’être confirmée. L’annulation de 10 secondes, elle, est vérifiée par le serveur à partir de l’heure de l’événement.

### Le flux SSE et les déconnexions

- Le serveur tient un registre des écrans abonnés à chaque partie.
- Dès qu'une connexion se ferme (événement de fermeture de la requête), l'écran est retiré du registre.
- Un message de maintien part toutes les 15 secondes environ. S'il échoue à s'écrire, la connexion est morte et l'écran est retiré. Il empêche aussi un proxy de couper une connexion silencieuse.
- Sans aucun abonné, le serveur ne calcule plus de projection pour cette partie.
- À chaque mise à jour, le serveur pousse la projection entière (quelques kilo-octets). À la connexion et à chaque reconnexion, l'écran reçoit l'état complet.
- Derrière un reverse proxy, il faut désactiver la mise en tampon des réponses (avec nginx : en-tête `X-Accel-Buffering: no`).
- **Bibliothèques** : côté navigateur, l'`EventSource` natif suffit. Côté serveur, à choisir selon le framework : `better-sse` (Node et Express), l'assistant `streamSSE` de Hono, ou le plugin SSE de Fastify.

### Le chrono

- Le serveur n'envoie pas « il reste 30 s » mais « question affichée à 22:41:07.250, durée 30 s ».
- Chaque objet envoyé contient aussi l'heure du serveur. L'écran calcule l'écart avec sa propre horloge et en déduit le temps restant.
- Le retard du SSE ne décale donc que l'apparition de la question, jamais l'heure de fin. La TV et le présentateur affichent le même zéro.
- La pause et l'ajout de temps sont des événements : le temps restant se recalcule à partir d'eux.
- Le son de fin est joué localement par chaque écran.

### Le son sur la TV

Les navigateurs bloquent le son tant que l'utilisateur n'a pas cliqué sur la page. L'écran joueurs affiche donc un bouton « Activer le son » au premier chargement.

### La mise en veille du PC de la TV

Personne ne touche au PC branché à la TV pendant la partie : il risque de s’éteindre en pleine réflexion. La Wake Lock API demande au navigateur de garder l’écran allumé. Elle exige du HTTPS et un onglet visible, et doit être redemandée quand l’onglet revient au premier plan. Par sécurité, désactiver aussi la veille dans les réglages du PC le soir même.

### Clair, sombre et couleurs

Le Tunnel suit le mode clair ou sombre de l’application. Une clé de couleur se traduit en variables CSS (`--team-rouge`), redéfinies dans chaque mode. Changer d’équipe active revient à changer une seule variable, `--active-team`, à la racine de l’écran.

### Les doubles clics du présentateur

Chaque action envoie le numéro du dernier événement connu. Si le serveur en a déjà un plus récent, il refuse l'action. Un double tap sur « Juste » ne valide donc pas deux fois.

### L'explication en Markdown

- Le Markdown couvre tous les besoins : liens, listes à puces, gras, images par URL (`![](https://…)`).
- Une IA l'écrit nativement, et il passe tel quel dans un JSON ou un CSV d'import.
- L'affichage utilise un moteur qui ignore le HTML brut (par exemple `react-markdown` sans son extension HTML). Cela ferme la porte aux injections de script.
- Les images ne sont pas stockées en base : seule leur URL l'est.

### La fiche PDF de secours

Générée à partir de la copie figée, dès le tirage : pour chaque thème, dans l'ordre de jeu, le niveau, l'énoncé, la réponse et les points.

## 13. Direction visuelle

Un plateau de jeu télé, mais rangé : fond bleu nuit calme, grosses lettres rondes, et une seule couleur vive à la fois, celle de l’équipe qui joue. Une première version de sept écrans est à commenter dans [Le Tunnel, maquettes](https://claude.ai/artifact/KnvKQJFnGygwEDmdAewUtH).

### Les partis pris

- **Le côté jeu télé** vient de la typographie, des gros chiffres, de la barre de points et du bandeau d’équipe pleine largeur.
- **Le côté épuré** vient des aplats : ni dégradé décoratif, ni ombre, ni néon.
- **Le motif du tunnel** : des arches emboîtées. Leur nombre allumé indique le niveau, d’une arche (facile) à quatre (extrême) ; pour une question, leur couleur aussi : bleu, jaune, orange, rouge. Elles servent aussi de décor aux grands moments, comme les paliers.
- **Polices** : Unbounded pour les titres et les chiffres, Figtree pour le reste. Les deux sont gratuites sur Google Fonts.
- **Tailles à la TV** : rien sous 26 px sur une base de 1920 × 1080, agrandie en proportion en 4K, et l’énoncé autour de 60 px.
- **Tablette** : boutons de jugement de 130 px de haut, « Faux » isolé à gauche, « Juste » à droite sous le pouce.

### Couleurs de base

| Rôle | Mode sombre | Mode clair |
| --- | --- | --- |
| Fond | #14172B | #ECEEF8 |
| Carte | #232849 | #FFFFFF |
| Texte | #F3F4FC | #14172B |
| Texte secondaire | #B3B9DA | #565B78 |
| En suspens | #F7C04A | #7A5200 |
| Équipe active | la teinte sombre de sa clé | la teinte claire de sa clé |

### Écrans dessinés et écrans à venir

| Dessinés | À dessiner |
| --- | --- |
| TV : question, plateau, palier atteint | TV : bonne et mauvaise réponse, vol de points, victoire, règles, préparation |
| Tablette : juger la réponse, continuer ou s’arrêter | Tablette : configuration, choix du thème, panneau « i », ajustements |
| Téléphone : accueil, détail d’un thème | Banque de questions, import, récapitulatif |

## 14. À préparer avant la soirée

- [ ] Insérer les thèmes publics en base de données
- [ ] Rédiger les questions, environ 20 par thème, et les importer
- [ ] Faire une partie de test complète, sur la vraie TV et la vraie tablette
- [ ] Imprimer la fiche PDF de secours
- [ ] Désactiver la mise en veille du PC de la TV et activer le son
- [ ] Prévoir le mini-jeu d’ordre de passage, le jeu bonus en cas d’égalité et les lots
