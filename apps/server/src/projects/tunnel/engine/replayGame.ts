import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";

import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import type { GameEventBean } from "../bean/game/gameEventBean.type.ts";
import type { GameThemeBean } from "../bean/game/gameThemeBean.type.ts";
import { bankTheme } from "./bankTheme.ts";
import { findCurrentQuestionId } from "./findCurrentQuestionId.ts";
import { findNextTeamId } from "./findNextTeamId.ts";
import { isThemeCompleted } from "./isThemeCompleted.ts";
import type { GameState } from "./type/gameState.type.ts";
import type { QuestionProgress } from "./type/questionProgress.type.ts";

type JudgedEvent = Extract<
	GameEventBean,
	{ type: GameEventTypeEnum.ANSWER_JUDGED }
>;

function createInitialState(aggregate: GameAggregateBean): GameState {
	const questions = new Map<number, QuestionProgress>();
	for (const theme of aggregate.themes)
		for (const question of theme.questions)
			questions.set(question.id, {
				state: QuestionStateEnum.TO_PLAY,
				pointsAwarded: null,
				answeredByTeamId: null,
				validatedByTeamId: null,
				attemptCount: 0,
			});

	const isDraft = aggregate.game.status === GameStatusEnum.DRAFT;
	return {
		status: isDraft ? GameStatusEnum.DRAFT : GameStatusEnum.RUNNING,
		phase: isDraft ? null : TurnPhaseEnum.CHOOSING_THEME,
		activeTeamId: isDraft ? null : (aggregate.teams[0]?.id ?? null),
		turnNumber: isDraft ? 0 : 1,
		turnThemeId: null,
		turnQuestionId: null,
		shownAt: null,
		wrongForbidden: false,
		successCount: 0,
		questions,
		adjustments: new Map(),
		scene: { type: isDraft ? SceneEnum.LOBBY : SceneEnum.BOARD },
		winnerTeamIds: null,
	};
}

// Rejoue un journal événement par événement, en faisant évoluer un seul état
class GameReplay {
	readonly state: GameState;

	constructor(private readonly aggregate: GameAggregateBean) {
		this.state = createInitialState(aggregate);
	}

	apply(event: GameEventBean): void {
		switch (event.type) {
			case GameEventTypeEnum.THEME_CHOSEN:
				this.state.turnThemeId = event.payload.themeId;
				this.state.phase = TurnPhaseEnum.THEME_CHOSEN;
				this.presentCurrentQuestion(event.payload.teamId);
				return;
			case GameEventTypeEnum.QUESTION_SHOWN:
				this.findProgress(event.payload.questionId).attemptCount += 1;
				this.state.shownAt = event.createdAt;
				this.state.wrongForbidden = false;
				this.state.phase = TurnPhaseEnum.QUESTION_SHOWN;
				this.state.scene = {
					type: SceneEnum.QUESTION,
					themeId: this.state.turnThemeId ?? 0,
					teamId: this.state.activeTeamId ?? 0,
					questionId: event.payload.questionId,
					shownAt: event.createdAt,
				};
				return;
			case GameEventTypeEnum.ANSWER_JUDGED:
				this.applyJudgement(event);
				return;
			case GameEventTypeEnum.STREAK_CONTINUED:
				this.state.shownAt = null;
				this.state.phase = TurnPhaseEnum.THEME_CHOSEN;
				this.presentCurrentQuestion(event.payload.teamId);
				return;
			case GameEventTypeEnum.STREAK_BANKED: {
				const { teamId, themeId } = event.payload;
				const bank = bankTheme(
					this.findTheme(themeId),
					this.state.questions,
					teamId,
				);
				this.state.scene = { type: SceneEnum.BANKED, themeId, teamId, bank };
				this.endTurn();
				this.finishIfExhausted();
				return;
			}
			case GameEventTypeEnum.SCORE_ADJUSTED: {
				const { teamId, points, reason } = event.payload;
				this.state.adjustments.set(teamId, [
					...(this.state.adjustments.get(teamId) ?? []),
					{ points, reason },
				]);
				this.state.scene = { type: SceneEnum.RANKING };
				return;
			}
			case GameEventTypeEnum.SCENE_CHANGED:
				this.state.scene = { type: event.payload.scene } as GameState["scene"];
				return;
			case GameEventTypeEnum.GAME_FINISHED:
				this.finishGame();
				this.state.scene = { type: SceneEnum.RANKING };
				return;
			case GameEventTypeEnum.RESULT_LOCKED:
				this.state.status = GameStatusEnum.LOCKED;
				this.state.winnerTeamIds = event.payload.winnerTeamIds;
				this.state.scene = {
					type: SceneEnum.VICTORY,
					winnerTeamIds: event.payload.winnerTeamIds,
				};
				return;
			case GameEventTypeEnum.ACTION_UNDONE:
				return;
			default:
				throw new Error(
					`Unknown game event type: ${(event as { type: string }).type}`,
				);
		}
	}

	// Un « Juste » annulé alors que la réponse s'est affichée : toute la salle l'a lue, « Faux » n'a plus de sens
	noteUndone(event: GameEventBean): void {
		if (
			event.type === GameEventTypeEnum.ANSWER_JUDGED &&
			event.payload.verdict !== VerdictEnum.WRONG &&
			this.state.phase === TurnPhaseEnum.QUESTION_SHOWN &&
			this.state.turnQuestionId === event.payload.questionId
		)
			this.state.wrongForbidden = true;
	}

	// Le thème choisi annonce sa question en cours : toujours la première à jouer
	private presentCurrentQuestion(teamId: number): void {
		const themeId = this.state.turnThemeId ?? 0;
		const questionId =
			findCurrentQuestionId(this.findTheme(themeId), this.state.questions) ?? 0;
		this.state.turnQuestionId = questionId;
		this.state.scene = {
			type: SceneEnum.THEME_CHOSEN,
			themeId,
			teamId,
			questionId,
		};
	}

	private applyJudgement(event: JudgedEvent): void {
		const { teamId, questionId, verdict, points } = event.payload;
		const themeId = this.state.turnThemeId ?? 0;

		if (verdict === VerdictEnum.WRONG) {
			this.state.scene = { type: SceneEnum.WRONG_ANSWER, themeId, teamId };
			this.endTurn();
			return;
		}

		const progress = this.findProgress(questionId);
		progress.state = QuestionStateEnum.PENDING;
		progress.pointsAwarded = points;
		progress.answeredByTeamId = teamId;
		this.state.successCount += 1;

		const theme = this.findTheme(themeId);
		const nextQuestionId = findCurrentQuestionId(theme, this.state.questions);
		const scene = {
			type: SceneEnum.CORRECT_ANSWER,
			themeId,
			teamId,
			questionId,
			verdict,
			pointsAwarded: points,
			nextQuestionId,
		} as const;

		if (nextQuestionId !== null) {
			this.state.phase = TurnPhaseEnum.DECIDING;
			this.state.scene = { ...scene, bank: null };
			return;
		}

		// La dernière question du thème : la cagnotte est encaissée d'office et le tour passe
		this.state.scene = {
			...scene,
			bank: bankTheme(theme, this.state.questions, teamId),
		};
		this.endTurn();
		this.finishIfExhausted();
	}

	private endTurn(): void {
		this.state.activeTeamId = findNextTeamId(
			this.aggregate.teams,
			this.state.activeTeamId,
		);
		this.state.phase = TurnPhaseEnum.CHOOSING_THEME;
		this.state.turnNumber += 1;
		this.state.turnThemeId = null;
		this.state.turnQuestionId = null;
		this.state.shownAt = null;
		this.state.wrongForbidden = false;
		this.state.successCount = 0;
	}

	private finishGame(): void {
		this.state.status = GameStatusEnum.FINISHED;
		this.state.phase = TurnPhaseEnum.OVER;
		this.state.activeTeamId = null;
		this.state.turnThemeId = null;
		this.state.turnQuestionId = null;
		this.state.shownAt = null;
	}

	// Plus aucune question à jouer : la partie se termine d'elle-même
	private finishIfExhausted(): void {
		if (
			this.aggregate.themes.every((theme) =>
				isThemeCompleted(theme, this.state.questions),
			)
		)
			this.finishGame();
	}

	private findTheme(themeId: number): GameThemeBean {
		const theme = this.aggregate.themes.find(({ id }) => id === themeId);
		// Le journal ne contient que des événements validés contre cette même partie
		if (theme === undefined)
			throw new Error(`Game event refers to an unknown theme: ${themeId}`);
		return theme;
	}

	private findProgress(questionId: number): QuestionProgress {
		const progress = this.state.questions.get(questionId);
		if (progress === undefined)
			throw new Error(
				`Game event refers to an unknown question: ${questionId}`,
			);
		return progress;
	}
}

/**
 * L'état d'une partie, recalculé en rejouant son journal dans l'ordre. Un événement annulé est ignoré : annuler une
 * action ne demande donc aucune logique inverse. Une partie compte quelques centaines d'événements au plus
 */
export function replayGame(aggregate: GameAggregateBean): GameState {
	const replay = new GameReplay(aggregate);

	for (const event of aggregate.events) {
		if (event.undoneAt === null) replay.apply(event);
		else replay.noteUndone(event);
	}

	if (aggregate.game.status === GameStatusEnum.CLOSED)
		replay.state.status = GameStatusEnum.CLOSED;
	return replay.state;
}
