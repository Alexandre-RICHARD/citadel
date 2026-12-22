import { parseCsv } from "../csv/parseCsv";

// Les colonnes que l'import lit ; les autres (ajoutées par l'export : nom du thème, id, used) sont ignorées
const CSV_IMPORT_COLUMNS = [
	"theme_id",
	"difficulty",
	"statement",
	"answer",
	"explanation",
] as const;

type CsvImportFile = { ok: true; file: unknown } | { ok: false; error: string };

// Une cellule vide est un champ absent : l'aperçu dira « la réponse manque », comme pour un JSON
function present(
	name: string,
	value: number | string,
): Record<string, number | string> {
	return value === "" ? {} : { [name]: value };
}

// Un nombre écrit en chiffres devient un nombre ; le reste est laissé tel quel, et le schéma dira ce qui ne va pas
function readNumber(cell: string): number | string {
	return /^\d+$/u.test(cell.trim()) ? Number(cell.trim()) : cell;
}

/**
 * Le CSV traduit en fichier d'import JSON, pour passer par les mêmes contrôles : une ligne devient un bloc d'une
 * question, de sorte que « bloc n » se lise « ligne n + 1 » (la première ligne nomme les colonnes)
 */
export function fromCsvToImportFile(text: string): CsvImportFile {
	const [header, ...rows] = parseCsv(text);
	const columns = (header ?? []).map((name) => name.trim().toLowerCase());
	const missing = CSV_IMPORT_COLUMNS.filter(
		(name) => name !== "explanation" && !columns.includes(name),
	);
	if (missing.length > 0)
		return {
			ok: false,
			error: `La première ligne doit nommer les colonnes ${CSV_IMPORT_COLUMNS.join(";")} : il manque ${missing.join(", ")}.`,
		};

	function cell(row: string[], name: string): string {
		const index = columns.indexOf(name);
		return index === -1 ? "" : (row[index] ?? "");
	}

	return {
		ok: true,
		file: {
			format: "le-tunnel",
			version: 1,
			themes: rows.map((row) => ({
				...present("theme_id", readNumber(cell(row, "theme_id"))),
				questions: [
					{
						...present("difficulty", readNumber(cell(row, "difficulty"))),
						...present("statement", cell(row, "statement")),
						...present("answer", cell(row, "answer")),
						...present("explanation", cell(row, "explanation").trim()),
					},
				],
			})),
		},
	};
}
