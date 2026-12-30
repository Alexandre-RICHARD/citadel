import type { RecapDto } from "@citadel/specs/src/projects/tunnel/dto/recap/recapDto.type.ts";
import type { RecapQuestionDto } from "@citadel/specs/src/projects/tunnel/dto/recap/recapQuestionDto.type.ts";
import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";

import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import { rankTeams } from "../engine/rankTeams.ts";
import type { GameState } from "../engine/type/gameState.type.ts";
import { toInitial } from "../helper/toInitial.ts";
import { buildGameStatsDto } from "../stats/buildGameStatsDto.ts";

function findLockedAt(aggregate: GameAggregateBean): Date {
	const locked = aggregate.events.findLast(
		({ type, undoneAt }) =>
			type === GameEventTypeEnum.RESULT_LOCKED && undoneAt === null,
	);
	if (locked === undefined)
		throw new Error(`Game ${aggregate.game.id} has no locked result`);
	return locked.createdAt;
}

/**
 * Le récapitulatif d'une partie verrouillée : le classement officiel, et chaque thème avec ses questions validées,
 * réponses comprises. Les membres n'apparaissent que par leur initiale, même avant la clôture
 */
export function buildRecapDto(
	aggregate: GameAggregateBean,
	state: GameState,
): RecapDto {
	return {
		name: aggregate.game.name,
		isTest: aggregate.game.settings.isTest,
		lockedAt: findLockedAt(aggregate).toISOString(),
		winnerTeamIds: state.winnerTeamIds ?? [],
		teams: rankTeams(state, aggregate.teams).map(({ team, score, rank }) => ({
			id: team.id,
			name: team.name,
			color: team.color,
			rank,
			score,
			members: team.members.map(toInitial),
			adjustments: state.adjustments.get(team.id) ?? [],
		})),
		themes: aggregate.themes.map((theme) => {
			const questions = state.themeQuestions.get(theme.id) ?? [];
			return {
				id: theme.id,
				name: theme.name,
				icon: theme.icon,
				color: theme.color,
				questionCount: questions.length,
				questions: questions.flatMap((question, index): RecapQuestionDto[] => {
					const progress = state.questions.get(question.id);
					if (
						progress?.state !== QuestionStateEnum.VALIDATED ||
						progress.validatedByTeamId === null
					)
						return [];
					return [
						{
							number: index + 1,
							difficulty: question.difficulty,
							statement: question.statement,
							answer: question.answer,
							explanation: question.explanation,
							pointsAwarded: progress.pointsAwarded ?? 0,
							validatedByTeamId: progress.validatedByTeamId,
						},
					];
				}),
			};
		}),
		stats: buildGameStatsDto(aggregate),
	};
}
