import { buildPlayPath } from "./buildPlayPath";

// Une question validée, relue depuis l'accueil de la partie ; number : sa place dans le thème, à partir de 1
export function buildPlayQuestionPath(
	code: string,
	themeId: number,
	number: number,
): string {
	return `${buildPlayPath(code)}/themes/${themeId}/questions/${number}`;
}
