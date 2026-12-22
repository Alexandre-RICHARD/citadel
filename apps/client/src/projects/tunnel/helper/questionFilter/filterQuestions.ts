import type { QuestionFm } from "../../api/model/questionFm.type";
import type { QuestionFilters } from "./questionFilters.type";
import { QuestionUsageFilterEnum } from "./questionUsageFilter.enum";

// Les questions d'un thème, filtrées par niveau et par statut (déjà utilisée ou non)
export function filterQuestions(
	questions: readonly QuestionFm[],
	{ difficulty, usage }: QuestionFilters,
): QuestionFm[] {
	return questions.filter(
		(question) =>
			(difficulty === null || question.difficulty === difficulty) &&
			(usage === QuestionUsageFilterEnum.ALL ||
				question.isUsed === (usage === QuestionUsageFilterEnum.USED)),
	);
}
