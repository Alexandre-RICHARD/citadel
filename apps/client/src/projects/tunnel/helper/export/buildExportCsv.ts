import { formatCsv } from "../csv/formatCsv";
import type { ExportTheme } from "./exportTheme.type";

// Les colonnes de l'import d'abord, puis celles que l'export ajoute et que l'import ignore
const HEADER = [
	"theme_id",
	"difficulty",
	"statement",
	"answer",
	"explanation",
	"theme_name",
	"id",
	"used",
];

// L'export CSV, à ouvrir dans un tableur : une ligne par question, réimportable tel quel
export function buildExportCsv(themes: readonly ExportTheme[]): string {
	return formatCsv([
		HEADER,
		...themes.flatMap((theme) =>
			theme.questions.map((question) => [
				String(theme.id),
				String(question.difficulty),
				question.statement,
				question.answer,
				question.explanation ?? "",
				theme.name,
				String(question.id),
				question.isUsed ? "true" : "false",
			]),
		),
	]);
}
