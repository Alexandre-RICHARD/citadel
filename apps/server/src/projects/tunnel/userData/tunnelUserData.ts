import { QueryTypes, type Transaction } from "sequelize";

import { createSqlExportTable } from "../../../common/archive/createSqlExportTable.ts";
import type { ProjectUserData } from "../../../common/userData/projectUserData.type.ts";
import { sequelize } from "../../../configuration/sequelize.ts";
import { DatabaseError } from "../../../error/DatabaseError.ts";

async function deleteRows(
	sql: string,
	userId: number,
	transaction: Transaction,
): Promise<void> {
	await sequelize.query(sql, {
		type: QueryTypes.DELETE,
		replacements: { userId },
		transaction,
	});
}

/**
 * Les parties du compte (équipes, copies et journal suivent par cascade), puis ses questions, y compris celles
 * rangées dans un thème public, puis ses thèmes. Les thèmes publics n'appartiennent à personne et restent
 */
export const tunnelUserData: ProjectUserData = {
	async deleteAll(userId, transaction) {
		try {
			await deleteRows(
				"DELETE FROM tunnel_game WHERE user_id = :userId",
				userId,
				transaction,
			);
			await deleteRows(
				"DELETE FROM tunnel_question WHERE user_id = :userId",
				userId,
				transaction,
			);
			await deleteRows(
				"DELETE FROM tunnel_theme WHERE user_id = :userId",
				userId,
				transaction,
			);
		} catch (error) {
			throw new DatabaseError("Failed to delete Tunnel data", { cause: error });
		}
	},

	exportTables: [
		createSqlExportTable({
			tableName: "tunnel_theme",
			columns: ["id", "name", "icon", "color", "created_at", "updated_at"],
			sql: `
				SELECT id, name, icon, color, created_at, updated_at
				FROM tunnel_theme
				WHERE user_id = :userId
				ORDER BY id
			`,
		}),
		createSqlExportTable({
			tableName: "tunnel_question",
			columns: [
				"id",
				"theme_id",
				"difficulty",
				"statement",
				"answer",
				"explanation",
				"host_note",
				"created_at",
				"updated_at",
			],
			sql: `
				SELECT id, theme_id, difficulty, statement, answer, explanation, host_note, created_at, updated_at
				FROM tunnel_question
				WHERE user_id = :userId
				ORDER BY id
			`,
		}),
		createSqlExportTable({
			tableName: "tunnel_game",
			columns: [
				"id",
				"name",
				"status",
				"timer_enabled",
				"max_questions_per_theme",
				"exclude_used_questions",
				"is_test",
				"first_tier_percent",
				"drawn_at",
				"started_at",
				"finished_at",
				"locked_at",
				"closed_at",
				"created_at",
				"updated_at",
			],
			sql: `
				SELECT id, name, status, timer_enabled, max_questions_per_theme, exclude_used_questions, is_test,
					first_tier_percent, drawn_at, started_at, finished_at, locked_at, closed_at, created_at, updated_at
				FROM tunnel_game
				WHERE user_id = :userId
				ORDER BY id
			`,
		}),
		createSqlExportTable({
			tableName: "tunnel_team",
			columns: ["id", "game_id", "name", "color", "play_order", "created_at"],
			sql: `
				SELECT t.id, t.game_id, t.name, t.color, t.play_order, t.created_at
				FROM tunnel_team t
				JOIN tunnel_game g ON g.id = t.game_id
				WHERE g.user_id = :userId
				ORDER BY t.id
			`,
		}),
		createSqlExportTable({
			tableName: "tunnel_team_member",
			columns: ["id", "team_id", "name", "created_at"],
			sql: `
				SELECT m.id, m.team_id, m.name, m.created_at
				FROM tunnel_team_member m
				JOIN tunnel_team t ON t.id = m.team_id
				JOIN tunnel_game g ON g.id = t.game_id
				WHERE g.user_id = :userId
				ORDER BY m.id
			`,
		}),
		createSqlExportTable({
			tableName: "tunnel_game_theme",
			columns: ["id", "game_id", "name", "icon", "color", "position"],
			sql: `
				SELECT gt.id, gt.game_id, gt.name, gt.icon, gt.color, gt.position
				FROM tunnel_game_theme gt
				JOIN tunnel_game g ON g.id = gt.game_id
				WHERE g.user_id = :userId
				ORDER BY gt.id
			`,
		}),
		createSqlExportTable({
			tableName: "tunnel_game_question",
			columns: [
				"id",
				"game_theme_id",
				"position",
				"difficulty",
				"points",
				"statement",
				"answer",
				"explanation",
				"host_note",
			],
			sql: `
				SELECT gq.id, gq.game_theme_id, gq.position, gq.difficulty, gq.points, gq.statement, gq.answer,
					gq.explanation, gq.host_note
				FROM tunnel_game_question gq
				JOIN tunnel_game_theme gt ON gt.id = gq.game_theme_id
				JOIN tunnel_game g ON g.id = gt.game_id
				WHERE g.user_id = :userId
				ORDER BY gq.id
			`,
		}),
		createSqlExportTable({
			tableName: "tunnel_game_event",
			columns: [
				"id",
				"game_id",
				"seq",
				"type",
				"event_data",
				"undone_at",
				"created_at",
			],
			sql: `
				SELECT e.id, e.game_id, e.seq, e.type, e.payload AS event_data, e.undone_at, e.created_at
				FROM tunnel_game_event e
				JOIN tunnel_game g ON g.id = e.game_id
				WHERE g.user_id = :userId
				ORDER BY e.id
			`,
		}),
	],
};
