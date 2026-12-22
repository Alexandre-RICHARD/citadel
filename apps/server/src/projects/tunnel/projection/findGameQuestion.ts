import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import type { GameQuestionBean } from "../bean/game/gameQuestionBean.type.ts";

// Une question de la partie, tirée ou de réserve (une remplaçante vient de la réserve) ; le moteur ne référence que celles-là
export function findGameQuestion(
	aggregate: GameAggregateBean,
	questionId: number,
): GameQuestionBean {
	for (const theme of aggregate.themes) {
		const question = [...theme.questions, ...theme.reserve].find(
			({ id }) => id === questionId,
		);
		if (question !== undefined) return question;
	}
	throw new Error(`Unknown game question: ${questionId}`);
}
