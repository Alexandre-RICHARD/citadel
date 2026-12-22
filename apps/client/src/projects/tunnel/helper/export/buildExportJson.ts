import type { ExportTheme } from "./exportTheme.type";

/**
 * L'export JSON : le format de l'import, plus le nom du thème et, pour chaque question, son id et `used` (tirée dans
 * une partie qui n'est pas de test). L'import ignore ces champs : un export se réimporte tel quel
 */
export function buildExportJson(themes: readonly ExportTheme[]): string {
	return `${JSON.stringify(
		{
			format: "le-tunnel",
			version: 1,
			themes: themes
				.filter(({ questions }) => questions.length > 0)
				.map((theme) => ({
					theme_id: theme.id,
					theme_name: theme.name,
					questions: theme.questions.map((question) => ({
						id: question.id,
						difficulty: question.difficulty,
						statement: question.statement,
						answer: question.answer,
						...(question.explanation === null
							? {}
							: { explanation: question.explanation }),
						used: question.isUsed,
					})),
				})),
		},
		null,
		2,
	)}\n`;
}
