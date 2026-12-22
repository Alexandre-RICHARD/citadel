// Les points possibles d'une partie : la somme des points des questions tirées, hors bonus (base des paliers)
export function computePossiblePoints(
	themes: readonly { questions: readonly { points: number }[] }[],
): number {
	return themes.reduce(
		(sum, { questions }) =>
			sum + questions.reduce((themeSum, { points }) => themeSum + points, 0),
		0,
	);
}
