import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum.ts";

import type { GameQuestionBean } from "../bean/game/gameQuestionBean.type.ts";
import type { BankResult } from "./type/bankResult.type.ts";
import type { QuestionProgress } from "./type/questionProgress.type.ts";

/**
 * Encaisse la cagnotte d'un thème : ses questions en suspens deviennent validées au nom de l'équipe, avec les points
 * tels qu'ils ont été obtenus, bonus compris, même par une autre équipe. Modifie questions en place
 */
export function bankTheme(
	themeQuestions: readonly GameQuestionBean[],
	questions: Map<number, QuestionProgress>,
	teamId: number,
): BankResult {
	let points = 0;
	const stolenByTeam = new Map<number, number>();

	for (const question of themeQuestions) {
		const progress = questions.get(question.id);
		if (progress?.state !== QuestionStateEnum.PENDING) continue;

		const awarded = progress.pointsAwarded ?? 0;
		points += awarded;
		if (
			progress.answeredByTeamId !== null &&
			progress.answeredByTeamId !== teamId
		)
			stolenByTeam.set(
				progress.answeredByTeamId,
				(stolenByTeam.get(progress.answeredByTeamId) ?? 0) + awarded,
			);

		progress.state = QuestionStateEnum.VALIDATED;
		progress.validatedByTeamId = teamId;
	}

	return {
		points,
		stolen: [...stolenByTeam].map(([stolenTeamId, stolenPoints]) => ({
			teamId: stolenTeamId,
			points: stolenPoints,
		})),
	};
}
