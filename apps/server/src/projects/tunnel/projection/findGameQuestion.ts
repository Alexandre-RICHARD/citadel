import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import type { GameQuestionBean } from "../bean/game/gameQuestionBean.type.ts";

// Une question tirée de la partie ; le moteur ne référence que celles-là
export function findGameQuestion(
	aggregate: GameAggregateBean,
	questionId: number,
): GameQuestionBean {
	for (const theme of aggregate.themes) {
		const question = theme.questions.find(({ id }) => id === questionId);
		if (question !== undefined) return question;
	}
	throw new Error(`Unknown game question: ${questionId}`);
}
