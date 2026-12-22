const SEPARATOR = ";";
// Le BOM fait reconnaître l'UTF-8 à Excel, qui sinon abîme les accents
const BOM = "\uFEFF";

function formatField(value: string): string {
	return /[";\r\n]/u.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}

// Un CSV pour Excel en français : points-virgules, UTF-8 avec BOM, fins de ligne CRLF
export function formatCsv(rows: readonly (readonly string[])[]): string {
	return `${BOM}${rows.map((row) => row.map(formatField).join(SEPARATOR)).join("\r\n")}\r\n`;
}
