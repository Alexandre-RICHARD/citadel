import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits.ts";

import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import { computeTeamScore } from "../engine/computeTeamScore.ts";
import { computeThemePot } from "../engine/computeThemePot.ts";
import { findUndoTarget } from "../engine/findUndoTarget.ts";
import { isThemeCompleted } from "../engine/isThemeCompleted.ts";
import type { GameState } from "../engine/type/gameState.type.ts";

// Toute la partie pour son présentateur : réponses, notes privées et réserve comprises
export function buildHostGameDto(
	aggregate: GameAggregateBean,
	state: GameState,
	now: Date,
	viewerCount: number,
): HostGameDto {
	const { game } = aggregate;
	const undoTarget = findUndoTarget(aggregate.events, now);

	return {
		id: game.id,
		name: game.name,
		code: game.code,
		recapToken: game.recapToken,
		status: state.status,
		settings: game.settings,
		drawnAt: game.drawnAt?.toISOString() ?? null,
		themes: aggregate.themes.map((theme) => ({
			id: theme.id,
			sourceThemeId: theme.sourceThemeId,
			name: theme.name,
			icon: theme.icon,
			color: theme.color,
			reserveCount: theme.reserveCount,
			availableCount: theme.availableCount,
			pot: computeThemePot(theme, state.questions),
			isCompleted: isThemeCompleted(theme, state.questions),
			questions: theme.questions.map((question) => {
				const progress = state.questions.get(question.id);
				return {
					...question,
					state: progress?.state ?? QuestionStateEnum.TO_PLAY,
					pointsAwarded: progress?.pointsAwarded ?? null,
					answeredByTeamId: progress?.answeredByTeamId ?? null,
					validatedByTeamId: progress?.validatedByTeamId ?? null,
					attemptCount: progress?.attemptCount ?? 0,
				};
			}),
		})),
		teams: aggregate.teams.map((team) => ({
			...team,
			score: computeTeamScore(state, team.id),
			adjustments: state.adjustments.get(team.id) ?? [],
		})),
		play:
			state.status === GameStatusEnum.DRAFT || state.phase === null
				? null
				: {
						phase: state.phase,
						activeTeamId: state.activeTeamId,
						themeId: state.turnThemeId,
						questionId: state.turnQuestionId,
						shownAt: state.shownAt?.toISOString() ?? null,
						wrongForbidden: state.wrongForbidden,
						successCount: state.successCount,
						turnNumber: state.turnNumber,
					},
		lastSeq: aggregate.events.at(-1)?.seq ?? 0,
		undoable:
			undoTarget === null
				? null
				: {
						type: undoTarget.type,
						expiresAt: new Date(
							undoTarget.createdAt.getTime() + gameLimits.undoWindowMs,
						).toISOString(),
					},
		scene: state.scene.type,
		viewerCount,
		serverNow: now.toISOString(),
	};
}
