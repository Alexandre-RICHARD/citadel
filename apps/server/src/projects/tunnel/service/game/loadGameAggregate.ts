import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";

import type { GameAggregateBean } from "../../bean/game/gameAggregateBean.type.ts";
import type { GameBean } from "../../bean/game/gameBean.type.ts";
import type { GameQuestionBean } from "../../bean/game/gameQuestionBean.type.ts";
import { fromGameEventRowToGameEventBean } from "../../mapper/beanEntity/game/fromGameEventRowToGameEventBean.ts";
import { getGameEventsQuery } from "../../query/event/getGameEventsQuery.ts";
import { countAvailableQuestionsQuery } from "../../query/game/countAvailableQuestionsQuery.ts";
import { getGameQuestionsQuery } from "../../query/game/getGameQuestionsQuery.ts";
import { getGameThemesQuery } from "../../query/game/getGameThemesQuery.ts";
import { getGameTeamMembersQuery } from "../../query/team/getGameTeamMembersQuery.ts";
import { getGameTeamsQuery } from "../../query/team/getGameTeamsQuery.ts";

/**
 * Charge toute une partie déjà autorisée : thèmes, questions tirées et réserve, équipes et membres, journal.
 * Ce qu'un tirage pourrait prendre dans la banque n'est compté qu'en brouillon
 */
export async function loadGameAggregate(
	game: GameBean,
): Promise<GameAggregateBean> {
	const [themes, questions, teams, members, events] = await Promise.all([
		getGameThemesQuery(game.id),
		getGameQuestionsQuery(game.id),
		getGameTeamsQuery(game.id),
		getGameTeamMembersQuery(game.id),
		getGameEventsQuery(game.id),
	]);

	const availableByTheme =
		game.status === GameStatusEnum.DRAFT
			? await countAvailableQuestionsQuery(
					game.userId,
					game.id,
					themes.flatMap(({ sourceThemeId }) =>
						sourceThemeId === null ? [] : [sourceThemeId],
					),
					game.settings.excludeUsedQuestions,
				)
			: new Map<number, number>();

	return {
		game,
		themes: themes.map((theme) => {
			const themeQuestions = questions.filter(
				(question) => question.gameThemeId === theme.id,
			);
			const drawn: GameQuestionBean[] = [];
			for (const question of themeQuestions)
				if (question.position !== null)
					drawn.push({
						id: question.id,
						position: question.position,
						difficulty: question.difficulty,
						points: question.points,
						timerSeconds: question.timerSeconds,
						statement: question.statement,
						answer: question.answer,
						explanation: question.explanation,
						hostNote: question.hostNote,
					});
			return {
				...theme,
				questions: drawn,
				reserveCount: themeQuestions.length - drawn.length,
				availableCount:
					theme.sourceThemeId === null
						? 0
						: (availableByTheme.get(theme.sourceThemeId) ?? 0),
			};
		}),
		teams: teams.map((team) => ({
			...team,
			members: members
				.filter((member) => member.teamId === team.id)
				.map((member) => member.name),
		})),
		events: events.map(fromGameEventRowToGameEventBean),
	};
}
