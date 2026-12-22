import { pluralize } from "@citadel/common/src/universal/string/pluralize";

// Annonce ce que la suppression emporte avec le thème. Les parties déjà préparées gardent leur copie des questions
export function describeThemeDeletion(questionCount: number): string {
	const questions =
		questionCount === 0
			? "Il ne contient aucune question."
			: `${questionCount === 1 ? "Sa question sera supprimée" : `Ses ${pluralize(questionCount, "question")} seront supprimées`} définitivement.`;
	return `${questions} Les parties déjà préparées gardent leurs questions.`;
}
