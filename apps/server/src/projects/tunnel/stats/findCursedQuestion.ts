import type { StatsCursedQuestionDto } from "@citadel/specs/src/projects/tunnel/dto/stats/statsCursedQuestionDto.type.ts";
import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";

import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import { findGameQuestion } from "../projection/findGameQuestion.ts";
import type { GameFacts } from "./gameFacts.type.ts";

const MIN_FALLEN_TEAMS = 2;

/**
 * La question qui a fait tomber le plus d'équipes, deux au moins. À égalité : le plus d'erreurs, puis le niveau le plus
 * facile (la honte est plus grande). Sa réponse reste secrète si personne ne l'a trouvée avant le verrouillage
 */
export function findCursedQuestion(
	aggregate: GameAggregateBean,
	{ answers, state }: GameFacts,
): StatsCursedQuestionDto | null {
	const mistakes = answers.filter(
		({ verdict }) => verdict === VerdictEnum.WRONG,
	);
	const [cursed] = [...new Set(mistakes.map(({ questionId }) => questionId))]
		.map((questionId) => {
			const falls = mistakes.filter(
				(mistake) => mistake.questionId === questionId,
			);
			return {
				question: findGameQuestion(aggregate, questionId),
				themeId: falls[0]?.themeId ?? 0,
				mistakeCount: falls.length,
				fallenTeamIds: [...new Set(falls.map(({ teamId }) => teamId))],
			};
		})
		.filter(({ fallenTeamIds }) => fallenTeamIds.length >= MIN_FALLEN_TEAMS)
		.sort(
			(a, b) =>
				b.fallenTeamIds.length - a.fallenTeamIds.length ||
				b.mistakeCount - a.mistakeCount ||
				a.question.difficulty - b.question.difficulty,
		);
	if (cursed === undefined) return null;

	const { question, themeId, fallenTeamIds } = cursed;
	const progress = state.questions.get(question.id);
	const isFound =
		progress !== undefined && progress.state !== QuestionStateEnum.TO_PLAY;
	return {
		themeId,
		difficulty: question.difficulty,
		statement: question.statement,
		answer: isFound ? question.answer : null,
		fallenTeamIds,
	};
}
