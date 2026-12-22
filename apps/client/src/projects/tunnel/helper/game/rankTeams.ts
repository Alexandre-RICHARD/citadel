type RankableTeam = { score: number; playOrder: number };

/**
 * Le classement : le meilleur score d'abord, l'ordre de passage pour départager l'affichage. Deux équipes à égalité
 * partagent le même rang (1, 1, 3)
 */
export function rankTeams<Team extends RankableTeam>(
	teams: readonly Team[],
): (Team & { rank: number })[] {
	const sorted = [...teams].sort(
		(a, b) => b.score - a.score || a.playOrder - b.playOrder,
	);
	return sorted.map((team) => ({
		...team,
		rank: sorted.findIndex(({ score }) => score === team.score) + 1,
	}));
}
