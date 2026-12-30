import type { PublicGameDto } from "@citadel/specs/src/projects/tunnel/dto/public/publicGameDto.type.ts";
import type { PublicSceneDto } from "@citadel/specs/src/projects/tunnel/dto/public/publicSceneDto.type.ts";
import type { PublicThemeDto } from "@citadel/specs/src/projects/tunnel/dto/public/publicThemeDto.type.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";

import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import type { GameThemeBean } from "../bean/game/gameThemeBean.type.ts";
import { computeTeamScore } from "../engine/computeTeamScore.ts";
import { computeThemePot } from "../engine/computeThemePot.ts";
import { findCurrentQuestionId } from "../engine/findCurrentQuestionId.ts";
import { isThemeCompleted } from "../engine/isThemeCompleted.ts";
import type { BankResult } from "../engine/type/bankResult.type.ts";
import type { GameState } from "../engine/type/gameState.type.ts";
import { buildGameStatsDto } from "../stats/buildGameStatsDto.ts";
import { buildQuestionTimerDto } from "./buildQuestionTimerDto.ts";
import { buildTierStatusDto } from "./buildTierStatusDto.ts";
import { findGameQuestion } from "./findGameQuestion.ts";

// L'ordre en jeu d'un thème : une question annulée en sort, sa remplaçante prend sa place
function liveQuestions(state: GameState, themeId: number) {
	return state.themeQuestions.get(themeId) ?? [];
}

function computeLivePot(state: GameState, themeId: number): number {
	return computeThemePot(liveQuestions(state, themeId), state.questions);
}

function buildPublicTheme(
	aggregate: GameAggregateBean,
	state: GameState,
	theme: GameThemeBean,
): PublicThemeDto {
	const isDrawn = aggregate.game.drawnAt !== null;
	const themeQuestions = liveQuestions(state, theme.id);
	let validatedPoints = 0;
	let remainingPoints = 0;
	let remainingCount = 0;

	const questions = themeQuestions.map((question) => {
		const progress = state.questions.get(question.id);
		const isValidated = progress?.state === QuestionStateEnum.VALIDATED;
		const isAnswered =
			isValidated || progress?.state === QuestionStateEnum.PENDING;
		if (isValidated) validatedPoints += progress.pointsAwarded ?? 0;
		else remainingCount += 1;
		if (progress?.state === QuestionStateEnum.TO_PLAY)
			remainingPoints += question.points;

		// Une question réussie se dévoile, même en suspens : la salle a déjà lu sa réponse. Une question ratée reste secrète
		return {
			state: progress?.state ?? QuestionStateEnum.TO_PLAY,
			answeredByTeamId: isAnswered ? progress.answeredByTeamId : null,
			validatedByTeamId: isValidated ? progress.validatedByTeamId : null,
			pointsAwarded: isValidated ? progress.pointsAwarded : null,
			statement: isAnswered ? question.statement : null,
			answer: isAnswered ? question.answer : null,
			explanation: isAnswered ? question.explanation : null,
		};
	});

	const currentQuestionId = findCurrentQuestionId(
		themeQuestions,
		state.questions,
	);
	const currentAttempts =
		currentQuestionId === null
			? 0
			: (state.questions.get(currentQuestionId)?.attemptCount ?? 0);

	return {
		id: theme.id,
		name: theme.name,
		icon: theme.icon,
		color: theme.color,
		questionCount: isDrawn
			? themeQuestions.length
			: Math.min(
					theme.availableCount,
					aggregate.game.settings.maxQuestionsPerTheme,
				),
		remainingCount,
		validatedPoints,
		pot: computeThemePot(themeQuestions, state.questions),
		remainingPoints,
		isCompleted:
			state.status !== GameStatusEnum.DRAFT &&
			isThemeCompleted(themeQuestions, state.questions),
		currentAttempt: currentAttempts + 1,
		questions,
	};
}

function toPublicBank(state: GameState, teamId: number, bank: BankResult) {
	return { ...bank, score: computeTeamScore(state, teamId) };
}

function buildPublicScene(
	aggregate: GameAggregateBean,
	state: GameState,
): PublicSceneDto {
	const { scene } = state;
	switch (scene.type) {
		case SceneEnum.THEME_CHOSEN: {
			const question = findGameQuestion(aggregate, scene.questionId);
			return {
				type: scene.type,
				themeId: scene.themeId,
				teamId: scene.teamId,
				difficulty: question.difficulty,
				attempt: (state.questions.get(question.id)?.attemptCount ?? 0) + 1,
				pot: computeLivePot(state, scene.themeId),
			};
		}
		case SceneEnum.QUESTION: {
			const question = findGameQuestion(aggregate, scene.questionId);
			const pot = computeLivePot(state, scene.themeId);
			return {
				type: scene.type,
				themeId: scene.themeId,
				teamId: scene.teamId,
				difficulty: question.difficulty,
				attempt: state.questions.get(question.id)?.attemptCount ?? 1,
				points: question.points,
				pointsAtStake: pot + question.points,
				statement: question.statement,
				timer:
					aggregate.game.settings.timerEnabled && state.timer !== null
						? buildQuestionTimerDto(state.timer)
						: null,
			};
		}
		case SceneEnum.CORRECT_ANSWER: {
			const question = findGameQuestion(aggregate, scene.questionId);
			return {
				type: scene.type,
				themeId: scene.themeId,
				teamId: scene.teamId,
				difficulty: question.difficulty,
				verdict: scene.verdict,
				pointsAwarded: scene.pointsAwarded,
				statement: question.statement,
				answer: question.answer,
				explanation: question.explanation,
				pot: computeLivePot(state, scene.themeId),
				nextDifficulty:
					scene.nextQuestionId === null
						? null
						: findGameQuestion(aggregate, scene.nextQuestionId).difficulty,
				bank:
					scene.bank === null
						? null
						: toPublicBank(state, scene.teamId, scene.bank),
			};
		}
		case SceneEnum.WRONG_ANSWER:
			return {
				type: scene.type,
				themeId: scene.themeId,
				teamId: scene.teamId,
				difficulty: findGameQuestion(aggregate, scene.questionId).difficulty,
				pot: computeLivePot(state, scene.themeId),
			};
		case SceneEnum.QUESTION_CANCELLED:
			return {
				type: scene.type,
				themeId: scene.themeId,
				teamId: scene.teamId,
				pot: computeLivePot(state, scene.themeId),
				nextDifficulty: findGameQuestion(aggregate, scene.nextQuestionId)
					.difficulty,
				canBank: state.successCount > 0,
			};
		case SceneEnum.TIER_REACHED: {
			const tiers = buildTierStatusDto(aggregate, state);
			return {
				...scene,
				percent: tiers?.percents[scene.tierIndex] ?? 0,
				target: tiers?.targets[scene.tierIndex] ?? 0,
			};
		}
		case SceneEnum.BANKED:
			return { ...scene, bank: toPublicBank(state, scene.teamId, scene.bank) };
		default:
			return scene;
	}
}

function findNextTier(
	aggregate: GameAggregateBean,
	state: GameState,
): PublicGameDto["nextTier"] {
	const tiers = buildTierStatusDto(aggregate, state);
	const percent = tiers?.percents[state.tierIndex];
	const target = tiers?.targets[state.tierIndex];
	if (percent === undefined || target === undefined) return null;
	return { percent, target };
}

/**
 * Ce que reçoit tout écran qui a le code. Les joueurs liront tout ce qui arrive dans leur navigateur : rien ne sort
 * ici que l'écran ne doive montrer (ni réponse d'une question ratée, ni niveau des questions à venir, ni note privée)
 */
export function buildPublicGameDto(
	aggregate: GameAggregateBean,
	state: GameState,
	now: Date,
): PublicGameDto {
	const { game } = aggregate;
	return {
		name: game.name,
		code: game.code,
		status: state.status,
		freePlay: state.freePlay,
		timerEnabled: game.settings.timerEnabled,
		isTest: game.settings.isTest,
		isDrawn: game.drawnAt !== null,
		themes: aggregate.themes.map((theme) =>
			buildPublicTheme(aggregate, state, theme),
		),
		teams: aggregate.teams.map((team) => ({
			...team,
			isPaused: state.pausedTeamIds.has(team.id),
			score: computeTeamScore(state, team.id),
			adjustments: state.adjustments.get(team.id) ?? [],
		})),
		activeTeamId:
			state.status === GameStatusEnum.RUNNING ? state.activeTeamId : null,
		nextTier: findNextTier(aggregate, state),
		scene: buildPublicScene(aggregate, state),
		stats:
			state.status === GameStatusEnum.LOCKED
				? buildGameStatsDto(aggregate)
				: null,
		serverNow: now.toISOString(),
	};
}
