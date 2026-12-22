import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";

import type { QuestionFm } from "../../../../api/model/questionFm.type";

// Données factices du squelette : la silhouette de trois questions
export const questionListPlaceholder: QuestionFm[] = [
	DifficultyEnum.EASY,
	DifficultyEnum.INTERMEDIATE,
	DifficultyEnum.HARD,
].map((difficulty) => ({
	id: difficulty,
	themeId: 0,
	difficulty,
	statement: "Une question en cours de chargement, d’une longueur ordinaire ?",
	answer: "Sa réponse",
	explanation: null,
	hostNote: null,
	isUsed: false,
	isTemporary: false,
}));
