import type { GameTeamBean } from "../bean/game/gameTeamBean.type.ts";

/**
 * L'équipe qui joue après celle-ci, dans l'ordre de passage et en boucle, en sautant les équipes en pause. teams :
 * triées par ordre de passage. Vide si toutes sont en pause
 */
export function findNextTeamId(
	teams: readonly GameTeamBean[],
	currentTeamId: number | null,
	pausedTeamIds: ReadonlySet<number> = new Set(),
): number | null {
	const currentIndex = teams.findIndex((team) => team.id === currentTeamId);
	for (let offset = 1; offset <= teams.length; offset += 1) {
		const team = teams[(currentIndex + offset + teams.length) % teams.length];
		if (team !== undefined && !pausedTeamIds.has(team.id)) return team.id;
	}
	return null;
}
