import { QueryTypes } from "sequelize";

import { sequelize } from "../../../configuration/sequelize.ts";
import type { QuestionRow } from "./questionRow.type.ts";
import type { ThemeRow } from "./themeRow.type.ts";

// Lectures en SQL brut : vérifient les vraies colonnes, indépendamment du mapping des modèles
export const selectTunnelRows = {
	theme(id: number): Promise<ThemeRow | null> {
		return sequelize.query<ThemeRow>(
			`SELECT id, user_id AS userId, name, icon, color, created_at AS createdAt, updated_at AS updatedAt
			FROM tunnel_theme WHERE id = :id`,
			{ type: QueryTypes.SELECT, plain: true, replacements: { id } },
		);
	},

	question(id: number): Promise<QuestionRow | null> {
		return sequelize.query<QuestionRow>(
			`SELECT id, user_id AS userId, theme_id AS themeId, difficulty, statement, answer, explanation,
				host_note AS hostNote, created_at AS createdAt, updated_at AS updatedAt
			FROM tunnel_question WHERE id = :id`,
			{ type: QueryTypes.SELECT, plain: true, replacements: { id } },
		);
	},

	gameTheme(id: number): Promise<{
		id: number;
		sourceThemeId: number | null;
		name: string;
	} | null> {
		return sequelize.query(
			`SELECT id, source_theme_id AS sourceThemeId, name FROM tunnel_game_theme WHERE id = :id`,
			{ type: QueryTypes.SELECT, plain: true, replacements: { id } },
		);
	},

	async questionsOfTheme(
		userId: number,
		themeId: number,
	): Promise<QuestionRow[]> {
		return sequelize.query<QuestionRow>(
			`SELECT id, user_id AS userId, theme_id AS themeId, difficulty, statement, answer, explanation,
				host_note AS hostNote, created_at AS createdAt, updated_at AS updatedAt
			FROM tunnel_question WHERE user_id = :userId AND theme_id = :themeId ORDER BY id`,
			{ type: QueryTypes.SELECT, replacements: { userId, themeId } },
		);
	},
};
