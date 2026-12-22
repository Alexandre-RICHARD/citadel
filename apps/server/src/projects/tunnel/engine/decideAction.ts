import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";

import { ConflictError } from "../../../error/ConflictError.ts";
import type { GameActionBean } from "../bean/game/gameActionBean.type.ts";
import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import type { GameEventPayloadBean } from "../bean/game/gameEventPayloadBean.type.ts";
import { findUndoTarget } from "./findUndoTarget.ts";
import { findWinnerTeamIds } from "./findWinnerTeamIds.ts";
import { isThemeCompleted } from "./isThemeCompleted.ts";
import type { GameState } from "./type/gameState.type.ts";

function notAllowed(reason: string): ConflictError {
	return new ConflictError(TunnelErrorCodeEnum.ACTION_NOT_ALLOWED, reason);
}

function requirePhase(state: GameState, phase: TurnPhaseEnum): void {
	if (state.status !== GameStatusEnum.RUNNING || state.phase !== phase)
		throw notAllowed(
			`Action expects phase ${phase}, game is in ${state.phase}`,
		);
}

function requireActiveTeam(state: GameState): number {
	if (state.activeTeamId === null) throw notAllowed("No active team");
	return state.activeTeamId;
}

function requireTurnQuestion(state: GameState): number {
	if (state.turnQuestionId === null) throw notAllowed("No question in play");
	return state.turnQuestionId;
}

function decideChooseTheme(
	aggregate: GameAggregateBean,
	state: GameState,
	gameThemeId: number,
): GameEventPayloadBean {
	requirePhase(state, TurnPhaseEnum.CHOOSING_THEME);
	const theme = aggregate.themes.find(({ id }) => id === gameThemeId);
	if (theme === undefined) throw notAllowed("Theme is not part of this game");
	if (isThemeCompleted(theme, state.questions))
		throw notAllowed("Theme is already completed");
	return {
		type: GameEventTypeEnum.THEME_CHOSEN,
		payload: { teamId: requireActiveTeam(state), themeId: gameThemeId },
	};
}

function decideJudge(
	aggregate: GameAggregateBean,
	state: GameState,
	verdict: VerdictEnum,
): GameEventPayloadBean {
	requirePhase(state, TurnPhaseEnum.QUESTION_SHOWN);
	if (verdict === VerdictEnum.WRONG && state.wrongForbidden)
		throw notAllowed("The answer has been shown: it cannot be judged wrong");

	const questionId = requireTurnQuestion(state);
	const question = aggregate.themes
		.flatMap((theme) => theme.questions)
		.find(({ id }) => id === questionId);
	if (question === undefined) throw notAllowed("Unknown question");

	const pointsByVerdict: Record<VerdictEnum, number> = {
		[VerdictEnum.CORRECT]: question.points,
		[VerdictEnum.BONUS]: question.points + 1,
		[VerdictEnum.WRONG]: 0,
	};
	return {
		type: GameEventTypeEnum.ANSWER_JUDGED,
		payload: {
			teamId: requireActiveTeam(state),
			questionId,
			verdict,
			points: pointsByVerdict[verdict],
		},
	};
}

function decideShowScene(
	state: GameState,
	scene: SceneEnum,
): GameEventPayloadBean {
	const isDraft = state.status === GameStatusEnum.DRAFT;
	if (scene === SceneEnum.LOBBY && !isDraft)
		throw notAllowed("The lobby is only shown before the game starts");
	if ((scene === SceneEnum.BOARD || scene === SceneEnum.RANKING) && isDraft)
		throw notAllowed("The board and the ranking need a started game");
	return { type: GameEventTypeEnum.SCENE_CHANGED, payload: { scene } };
}

/**
 * Traduit une action du présentateur en l'événement à ajouter au journal, ou la refuse (409) si elle n'a pas de sens
 * à ce moment du jeu. L'équipe et la question visées viennent de l'état, jamais du corps de la requête
 */
export function decideAction(
	aggregate: GameAggregateBean,
	state: GameState,
	action: GameActionBean,
	now: Date,
): GameEventPayloadBean {
	if (state.status === GameStatusEnum.CLOSED)
		throw notAllowed("The game is closed");

	switch (action.type) {
		case GameActionEnum.CHOOSE_THEME:
			return decideChooseTheme(aggregate, state, action.gameThemeId);
		case GameActionEnum.SHOW_QUESTION:
			requirePhase(state, TurnPhaseEnum.THEME_CHOSEN);
			return {
				type: GameEventTypeEnum.QUESTION_SHOWN,
				payload: { questionId: requireTurnQuestion(state) },
			};
		case GameActionEnum.JUDGE:
			return decideJudge(aggregate, state, action.verdict);
		case GameActionEnum.CONTINUE_STREAK:
			requirePhase(state, TurnPhaseEnum.DECIDING);
			return {
				type: GameEventTypeEnum.STREAK_CONTINUED,
				payload: { teamId: requireActiveTeam(state) },
			};
		case GameActionEnum.BANK_STREAK:
			requirePhase(state, TurnPhaseEnum.DECIDING);
			return {
				type: GameEventTypeEnum.STREAK_BANKED,
				payload: {
					teamId: requireActiveTeam(state),
					themeId: state.turnThemeId ?? 0,
				},
			};
		case GameActionEnum.UNDO: {
			const target = findUndoTarget(aggregate.events, now);
			if (target === null) throw notAllowed("Nothing to undo");
			return {
				type: GameEventTypeEnum.ACTION_UNDONE,
				payload: { targetSeq: target.seq },
			};
		}
		case GameActionEnum.ADJUST_SCORE:
			if (
				state.status !== GameStatusEnum.RUNNING &&
				state.status !== GameStatusEnum.FINISHED
			)
				throw notAllowed("Scores are adjusted during the game or at its end");
			if (!aggregate.teams.some(({ id }) => id === action.teamId))
				throw notAllowed("Team is not part of this game");
			return {
				type: GameEventTypeEnum.SCORE_ADJUSTED,
				payload: {
					teamId: action.teamId,
					points: action.points,
					reason: action.reason,
				},
			};
		case GameActionEnum.SHOW_SCENE:
			return decideShowScene(state, action.scene);
		case GameActionEnum.FINISH_GAME:
			if (state.status !== GameStatusEnum.RUNNING)
				throw notAllowed("Only a running game can be finished");
			return { type: GameEventTypeEnum.GAME_FINISHED, payload: {} };
		case GameActionEnum.LOCK_RESULT:
			if (state.status !== GameStatusEnum.FINISHED)
				throw notAllowed("Only a finished game can have its result locked");
			return {
				type: GameEventTypeEnum.RESULT_LOCKED,
				payload: { winnerTeamIds: findWinnerTeamIds(state, aggregate.teams) },
			};
		default:
			throw notAllowed("Unknown action");
	}
}
