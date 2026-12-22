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
import { findGameQuestion } from "./findGameQuestion.ts";
import { findGameTheme } from "./findGameTheme.ts";

function buildPublicTheme(
	aggregate: GameAggregateBean,
	state: GameState,
	theme: GameThemeBean,
): PublicThemeDto {
	const isDrawn = aggregate.game.drawnAt !== null;
	let validatedPoints = 0;
	let remainingPoints = 0;
	let remainingCount = 0;

	const questions = theme.questions.map((question) => {
		const progress = state.questions.get(question.id);
		const isValidated = progress?.state === QuestionStateEnum.VALIDATED;
		if (isValidated) validatedPoints += progress.pointsAwarded ?? 0;
		else remainingCount += 1;
		if (progress?.state === QuestionStateEnum.TO_PLAY)
			remainingPoints += question.points;

		// Seule une question validée se dévoile : énoncé, réponse et points
		return {
			state: progress?.state ?? QuestionStateEnum.TO_PLAY,
			validatedByTeamId: isValidated ? progress.validatedByTeamId : null,
			pointsAwarded: isValidated ? progress.pointsAwarded : null,
			statement: isValidated ? question.statement : null,
			answer: isValidated ? question.answer : null,
			explanation: isValidated ? question.explanation : null,
		};
	});

	const currentQuestionId = findCurrentQuestionId(theme, state.questions);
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
			? theme.questions.length
			: Math.min(
					theme.availableCount,
					aggregate.game.settings.maxQuestionsPerTheme,
				),
		remainingCount,
		validatedPoints,
		pot: computeThemePot(theme, state.questions),
		remainingPoints,
		isCompleted: isThemeCompleted(theme, state.questions),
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
				pot: computeThemePot(
					findGameTheme(aggregate, scene.themeId),
					state.questions,
				),
			};
		}
		case SceneEnum.QUESTION: {
			const question = findGameQuestion(aggregate, scene.questionId);
			const pot = computeThemePot(
				findGameTheme(aggregate, scene.themeId),
				state.questions,
			);
			return {
				type: scene.type,
				themeId: scene.themeId,
				teamId: scene.teamId,
				difficulty: question.difficulty,
				attempt: state.questions.get(question.id)?.attemptCount ?? 1,
				points: question.points,
				pointsAtStake: pot + question.points,
				statement: question.statement,
				timer: aggregate.game.settings.timerEnabled
					? {
							shownAt: scene.shownAt.toISOString(),
							durationSeconds: question.timerSeconds,
						}
					: null,
			};
		}
		case SceneEnum.CORRECT_ANSWER: {
			const question = findGameQuestion(aggregate, scene.questionId);
			return {
				type: scene.type,
				themeId: scene.themeId,
				teamId: scene.teamId,
				verdict: scene.verdict,
				pointsAwarded: scene.pointsAwarded,
				statement: question.statement,
				answer: question.answer,
				explanation: question.explanation,
				pot: computeThemePot(
					findGameTheme(aggregate, scene.themeId),
					state.questions,
				),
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
				...scene,
				pot: computeThemePot(
					findGameTheme(aggregate, scene.themeId),
					state.questions,
				),
			};
		case SceneEnum.BANKED:
			return { ...scene, bank: toPublicBank(state, scene.teamId, scene.bank) };
		default:
			return scene;
	}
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
		timerEnabled: game.settings.timerEnabled,
		isTest: game.settings.isTest,
		isDrawn: game.drawnAt !== null,
		themes: aggregate.themes.map((theme) =>
			buildPublicTheme(aggregate, state, theme),
		),
		teams: aggregate.teams.map((team) => ({
			...team,
			score: computeTeamScore(state, team.id),
			adjustments: state.adjustments.get(team.id) ?? [],
		})),
		activeTeamId:
			state.status === GameStatusEnum.RUNNING ? state.activeTeamId : null,
		scene: buildPublicScene(aggregate, state),
		serverNow: now.toISOString(),
	};
}
