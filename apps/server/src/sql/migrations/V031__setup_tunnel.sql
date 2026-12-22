-- Le Tunnel (docs/tunnel/tunnel.md) : un quiz par équipes, joué sur une TV, piloté depuis une tablette.
-- Trois blocs :
--   - la banque, modifiable : thèmes et questions de chaque compte ;
--   - la partie, figée : au tirage, thèmes et questions sont recopiés dans la partie (comme une facture recopie le prix
--     du produit). Modifier ou supprimer une question de la banque ne touche jamais une partie ;
--   - le journal : chaque action de jeu est un événement. L'état de la partie (cagnottes, scores, questions en suspens)
--     se recalcule en les rejouant : rien de tout cela n'est stocké, et annuler une action revient à marquer son
--     événement comme annulé.
-- Les couleurs sont des clés de la palette du front (red, teal…), jamais des codes hexadécimaux : chaque clé a une
-- teinte en clair et une en sombre.

-- ==== Banque ====

-- Thème. user_id vide : un thème public, inséré à la main en base, que personne ne peut modifier depuis l'application
-- et où chacun range ses propres questions. Deux thèmes d'un même compte ne portent pas le même nom (casse et accents
-- ignorés par la collation) ; plusieurs thèmes publics le pourraient, puisque NULL n'entre pas dans l'unicité.
-- icon : un seul emoji, saisi par l'utilisateur (un emoji composé peut compter une dizaine de caractères)
CREATE TABLE tunnel_theme (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(32) NOT NULL,
    color ENUM ('red', 'orange', 'gold', 'green', 'teal', 'blue', 'indigo', 'violet', 'pink', 'slate') NOT NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    CONSTRAINT uq_tunnel_theme_user_name UNIQUE (user_id, name),
    CONSTRAINT fk_tunnel_theme_user
        FOREIGN KEY (user_id) REFERENCES auth_user (id)
        ON DELETE CASCADE
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_520_ci;

-- Question. Elle appartient toujours à son auteur, même rangée dans un thème public : personne d'autre ne la voit.
-- Elle part avec son thème et avec son compte. difficulty : 1 facile, 2 intermédiaire, 3 difficile, 4 extrême.
-- explanation : du Markdown. host_note : une note privée du présentateur, jamais montrée aux joueurs.
-- « Utilisée » n'est pas stocké : une question l'est dès qu'une copie existe dans une partie qui n'est pas de test
CREATE TABLE tunnel_question (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    theme_id INT NOT NULL,
    difficulty TINYINT NOT NULL,
    statement VARCHAR(1000) NOT NULL,
    answer VARCHAR(255) NOT NULL,
    explanation TEXT NULL,
    host_note VARCHAR(1000) NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    CONSTRAINT fk_tunnel_question_user
        FOREIGN KEY (user_id) REFERENCES auth_user (id)
        ON DELETE CASCADE,
    CONSTRAINT fk_tunnel_question_theme
        FOREIGN KEY (theme_id) REFERENCES tunnel_theme (id)
        ON DELETE CASCADE,
    CONSTRAINT chk_tunnel_question_difficulty
        CHECK (difficulty BETWEEN 1 AND 4)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_520_ci;

-- Les questions d'un compte se lisent toujours par thème
CREATE INDEX idx_tunnel_question_user_theme ON tunnel_question (user_id, theme_id);

-- ==== Partie et configuration ====

-- Partie. code : les 8 caractères qui ouvrent l'écran joueurs, tirés d'un alphabet sans ambiguïté (ni 0, O, 1, I, L).
-- recap_token : le jeton du lien permanent vers le récapitulatif, distinct du code.
-- first_tier_percent : le premier palier ; les trois suivants se calculent jusqu'à 120 %.
-- Code et jeton se comparent octet par octet (ascii_bin) : la collation de la base confondrait la casse.
-- Les dates suivent le cycle de vie : tirage, lancement, fin, verrouillage du résultat, clôture
CREATE TABLE tunnel_game (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    code CHAR(8) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    status ENUM ('draft', 'running', 'paused', 'finished', 'locked', 'closed') NOT NULL DEFAULT 'draft',
    timer_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    max_questions_per_theme SMALLINT NOT NULL DEFAULT 10,
    exclude_used_questions BOOLEAN NOT NULL DEFAULT TRUE,
    is_test BOOLEAN NOT NULL DEFAULT FALSE,
    first_tier_percent TINYINT NOT NULL DEFAULT 60,
    recap_token CHAR(24) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
    drawn_at DATETIME(3) NULL,
    started_at DATETIME(3) NULL,
    finished_at DATETIME(3) NULL,
    locked_at DATETIME(3) NULL,
    closed_at DATETIME(3) NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    CONSTRAINT uq_tunnel_game_code UNIQUE (code),
    CONSTRAINT uq_tunnel_game_recap_token UNIQUE (recap_token),
    CONSTRAINT fk_tunnel_game_user
        FOREIGN KEY (user_id) REFERENCES auth_user (id)
        ON DELETE CASCADE,
    CONSTRAINT chk_tunnel_game_max_questions
        CHECK (max_questions_per_theme >= 1),
    CONSTRAINT chk_tunnel_game_first_tier
        CHECK (first_tier_percent BETWEEN 1 AND 119)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_520_ci;

CREATE INDEX idx_tunnel_game_user ON tunnel_game (user_id);

-- Équipe. Nom et couleur uniques dans la partie ; play_order : l'ordre de passage, à partir de 1.
-- Le serveur limite une partie à 10 équipes (une par couleur de la palette)
CREATE TABLE tunnel_team (
    id INT AUTO_INCREMENT PRIMARY KEY,
    game_id INT NOT NULL,
    name VARCHAR(50) NOT NULL,
    color ENUM ('red', 'orange', 'gold', 'green', 'teal', 'blue', 'indigo', 'violet', 'pink', 'slate') NOT NULL,
    play_order TINYINT NOT NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    CONSTRAINT uq_tunnel_team_game_name UNIQUE (game_id, name),
    CONSTRAINT uq_tunnel_team_game_color UNIQUE (game_id, color),
    CONSTRAINT uq_tunnel_team_game_play_order UNIQUE (game_id, play_order),
    CONSTRAINT fk_tunnel_team_game
        FOREIGN KEY (game_id) REFERENCES tunnel_game (id)
        ON DELETE CASCADE,
    CONSTRAINT chk_tunnel_team_play_order
        CHECK (play_order >= 1)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_520_ci;

-- Membre d'une équipe : un prénom, réduit à son initiale à la clôture de la partie
CREATE TABLE tunnel_team_member (
    id INT AUTO_INCREMENT PRIMARY KEY,
    team_id INT NOT NULL,
    name VARCHAR(50) NOT NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    CONSTRAINT fk_tunnel_team_member_team
        FOREIGN KEY (team_id) REFERENCES tunnel_team (id)
        ON DELETE CASCADE
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_520_ci;

CREATE INDEX idx_tunnel_team_member_team ON tunnel_team_member (team_id);

-- ==== Copie figée au tirage ====

-- Thème d'une partie. source_theme_id ne sert qu'à relancer le tirage : il devient vide si le thème de la banque est
-- supprimé, la copie reste. position : l'ordre sur le plateau
CREATE TABLE tunnel_game_theme (
    id INT AUTO_INCREMENT PRIMARY KEY,
    game_id INT NOT NULL,
    source_theme_id INT NULL,
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(32) NOT NULL,
    color ENUM ('red', 'orange', 'gold', 'green', 'teal', 'blue', 'indigo', 'violet', 'pink', 'slate') NOT NULL,
    position SMALLINT NOT NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    CONSTRAINT uq_tunnel_game_theme_position UNIQUE (game_id, position),
    CONSTRAINT fk_tunnel_game_theme_game
        FOREIGN KEY (game_id) REFERENCES tunnel_game (id)
        ON DELETE CASCADE,
    CONSTRAINT fk_tunnel_game_theme_source
        FOREIGN KEY (source_theme_id) REFERENCES tunnel_theme (id)
        ON DELETE SET NULL
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_520_ci;

CREATE INDEX idx_tunnel_game_theme_source ON tunnel_game_theme (source_theme_id);

-- Question d'une partie : la copie de la banque, avec ses points et son temps fixés par le niveau au tirage.
-- position : l'ordre de jeu dans le thème, à partir de 1 ; vide pour une question de réserve (non tirée, elle ne peut
-- que remplacer une question annulée). Une question de réserve ne compte pas comme utilisée.
-- replaces_game_question_id : la question annulée qu'elle remplace.
-- Son état (à jouer, en suspens, validée) et les points obtenus se lisent dans le journal, jamais ici
CREATE TABLE tunnel_game_question (
    id INT AUTO_INCREMENT PRIMARY KEY,
    game_theme_id INT NOT NULL,
    source_question_id INT NULL,
    position SMALLINT NULL,
    difficulty TINYINT NOT NULL,
    points TINYINT NOT NULL,
    timer_seconds SMALLINT NOT NULL,
    statement VARCHAR(1000) NOT NULL,
    answer VARCHAR(255) NOT NULL,
    explanation TEXT NULL,
    host_note VARCHAR(1000) NULL,
    replaces_game_question_id INT NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    CONSTRAINT uq_tunnel_game_question_position UNIQUE (game_theme_id, position),
    CONSTRAINT fk_tunnel_game_question_theme
        FOREIGN KEY (game_theme_id) REFERENCES tunnel_game_theme (id)
        ON DELETE CASCADE,
    CONSTRAINT fk_tunnel_game_question_source
        FOREIGN KEY (source_question_id) REFERENCES tunnel_question (id)
        ON DELETE SET NULL,
    CONSTRAINT fk_tunnel_game_question_replaces
        FOREIGN KEY (replaces_game_question_id) REFERENCES tunnel_game_question (id)
        ON DELETE SET NULL,
    CONSTRAINT chk_tunnel_game_question_difficulty
        CHECK (difficulty BETWEEN 1 AND 4),
    CONSTRAINT chk_tunnel_game_question_position
        CHECK (position IS NULL OR position >= 1)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_520_ci;

-- « Utilisée » se déduit par cet index : une copie tirée (position remplie) dans une partie qui n'est pas de test
CREATE INDEX idx_tunnel_game_question_source ON tunnel_game_question (source_question_id);

-- ==== Journal ====

-- Événement de jeu. seq : son numéro dans la partie, à partir de 1. Chaque action du présentateur envoie le dernier
-- numéro qu'elle connaît : un double appui arrive avec un numéro périmé et est refusé.
-- payload : le contenu propre au type (équipe, question, verdict, points…), en JSON.
-- undone_at : l'action a été annulée dans les 10 secondes ; l'événement reste, ignoré par le calcul de l'état
CREATE TABLE tunnel_game_event (
    id INT AUTO_INCREMENT PRIMARY KEY,
    game_id INT NOT NULL,
    seq INT NOT NULL,
    type VARCHAR(40) NOT NULL,
    payload JSON NOT NULL,
    undone_at DATETIME(3) NULL,
    created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    CONSTRAINT uq_tunnel_game_event_seq UNIQUE (game_id, seq),
    CONSTRAINT fk_tunnel_game_event_game
        FOREIGN KEY (game_id) REFERENCES tunnel_game (id)
        ON DELETE CASCADE,
    CONSTRAINT chk_tunnel_game_event_seq
        CHECK (seq >= 1)
) ENGINE = InnoDB
  DEFAULT CHARSET = utf8mb4
  COLLATE = utf8mb4_unicode_520_ci;
