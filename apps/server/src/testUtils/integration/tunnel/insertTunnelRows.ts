import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";
import { difficultyRules } from "@citadel/specs/src/projects/tunnel/helper/difficulty/difficultyRules.ts";
import { QueryTypes } from "sequelize";

import { sequelize } from "../../../configuration/sequelize.ts";

// Un code ou un jeton unique d'un test à l'autre : la base de test n'est jamais vidée
function buildUniqueToken(length: number): string {
	let token = "";
	while (token.length < length)
		token += Math.random().toString(36).slice(2).toUpperCase();
	return token.slice(0, length);
}

async function insertRow(
	sql: string,
	replacements: Record<string, unknown>,
): Promise<number> {
	const [insertedId] = await sequelize.query(sql, {
		type: QueryTypes.INSERT,
		replacements,
	});
	return insertedId;
}

// Insertions directes en base, sans passer par l'API ni par les modèles, pour préparer un test : chacune renvoie l'id créé
export const insertTunnelRows = {
	// userId null : un thème public
	theme(row: {
		userId: number | null;
		name: string;
		icon?: string;
		color?: TunnelColorEnum;
	}): Promise<number> {
		return insertRow(
			`INSERT INTO tunnel_theme (user_id, name, icon, color) VALUES (:userId, :name, :icon, :color)`,
			{ icon: "🎬", color: TunnelColorEnum.TEAL, ...row },
		);
	},

	question(row: {
		userId: number;
		themeId: number;
		difficulty?: DifficultyEnum;
		statement?: string;
		answer?: string;
		explanation?: string | null;
		hostNote?: string | null;
		createdAt?: Date;
	}): Promise<number> {
		const createdAt = row.createdAt ?? new Date();
		return insertRow(
			`INSERT INTO tunnel_question (user_id, theme_id, difficulty, statement, answer, explanation, host_note,
				created_at, updated_at)
			VALUES (:userId, :themeId, :difficulty, :statement, :answer, :explanation, :hostNote, :createdAt, :createdAt)`,
			{
				difficulty: DifficultyEnum.EASY,
				statement: "Quel film de 1997 raconte le naufrage d'un paquebot ?",
				answer: "Titanic",
				explanation: null,
				hostNote: null,
				...row,
				createdAt,
			},
		);
	},

	game(row: {
		userId: number;
		name?: string;
		isTest?: boolean;
		code?: string;
	}): Promise<number> {
		return insertRow(
			`INSERT INTO tunnel_game (user_id, name, code, is_test, recap_token)
			VALUES (:userId, :name, :code, :isTest, :recapToken)`,
			{
				name: "Nouvel an",
				isTest: false,
				code: buildUniqueToken(8),
				recapToken: buildUniqueToken(24),
				...row,
			},
		);
	},

	gameTheme(row: {
		gameId: number;
		sourceThemeId?: number | null;
		name?: string;
		position: number;
	}): Promise<number> {
		return insertRow(
			`INSERT INTO tunnel_game_theme (game_id, source_theme_id, name, icon, color, position)
			VALUES (:gameId, :sourceThemeId, :name, '🎬', 'teal', :position)`,
			{ sourceThemeId: null, name: "Cinéma", ...row },
		);
	},

	// position null : une question de réserve
	gameQuestion(row: {
		gameThemeId: number;
		sourceQuestionId?: number | null;
		position: number | null;
		difficulty?: DifficultyEnum;
	}): Promise<number> {
		const difficulty = row.difficulty ?? DifficultyEnum.EASY;
		return insertRow(
			`INSERT INTO tunnel_game_question (game_theme_id, source_question_id, position, difficulty, points,
				timer_seconds, statement, answer)
			VALUES (:gameThemeId, :sourceQuestionId, :position, :difficulty, :points, :timerSeconds, 'Énoncé', 'Réponse')`,
			{
				sourceQuestionId: null,
				...row,
				difficulty,
				points: difficultyRules[difficulty].points,
				timerSeconds: difficultyRules[difficulty].timerSeconds,
			},
		);
	},

	team(row: {
		gameId: number;
		name: string;
		color?: TunnelColorEnum;
		playOrder: number;
	}): Promise<number> {
		return insertRow(
			`INSERT INTO tunnel_team (game_id, name, color, play_order) VALUES (:gameId, :name, :color, :playOrder)`,
			{ color: TunnelColorEnum.RED, ...row },
		);
	},

	teamMember(row: { teamId: number; name: string }): Promise<number> {
		return insertRow(
			`INSERT INTO tunnel_team_member (team_id, name) VALUES (:teamId, :name)`,
			row,
		);
	},

	event(row: {
		gameId: number;
		seq: number;
		type: string;
		payload?: object;
	}): Promise<number> {
		return insertRow(
			`INSERT INTO tunnel_game_event (game_id, seq, type, payload) VALUES (:gameId, :seq, :type, :payload)`,
			{ ...row, payload: JSON.stringify(row.payload ?? {}) },
		);
	},
};
