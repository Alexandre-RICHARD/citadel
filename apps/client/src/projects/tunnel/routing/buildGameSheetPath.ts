import { buildGamePath } from "./buildGamePath";

// La fiche de secours, imprimable, d'une partie tirée
export function buildGameSheetPath(gameId: number): string {
	return `${buildGamePath(gameId)}/sheet`;
}
