// Un joueur par ligne : les lignes vides sont ignorées, et un nom trop long est coupé à la taille d'une colonne
const MAX_NAME_LENGTH = 50;

export function parsePlayerNames(text: string): string[] {
	return text
		.split(/\r?\n/u)
		.map((line) => line.trim().slice(0, MAX_NAME_LENGTH).trim())
		.filter((name) => name !== "");
}
