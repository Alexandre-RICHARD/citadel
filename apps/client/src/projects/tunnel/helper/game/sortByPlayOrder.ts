// Une copie des équipes dans leur ordre de passage
export function sortByPlayOrder<Team extends { playOrder: number }>(
	teams: readonly Team[],
): Team[] {
	return [...teams].sort((a, b) => a.playOrder - b.playOrder);
}
