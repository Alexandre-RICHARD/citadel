const SEPARATOR = ";";
const QUOTE = '"';

/**
 * Lit un CSV séparé par des points-virgules (celui d'Excel en français) : les champs entre guillemets peuvent contenir
 * un point-virgule, un retour à la ligne ou un guillemet doublé. Le BOM du début est ignoré, les lignes vides aussi
 */
export function parseCsv(text: string): string[][] {
	const source = text.startsWith("\uFEFF") ? text.slice(1) : text;
	const rows: string[][] = [];
	let row: string[] = [];
	let field = "";
	let inQuotes = false;

	function endRow(): void {
		row.push(field);
		if (row.some((cell) => cell !== "")) rows.push(row);
		row = [];
		field = "";
	}

	for (let index = 0; index < source.length; index += 1) {
		const character = source[index];
		if (inQuotes) {
			if (character === QUOTE && source[index + 1] === QUOTE) {
				field += QUOTE;
				index += 1;
			} else if (character === QUOTE) inQuotes = false;
			else field += character;
		} else if (character === QUOTE && field === "") inQuotes = true;
		else if (character === SEPARATOR) {
			row.push(field);
			field = "";
		} else if (character === "\n") endRow();
		else if (character !== "\r") field += character;
	}
	if (field !== "" || row.length > 0) endRow();
	return rows;
}
