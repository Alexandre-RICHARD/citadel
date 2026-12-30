import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum.ts";
import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";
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
import { pickReplacement } from "./pickReplacement.ts";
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

function requireOneOfPhases(
	state: GameState,
	phases: readonly TurnPhaseEnum[],
): void {
	if (
		state.status !== GameStatusEnum.RUNNING ||
		state.phase === null ||
		!phases.includes(state.phase)
	)
		throw notAllowed(
			`Action expects one of phases ${phases.join(", ")}, game is in ${state.phase}`,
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
	state: GameState,
	gameThemeId: number,
): GameEventPayloadBean {
	requirePhase(state, TurnPhaseEnum.CHOOSING_THEME);
	const themeQuestions = state.themeQuestions.get(gameThemeId);
	if (themeQuestions === undefined)
		throw notAllowed("Theme is not part of this game");
	if (isThemeCompleted(themeQuestions, state.questions))
		throw notAllowed("Theme is already completed");
	return {
		type: GameEventTypeEnum.THEME_CHOSEN,
		payload: { teamId: requireActiveTeam(state), themeId: gameThemeId },
	};
}

function decideJudge(
	state: GameState,
	verdict: VerdictEnum,
): GameEventPayloadBean {
	requirePhase(state, TurnPhaseEnum.QUESTION_SHOWN);
	if (verdict === VerdictEnum.WRONG && state.wrongForbidden)
		throw notAllowed("The answer has been shown: it cannot be judged wrong");

	const questionId = requireTurnQuestion(state);
	const question = [...state.themeQuestions.values()]
		.flat()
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

// La question que l'équipe vient de réussir : la dernière en suspens de son thème
function findLastPendingQuestionId(state: GameState, themeId: number): number {
	const pending = (state.themeQuestions.get(themeId) ?? []).findLast(
		({ id }) => state.questions.get(id)?.state === QuestionStateEnum.PENDING,
	);
	if (pending === undefined) throw notAllowed("No question to cancel");
	return pending.id;
}

function requireRunningTeam(
	aggregate: GameAggregateBean,
	state: GameState,
	teamId: number,
): void {
	if (
		state.status !== GameStatusEnum.RUNNING &&
		state.status !== GameStatusEnum.PAUSED
	)
		throw notAllowed("Teams are paused during the game");
	if (!aggregate.teams.some(({ id }) => id === teamId))
		throw notAllowed("Team is not part of this game");
}

// Annuler la question affichée, ou celle que l'équipe vient de réussir si elle s'avère fausse ou ambiguë
function decideCancelQuestion(state: GameState): GameEventPayloadBean {
	requireOneOfPhases(state, [
		TurnPhaseEnum.QUESTION_SHOWN,
		TurnPhaseEnum.DECIDING,
	]);
	const themeId = state.turnThemeId ?? 0;
	const questionId =
		state.phase === TurnPhaseEnum.DECIDING
			? findLastPendingQuestionId(state, themeId)
			: requireTurnQuestion(state);
	const cancelled = (state.themeQuestions.get(themeId) ?? []).find(
		({ id }) => id === questionId,
	);
	if (cancelled === undefined) throw notAllowed("No question to cancel");
	const replacement = pickReplacement(
		state.reserves.get(themeId) ?? [],
		cancelled,
	);
	return {
		type: GameEventTypeEnum.QUESTION_CANCELLED,
		payload: {
			teamId: requireActiveTeam(state),
			themeId,
			questionId: cancelled.id,
			replacementId: replacement?.id ?? null,
		},
	};
}

/**
 * Mettre une équipe en pause : elle ne joue plus jusqu'à sa réactivation. L'équipe en plein tour le finit d'abord ;
 * il faut toujours au moins une équipe qui joue
 */
function decidePauseTeam(
	aggregate: GameAggregateBean,
	state: GameState,
	teamId: number,
): GameEventPayloadBean {
	requireRunningTeam(aggregate, state, teamId);
	if (state.pausedTeamIds.has(teamId))
		throw notAllowed("Team is already paused");
	if (
		teamId === state.activeTeamId &&
		state.phase !== TurnPhaseEnum.CHOOSING_THEME
	)
		throw notAllowed("The active team finishes its turn first");
	const playingCount = aggregate.teams.filter(
		({ id }) => id !== teamId && !state.pausedTeamIds.has(id),
	).length;
	if (playingCount === 0) throw notAllowed("At least one team must play");
	return { type: GameEventTypeEnum.TEAM_PAUSED, payload: { teamId } };
}

// Le chrono ne se règle que pendant qu'une question est affichée, et s'il est activé
function decideTimer(
	aggregate: GameAggregateBean,
	state: GameState,
	action: GameActionBean,
): GameEventPayloadBean {
	requirePhase(state, TurnPhaseEnum.QUESTION_SHOWN);
	if (!aggregate.game.settings.timerEnabled || state.timer === null)
		throw notAllowed("The timer is disabled");
	const isPaused = state.timer.pausedAt !== null;
	switch (action.type) {
		case GameActionEnum.PAUSE_TIMER:
			if (isPaused) throw notAllowed("The timer is already paused");
			return { type: GameEventTypeEnum.TIMER_PAUSED, payload: {} };
		case GameActionEnum.RESUME_TIMER:
			if (!isPaused) throw notAllowed("The timer is not paused");
			return { type: GameEventTypeEnum.TIMER_RESUMED, payload: {} };
		case GameActionEnum.EXTEND_TIMER:
			return {
				type: GameEventTypeEnum.TIMER_EXTENDED,
				payload: { seconds: action.seconds },
			};
		default:
			throw notAllowed("Unknown timer action");
	}
}

function decideShowScene(
	state: GameState,
	scene: SceneEnum | null,
): GameEventPayloadBean {
	const isDraft = state.status === GameStatusEnum.DRAFT;
	if (scene === SceneEnum.LOBBY && !isDraft)
		throw notAllowed("The lobby is only shown before the game starts");
	if ((scene === SceneEnum.BOARD || scene === SceneEnum.RANKING) && isDraft)
		throw notAllowed("The board and the ranking need a started game");
	if (scene === SceneEnum.TIER_REACHED && state.reachedTier === null)
		throw notAllowed("No tier reached");
	if (scene === null && state.coveredScene === null)
		throw notAllowed("No game scene to go back to");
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
			return decideChooseTheme(state, action.gameThemeId);
		case GameActionEnum.SHOW_QUESTION:
			requirePhase(state, TurnPhaseEnum.THEME_CHOSEN);
			return {
				type: GameEventTypeEnum.QUESTION_SHOWN,
				payload: { questionId: requireTurnQuestion(state) },
			};
		case GameActionEnum.JUDGE:
			return decideJudge(state, action.verdict);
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
		case GameActionEnum.CANCEL_QUESTION:
			return decideCancelQuestion(state);
		case GameActionEnum.PLAY_REPLACEMENT:
			requirePhase(state, TurnPhaseEnum.REPLACEMENT_CHOICE);
			return {
				type: GameEventTypeEnum.STREAK_CONTINUED,
				payload: { teamId: requireActiveTeam(state) },
			};
		case GameActionEnum.WITHDRAW:
			requirePhase(state, TurnPhaseEnum.REPLACEMENT_CHOICE);
			return {
				type: GameEventTypeEnum.TURN_WITHDRAWN,
				payload: {
					teamId: requireActiveTeam(state),
					themeId: state.turnThemeId ?? 0,
				},
			};
		case GameActionEnum.PASS_TURN:
			requireOneOfPhases(state, [
				TurnPhaseEnum.CHOOSING_THEME,
				TurnPhaseEnum.THEME_CHOSEN,
				TurnPhaseEnum.QUESTION_SHOWN,
			]);
			return {
				type: GameEventTypeEnum.TURN_PASSED,
				payload: { teamId: requireActiveTeam(state) },
			};
		case GameActionEnum.PAUSE_TEAM:
			return decidePauseTeam(aggregate, state, action.teamId);
		case GameActionEnum.RESUME_TEAM:
			requireRunningTeam(aggregate, state, action.teamId);
			if (!state.pausedTeamIds.has(action.teamId))
				throw notAllowed("Team is not paused");
			return {
				type: GameEventTypeEnum.TEAM_RESUMED,
				payload: { teamId: action.teamId },
			};
		case GameActionEnum.PAUSE_TIMER:
		case GameActionEnum.RESUME_TIMER:
		case GameActionEnum.EXTEND_TIMER:
			return decideTimer(aggregate, state, action);
		case GameActionEnum.CONTINUE_TIER:
			if (state.reachedTier === null) throw notAllowed("No tier reached");
			return {
				type: GameEventTypeEnum.TIER_CONTINUED,
				payload: { tierIndex: state.reachedTier },
			};
		case GameActionEnum.PAUSE_GAME:
			if (state.status !== GameStatusEnum.RUNNING)
				throw notAllowed("Only a running game can be paused");
			// Une question affichée se joue jusqu'au bout : c'est le chrono qu'on met en pause
			if (state.phase === TurnPhaseEnum.QUESTION_SHOWN)
				throw notAllowed("A question is on screen");
			return { type: GameEventTypeEnum.GAME_PAUSED, payload: {} };
		case GameActionEnum.RESUME_GAME:
			if (state.status !== GameStatusEnum.PAUSED || state.reachedTier !== null)
				throw notAllowed("The game is not paused");
			return { type: GameEventTypeEnum.GAME_RESUMED, payload: {} };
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
				state.status !== GameStatusEnum.PAUSED &&
				state.status !== GameStatusEnum.FINISHED
			)
				throw notAllowed("Scores are adjusted during the game or at its end");
			if (state.freePlay)
				throw notAllowed("Free play does not count: scores are locked");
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
			if (
				state.status !== GameStatusEnum.RUNNING &&
				state.status !== GameStatusEnum.PAUSED
			)
				throw notAllowed("Only a game in progress can be finished");
			return { type: GameEventTypeEnum.GAME_FINISHED, payload: {} };
		case GameActionEnum.START_FREE_PLAY:
			if (state.status !== GameStatusEnum.LOCKED || state.freePlay)
				throw notAllowed("Free play opens once, after the result is locked");
			if (
				aggregate.themes.every((theme) =>
					isThemeCompleted(
						state.themeQuestions.get(theme.id) ?? [],
						state.questions,
					),
				)
			)
				throw notAllowed("No question left to play for fun");
			return { type: GameEventTypeEnum.FREE_PLAY_STARTED, payload: {} };
		case GameActionEnum.CLOSE_GAME:
			if (state.status !== GameStatusEnum.LOCKED)
				throw notAllowed("Only a locked game can be closed");
			return { type: GameEventTypeEnum.GAME_CLOSED, payload: {} };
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
