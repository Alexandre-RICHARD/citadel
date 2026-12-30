import type { GameStatsDto } from "@citadel/specs/src/projects/tunnel/dto/stats/gameStatsDto.type.ts";
import type { StatsStealDto } from "@citadel/specs/src/projects/tunnel/dto/stats/statsStealDto.type.ts";
import type { StatsSuccessDto } from "@citadel/specs/src/projects/tunnel/dto/stats/statsSuccessDto.type.ts";
import type { StatsThemeDto } from "@citadel/specs/src/projects/tunnel/dto/stats/statsThemeDto.type.ts";
import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";

import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import { computeTeamScore } from "../engine/computeTeamScore.ts";
import { findGameQuestion } from "../projection/findGameQuestion.ts";
import { buildTrophyDtos } from "./buildTrophyDtos.ts";
import { collectGameFacts } from "./collectGameFacts.ts";
import { findCursedQuestion } from "./findCursedQuestion.ts";
import type { GameFacts } from "./gameFacts.type.ts";
import { sumPoints } from "./sumPoints.ts";

const DIFFICULTIES = [
	DifficultyEnum.EASY,
	DifficultyEnum.INTERMEDIATE,
	DifficultyEnum.HARD,
	DifficultyEnum.EXTREME,
];

function buildThemes(
	aggregate: GameAggregateBean,
	{ state }: GameFacts,
): StatsThemeDto[] {
	return aggregate.themes.map(({ id, name, icon, color }) => {
		const theme: StatsThemeDto = {
			id,
			name,
			icon,
			color,
			segments: [],
			remainingPoints: 0,
		};
		for (const [index, question] of (
			state.themeQuestions.get(id) ?? []
		).entries()) {
			const progress = state.questions.get(question.id);
			if (
				progress === undefined ||
				progress.state === QuestionStateEnum.TO_PLAY
			)
				theme.remainingPoints += question.points;
			else
				theme.segments.push({
					number: index + 1,
					points: progress.pointsAwarded ?? 0,
					teamId: progress.validatedByTeamId,
				});
		}
		return theme;
	});
}

// Un ajustement fait après le dernier tour n'est dans aucun relevé : la course se termine sur le score officiel
function buildScoreRace(
	aggregate: GameAggregateBean,
	{ scoresByTurn, state }: GameFacts,
): GameStatsDto["scoreRace"] {
	const official = new Map(
		aggregate.teams.map(({ id }) => [id, computeTeamScore(state, id)]),
	);
	const last = scoresByTurn.at(-1);
	const isUpToDate = [...official].every(
		([teamId, score]) => last?.get(teamId) === score,
	);
	const snapshots = isUpToDate ? scoresByTurn : [...scoresByTurn, official];
	return aggregate.teams.map(({ id }) => ({
		teamId: id,
		scores: snapshots.map((scores) => scores.get(id) ?? 0),
	}));
}

function buildSteals({ banks }: GameFacts): StatsStealDto[] {
	const steals = new Map<string, StatsStealDto>();
	for (const { teamId: thiefTeamId, stolen } of banks)
		for (const { teamId: victimTeamId, points } of stolen) {
			const key = `${thiefTeamId}-${victimTeamId}`;
			steals.set(key, {
				thiefTeamId,
				victimTeamId,
				points: (steals.get(key)?.points ?? 0) + points,
			});
		}
	return [...steals.values()].sort((a, b) => b.points - a.points);
}

function buildSuccesses(
	aggregate: GameAggregateBean,
	{ answers }: GameFacts,
): StatsSuccessDto[] {
	const answered = answers.map((answer) => ({
		...answer,
		difficulty: findGameQuestion(aggregate, answer.questionId).difficulty,
	}));
	return aggregate.teams.flatMap(({ id }) =>
		DIFFICULTIES.map((difficulty) => {
			const given = answered.filter(
				(answer) => answer.teamId === id && answer.difficulty === difficulty,
			);
			return {
				teamId: id,
				difficulty,
				correctCount: given.filter(
					({ verdict }) => verdict !== VerdictEnum.WRONG,
				).length,
				answerCount: given.length,
			};
		}),
	);
}

function buildFigures(
	{ game }: GameAggregateBean,
	{ banks, endedAt, state, turnCount }: GameFacts,
): GameStatsDto["figures"] {
	const questions = [...state.themeQuestions.values()].flat();
	return {
		durationMs:
			game.startedAt === null || endedAt === null
				? null
				: endedAt.getTime() - game.startedAt.getTime(),
		turnCount,
		playedQuestionCount: questions.filter(
			({ id }) => (state.questions.get(id)?.attemptCount ?? 0) > 0,
		).length,
		questionCount: questions.length,
		stolenPoints: sumPoints(banks.flatMap(({ stolen }) => stolen)),
	};
}

// Les stats de fin de partie, entièrement recalculées depuis le journal : une partie déjà jouée les a aussi
export function buildGameStatsDto(aggregate: GameAggregateBean): GameStatsDto {
	const facts = collectGameFacts(aggregate);
	return {
		themes: buildThemes(aggregate, facts),
		scoreRace: buildScoreRace(aggregate, facts),
		steals: buildSteals(facts),
		successes: buildSuccesses(aggregate, facts),
		trophies: buildTrophyDtos(facts),
		cursedQuestion: findCursedQuestion(aggregate, facts),
		figures: buildFigures(aggregate, facts),
	};
}
