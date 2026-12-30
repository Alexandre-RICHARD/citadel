import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";

import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import type { GameEventBean } from "../bean/game/gameEventBean.type.ts";
import type { GameQuestionBean } from "../bean/game/gameQuestionBean.type.ts";
import { bankTheme } from "./bankTheme.ts";
import { computeTeamScore } from "./computeTeamScore.ts";
import { findCurrentQuestionId } from "./findCurrentQuestionId.ts";
import { findNextTeamId } from "./findNextTeamId.ts";
import { findReachedTier } from "./findReachedTier.ts";
import { findWinnerTeamIds } from "./findWinnerTeamIds.ts";
import { isThemeCompleted } from "./isThemeCompleted.ts";
import { isTurnEndScene } from "./isTurnEndScene.ts";
import type { GameState } from "./type/gameState.type.ts";
import type { QuestionProgress } from "./type/questionProgress.type.ts";

// Les scènes que le présentateur montre par-dessus le jeu, sans le faire avancer
const COVERING_SCENES = new Set([
	SceneEnum.RULES,
	SceneEnum.BOARD,
	SceneEnum.RANKING,
]);

// Celles du jeu, que le présentateur retrouve après avoir montré autre chose
const RESUMABLE_SCENES = new Set([
	SceneEnum.THEME_CHOSEN,
	SceneEnum.QUESTION,
	SceneEnum.CORRECT_ANSWER,
	SceneEnum.WRONG_ANSWER,
	SceneEnum.BANKED,
	SceneEnum.QUESTION_CANCELLED,
	SceneEnum.TIER_REACHED,
	SceneEnum.PAUSE,
]);

type EventOf<Type extends GameEventTypeEnum> = Extract<
	GameEventBean,
	{ type: Type }
>;

function createProgress(): QuestionProgress {
	return {
		state: QuestionStateEnum.TO_PLAY,
		pointsAwarded: null,
		answeredByTeamId: null,
		validatedByTeamId: null,
		attemptCount: 0,
	};
}

function createInitialState(aggregate: GameAggregateBean): GameState {
	const questions = new Map<number, QuestionProgress>();
	const themeQuestions = new Map<number, GameQuestionBean[]>();
	const reserves = new Map<number, GameQuestionBean[]>();
	for (const theme of aggregate.themes) {
		for (const question of [...theme.questions, ...theme.reserve])
			questions.set(question.id, createProgress());
		themeQuestions.set(theme.id, [...theme.questions]);
		reserves.set(theme.id, [...theme.reserve]);
	}

	const isDraft = aggregate.game.status === GameStatusEnum.DRAFT;
	return {
		status: isDraft ? GameStatusEnum.DRAFT : GameStatusEnum.RUNNING,
		phase: isDraft ? null : TurnPhaseEnum.CHOOSING_THEME,
		activeTeamId: isDraft ? null : (aggregate.teams[0]?.id ?? null),
		turnNumber: isDraft ? 0 : 1,
		turnThemeId: null,
		turnQuestionId: null,
		timer: null,
		wrongForbidden: false,
		successCount: 0,
		questions,
		themeQuestions,
		reserves,
		adjustments: new Map(),
		pausedTeamIds: new Set(),
		tierIndex: 0,
		reachedTier: null,
		pausedScene: null,
		coveredScene: null,
		scene: { type: isDraft ? SceneEnum.LOBBY : SceneEnum.BOARD },
		winnerTeamIds: null,
		freePlay: false,
		officialScores: null,
	};
}

// Rejoue un journal événement par événement, en faisant évoluer un seul état
class GameReplay {
	readonly state: GameState;

	constructor(private readonly aggregate: GameAggregateBean) {
		this.state = createInitialState(aggregate);
	}

	apply(event: GameEventBean): void {
		const previousScene = this.state.scene;
		this.applyEvent(event);
		// Le jeu a avancé : la scène recouverte n'est plus d'actualité. Un ajustement montre le classement sans avancer
		if (
			event.type !== GameEventTypeEnum.SCENE_CHANGED &&
			event.type !== GameEventTypeEnum.SCORE_ADJUSTED &&
			this.state.scene !== previousScene
		)
			this.state.coveredScene = null;
	}

	private applyEvent(event: GameEventBean): void {
		switch (event.type) {
			case GameEventTypeEnum.THEME_CHOSEN:
				this.state.turnThemeId = event.payload.themeId;
				this.state.phase = TurnPhaseEnum.THEME_CHOSEN;
				this.presentCurrentQuestion(event.payload.teamId);
				return;
			case GameEventTypeEnum.QUESTION_SHOWN:
				this.showQuestion(event);
				return;
			case GameEventTypeEnum.ANSWER_JUDGED:
				this.applyJudgement(event);
				return;
			case GameEventTypeEnum.STREAK_CONTINUED:
				this.state.timer = null;
				this.state.phase = TurnPhaseEnum.THEME_CHOSEN;
				this.presentCurrentQuestion(event.payload.teamId);
				return;
			case GameEventTypeEnum.STREAK_BANKED:
				this.bankAndEndTurn(event.payload.themeId, event.payload.teamId);
				return;
			case GameEventTypeEnum.QUESTION_CANCELLED:
				this.cancelQuestion(event);
				return;
			case GameEventTypeEnum.TURN_WITHDRAWN:
				this.withdraw(event);
				return;
			case GameEventTypeEnum.TURN_PASSED:
				this.state.scene = { type: SceneEnum.BOARD };
				this.endTurn();
				return;
			case GameEventTypeEnum.TEAM_PAUSED:
				this.state.pausedTeamIds.add(event.payload.teamId);
				// L'équipe qui allait choisir son thème laisse la main ; une équipe en plein tour le finit d'abord
				if (event.payload.teamId === this.state.activeTeamId)
					this.state.activeTeamId = this.findNextTeamId();
				return;
			case GameEventTypeEnum.TEAM_RESUMED:
				this.state.pausedTeamIds.delete(event.payload.teamId);
				return;
			case GameEventTypeEnum.TIMER_PAUSED:
				if (this.state.timer !== null)
					this.state.timer.pausedAt = event.createdAt;
				return;
			case GameEventTypeEnum.TIMER_RESUMED:
				this.resumeTimer(event.createdAt);
				return;
			case GameEventTypeEnum.TIMER_EXTENDED:
				if (this.state.timer !== null)
					this.state.timer.extraSeconds += event.payload.seconds;
				return;
			case GameEventTypeEnum.TIER_CONTINUED:
				this.state.tierIndex = event.payload.tierIndex + 1;
				this.state.reachedTier = null;
				this.state.status = GameStatusEnum.RUNNING;
				this.state.scene = this.state.pausedScene ?? { type: SceneEnum.BOARD };
				this.state.pausedScene = null;
				return;
			case GameEventTypeEnum.GAME_PAUSED:
				this.state.pausedScene = this.state.coveredScene ?? this.state.scene;
				this.state.status = GameStatusEnum.PAUSED;
				this.state.scene = { type: SceneEnum.PAUSE };
				return;
			case GameEventTypeEnum.GAME_RESUMED:
				this.state.scene = this.state.pausedScene ?? { type: SceneEnum.BOARD };
				this.state.pausedScene = null;
				this.state.status = GameStatusEnum.RUNNING;
				return;
			case GameEventTypeEnum.SCORE_ADJUSTED: {
				const { teamId, points, reason } = event.payload;
				this.state.adjustments.set(teamId, [
					...(this.state.adjustments.get(teamId) ?? []),
					{ points, reason },
				]);
				this.changeScene(SceneEnum.RANKING);
				this.checkTierDuringTurn();
				return;
			}
			case GameEventTypeEnum.SCENE_CHANGED:
				this.changeScene(event.payload.scene);
				return;
			case GameEventTypeEnum.GAME_FINISHED:
				this.finishGame();
				this.state.scene = { type: SceneEnum.RANKING };
				return;
			case GameEventTypeEnum.RESULT_LOCKED:
				this.state.officialScores = new Map(
					this.aggregate.teams.map(({ id }) => [
						id,
						computeTeamScore(this.state, id),
					]),
				);
				this.state.status = GameStatusEnum.LOCKED;
				this.state.winnerTeamIds = event.payload.winnerTeamIds;
				this.state.scene = {
					type: SceneEnum.VICTORY,
					winnerTeamIds: event.payload.winnerTeamIds,
				};
				return;
			case GameEventTypeEnum.FREE_PLAY_STARTED:
				this.startFreePlay();
				return;
			case GameEventTypeEnum.GAME_CLOSED:
				this.state.status = GameStatusEnum.CLOSED;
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
			findCurrentQuestionId(
				this.themeQuestions(themeId),
				this.state.questions,
			) ?? 0;
		this.state.turnQuestionId = questionId;
		this.state.scene = {
			type: SceneEnum.THEME_CHOSEN,
			themeId,
			teamId,
			questionId,
		};
	}

	private showQuestion(event: EventOf<GameEventTypeEnum.QUESTION_SHOWN>): void {
		const { questionId } = event.payload;
		this.findProgress(questionId).attemptCount += 1;
		this.state.turnQuestionId = questionId;
		this.state.timer = {
			shownAt: event.createdAt,
			durationSeconds: this.findQuestion(questionId).timerSeconds,
			pausedAt: null,
			pausedMs: 0,
			extraSeconds: 0,
		};
		this.state.wrongForbidden = false;
		this.state.phase = TurnPhaseEnum.QUESTION_SHOWN;
		this.state.scene = {
			type: SceneEnum.QUESTION,
			themeId: this.state.turnThemeId ?? 0,
			teamId: this.state.activeTeamId ?? 0,
			questionId,
		};
	}

	private resumeTimer(at: Date): void {
		const { timer } = this.state;
		if (timer?.pausedAt == null) return;
		timer.pausedMs += at.getTime() - timer.pausedAt.getTime();
		timer.pausedAt = null;
	}

	private applyJudgement(
		event: EventOf<GameEventTypeEnum.ANSWER_JUDGED>,
	): void {
		const { teamId, questionId, verdict, points } = event.payload;
		const themeId = this.state.turnThemeId ?? 0;

		if (verdict === VerdictEnum.WRONG) {
			this.state.scene = {
				type: SceneEnum.WRONG_ANSWER,
				themeId,
				teamId,
				questionId,
			};
			this.endTurn();
			return;
		}

		const progress = this.findProgress(questionId);
		progress.state = QuestionStateEnum.PENDING;
		progress.pointsAwarded = points;
		progress.answeredByTeamId = teamId;
		this.state.successCount += 1;
		this.state.timer = null;

		const themeQuestions = this.themeQuestions(themeId);
		const nextQuestionId = findCurrentQuestionId(
			themeQuestions,
			this.state.questions,
		);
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
			bank: bankTheme(themeQuestions, this.state.questions, teamId),
		};
		this.endTurn();
		this.finishIfExhausted();
		this.checkTier();
	}

	/**
	 * La question est retirée sans pénalité : si l'équipe l'avait réussie, ses points sortent de la cagnotte. Sa
	 * remplaçante, tirée de la réserve, prend sa place. S'il ne reste plus rien à jouer dans le thème, l'équipe active
	 * encaisse ce qui reste en suspens (sinon ces points resteraient bloqués) ; sinon, elle choisit de jouer la suite
	 * ou de se retirer
	 */
	private cancelQuestion(
		event: EventOf<GameEventTypeEnum.QUESTION_CANCELLED>,
	): void {
		const { teamId, themeId, questionId, replacementId } = event.payload;
		const progress = this.findProgress(questionId);
		if (progress.state === QuestionStateEnum.PENDING) {
			this.state.successCount -= 1;
			progress.state = QuestionStateEnum.TO_PLAY;
			progress.pointsAwarded = null;
			progress.answeredByTeamId = null;
		}

		const reserve = this.state.reserves.get(themeId) ?? [];
		const replacement = reserve.find(({ id }) => id === replacementId);
		this.state.reserves.set(
			themeId,
			reserve.filter(({ id }) => id !== replacementId),
		);
		this.state.themeQuestions.set(
			themeId,
			this.themeQuestions(themeId).flatMap((question) => {
				if (question.id !== questionId) return [question];
				return replacement === undefined ? [] : [replacement];
			}),
		);

		this.state.timer = null;
		this.state.wrongForbidden = false;
		const nextQuestionId = findCurrentQuestionId(
			this.themeQuestions(themeId),
			this.state.questions,
		);
		if (nextQuestionId === null) {
			this.bankAndEndTurn(themeId, teamId);
			return;
		}
		this.state.turnQuestionId = nextQuestionId;
		this.state.phase = TurnPhaseEnum.REPLACEMENT_CHOICE;
		this.state.scene = {
			type: SceneEnum.QUESTION_CANCELLED,
			themeId,
			teamId,
			nextQuestionId,
		};
	}

	// Se retirer après une annulation : l'équipe n'encaisse que si elle a déjà réussi une question pendant ce tour
	private withdraw(event: EventOf<GameEventTypeEnum.TURN_WITHDRAWN>): void {
		const { teamId, themeId } = event.payload;
		if (this.state.successCount > 0) {
			this.bankAndEndTurn(themeId, teamId);
			return;
		}
		this.state.scene = { type: SceneEnum.BOARD };
		this.endTurn();
	}

	private bankAndEndTurn(themeId: number, teamId: number): void {
		const bank = bankTheme(
			this.themeQuestions(themeId),
			this.state.questions,
			teamId,
		);
		this.state.scene =
			bank.points > 0
				? { type: SceneEnum.BANKED, themeId, teamId, bank }
				: { type: SceneEnum.BOARD };
		this.endTurn();
		this.finishIfExhausted();
		this.checkTier();
	}

	private endTurn(): void {
		this.state.activeTeamId = this.findNextTeamId();
		this.state.phase = TurnPhaseEnum.CHOOSING_THEME;
		this.state.turnNumber += 1;
		this.state.turnThemeId = null;
		this.state.turnQuestionId = null;
		this.state.timer = null;
		this.state.wrongForbidden = false;
		this.state.successCount = 0;
	}

	private findNextTeamId(): number | null {
		return findNextTeamId(
			this.aggregate.teams,
			this.state.activeTeamId,
			this.state.pausedTeamIds,
		);
	}

	// Les tours reprennent pour le plaisir, avec l'équipe qui suit la dernière à avoir joué
	private startFreePlay(): void {
		this.state.freePlay = true;
		this.state.status = GameStatusEnum.RUNNING;
		this.state.phase = TurnPhaseEnum.CHOOSING_THEME;
		this.state.activeTeamId = this.findNextTeamId();
		this.state.turnNumber += 1;
		this.state.scene = { type: SceneEnum.BOARD };
	}

	// Hors compétition, la fin ramène au résultat verrouillé, déjà officiel
	private finishGame(): void {
		this.state.status = this.state.freePlay
			? GameStatusEnum.LOCKED
			: GameStatusEnum.FINISHED;
		this.state.phase = TurnPhaseEnum.OVER;
		this.state.activeTeamId = null;
		this.state.turnThemeId = null;
		this.state.turnQuestionId = null;
		this.state.timer = null;
		this.state.reachedTier = null;
		this.state.pausedScene = null;
	}

	// Plus aucune question à jouer : la partie se termine d'elle-même
	private finishIfExhausted(): void {
		if (
			this.aggregate.themes.every((theme) =>
				isThemeCompleted(this.themeQuestions(theme.id), this.state.questions),
			)
		)
			this.finishGame();
	}

	/**
	 * Une équipe vient d'atteindre une cible : la partie se met en pause. La scène ne change pas, pour que la salle
	 * voie d'abord ce qui vient d'être encaissé ; le présentateur affiche ensuite le menu du palier
	 */
	private checkTier(): void {
		if (this.state.status !== GameStatusEnum.RUNNING || this.state.freePlay)
			return;
		const reached = findReachedTier(
			this.state,
			this.aggregate.teams,
			this.aggregate.game.settings.firstTierPercent,
		);
		if (reached === null) return;
		this.state.reachedTier = reached;
		this.state.status = GameStatusEnum.PAUSED;
	}

	// Un ajustement peut atteindre un palier en plein tour : la question interrompue revient après le menu
	private checkTierDuringTurn(): void {
		const { coveredScene, reachedTier } = this.state;
		this.checkTier();
		if (
			this.state.reachedTier !== reachedTier &&
			coveredScene !== null &&
			!isTurnEndScene(coveredScene)
		)
			this.state.pausedScene = coveredScene;
	}

	// Après le résultat d'un tour : le plateau, pour le tour suivant, ou le classement si la partie est finie
	private isMovingOn(scene: SceneEnum): boolean {
		return (
			isTurnEndScene(this.state.coveredScene ?? this.state.scene) &&
			scene ===
				(this.state.phase === TurnPhaseEnum.OVER
					? SceneEnum.RANKING
					: SceneEnum.BOARD)
		);
	}

	private changeScene(scene: SceneEnum | null): void {
		if (scene === null) {
			this.state.scene = this.state.coveredScene ?? this.state.scene;
			this.state.coveredScene = null;
			return;
		}
		if (!COVERING_SCENES.has(scene) || this.isMovingOn(scene))
			this.state.coveredScene = null;
		else if (!COVERING_SCENES.has(this.state.scene.type))
			this.state.coveredScene = RESUMABLE_SCENES.has(this.state.scene.type)
				? this.state.scene
				: null;
		if (scene === SceneEnum.TIER_REACHED) {
			this.state.scene = {
				type: SceneEnum.TIER_REACHED,
				tierIndex: this.state.reachedTier ?? 0,
				teamId: findWinnerTeamIds(this.state, this.aggregate.teams)[0] ?? 0,
			};
			return;
		}
		this.state.scene = { type: scene } as GameState["scene"];
	}

	private themeQuestions(themeId: number): GameQuestionBean[] {
		const themeQuestions = this.state.themeQuestions.get(themeId);
		// Le journal ne contient que des événements validés contre cette même partie
		if (themeQuestions === undefined)
			throw new Error(`Game event refers to an unknown theme: ${themeId}`);
		return themeQuestions;
	}

	private findQuestion(questionId: number): GameQuestionBean {
		for (const theme of this.aggregate.themes) {
			const question = [...theme.questions, ...theme.reserve].find(
				({ id }) => id === questionId,
			);
			if (question !== undefined) return question;
		}
		throw new Error(`Game event refers to an unknown question: ${questionId}`);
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
 * action ne demande donc aucune logique inverse. Une partie compte quelques centaines d'événements au plus.
 * observe : appelé après chaque événement joué, avec l'état du moment (le même objet, qui continue d'évoluer)
 */
export function replayGame(
	aggregate: GameAggregateBean,
	observe?: (event: GameEventBean, state: GameState) => void,
): GameState {
	const replay = new GameReplay(aggregate);

	for (const event of aggregate.events) {
		if (event.undoneAt === null) {
			replay.apply(event);
			observe?.(event, replay.state);
		} else replay.noteUndone(event);
	}

	if (aggregate.game.status === GameStatusEnum.CLOSED)
		replay.state.status = GameStatusEnum.CLOSED;
	return replay.state;
}
