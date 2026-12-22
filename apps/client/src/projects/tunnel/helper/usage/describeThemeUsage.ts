import { pluralize } from "@citadel/common/src/universal/string/pluralize";

type CountedTheme = { questionCount: number; usedQuestionCount: number };

// « 10 questions, dont 3 déjà utilisées » : ce qui reste à tirer pour une prochaine partie
export function describeThemeUsage({
	questionCount,
	usedQuestionCount,
}: CountedTheme): string {
	if (questionCount === 0) return "Aucune question pour l’instant";
	const questions = pluralize(questionCount, "question");
	if (usedQuestionCount === 0) return `${questions}, aucune encore utilisée`;
	if (usedQuestionCount === questionCount)
		return `${questions}, toutes déjà utilisées`;
	return `${questions}, dont ${usedQuestionCount} déjà ${usedQuestionCount > 1 ? "utilisées" : "utilisée"}`;
}
