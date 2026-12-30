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
import { buildGameStatsDto } from "../stats/buildGameStatsDto.ts";
import { buildQuestionTimerDto } from "./buildQuestionTimerDto.ts";
import { buildTierStatusDto } from "./buildTierStatusDto.ts";
import { buildTurnEndDto } from "./buildTurnEndDto.ts";

// Toute la partie pour son présentateur : réponses, notes privées et réserve comprises
export function buildHostGameDto(
	aggregate: GameAggregateBean,
	state: GameState,
	now: Date,
	viewerCount: number,
	cheatAttemptCount: number,
): HostGameDto {
	const { game } = aggregate;
	const undoTarget = findUndoTarget(aggregate.events, now);
	const isStarted = state.status !== GameStatusEnum.DRAFT;

	return {
		id: game.id,
		name: game.name,
		code: game.code,
		recapToken: game.recapToken,
		status: state.status,
		freePlay: state.freePlay,
		settings: game.settings,
		drawnAt: game.drawnAt?.toISOString() ?? null,
		startedAt: game.startedAt?.toISOString() ?? null,
		themes: aggregate.themes.map((theme) => {
			// L'ordre en jeu : une question annulée en sort, sa remplaçante prend sa place
			const themeQuestions = state.themeQuestions.get(theme.id) ?? [];
			return {
				id: theme.id,
				sourceThemeId: theme.sourceThemeId,
				name: theme.name,
				icon: theme.icon,
				color: theme.color,
				reserveCount: state.reserves.get(theme.id)?.length ?? 0,
				availableCount: theme.availableCount,
				pot: computeThemePot(themeQuestions, state.questions),
				isCompleted:
					isStarted && isThemeCompleted(themeQuestions, state.questions),
				questions: themeQuestions.map((question, index) => {
					const progress = state.questions.get(question.id);
					return {
						...question,
						// La place dans l'ordre en jeu : une remplaçante, venue de la réserve, n'a pas de position tirée
						position: index + 1,
						state: progress?.state ?? QuestionStateEnum.TO_PLAY,
						pointsAwarded: progress?.pointsAwarded ?? null,
						answeredByTeamId: progress?.answeredByTeamId ?? null,
						validatedByTeamId: progress?.validatedByTeamId ?? null,
						attemptCount: progress?.attemptCount ?? 0,
					};
				}),
			};
		}),
		teams: aggregate.teams.map((team) => ({
			...team,
			isPaused: state.pausedTeamIds.has(team.id),
			score: computeTeamScore(state, team.id),
			adjustments: state.adjustments.get(team.id) ?? [],
		})),
		play:
			!isStarted || state.phase === null
				? null
				: {
						phase: state.phase,
						activeTeamId: state.activeTeamId,
						themeId: state.turnThemeId,
						questionId: state.turnQuestionId,
						timer:
							game.settings.timerEnabled && state.timer !== null
								? buildQuestionTimerDto(state.timer)
								: null,
						wrongForbidden: state.wrongForbidden,
						successCount: state.successCount,
						turnNumber: state.turnNumber,
					},
		tiers: buildTierStatusDto(aggregate, state),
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
		isPlaySceneCovered: state.coveredScene !== null,
		turnEnd: buildTurnEndDto(state),
		viewerCount,
		cheatAttemptCount,
		stats:
			state.status === GameStatusEnum.LOCKED
				? buildGameStatsDto(aggregate)
				: null,
		serverNow: now.toISOString(),
	};
}
