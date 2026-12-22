import type { GameBean } from "../../../bean/game/gameBean.type.ts";
import type { GameRow } from "../../../dbType/game/gameRow.type.ts";

export function fromGameRowToGameBean(row: GameRow): GameBean {
	return {
		id: row.id,
		userId: row.userId,
		name: row.name,
		code: row.code,
		recapToken: row.recapToken,
		status: row.status,
		settings: {
			timerEnabled: Boolean(row.timerEnabled),
			maxQuestionsPerTheme: row.maxQuestionsPerTheme,
			excludeUsedQuestions: Boolean(row.excludeUsedQuestions),
			isTest: Boolean(row.isTest),
			firstTierPercent: row.firstTierPercent,
		},
		drawnAt: row.drawnAt,
		startedAt: row.startedAt,
		createdAt: row.createdAt,
	};
}
