import type { GameTeamBean } from "../bean/game/gameTeamBean.type.ts";

// L'équipe qui joue après celle-ci, dans l'ordre de passage et en boucle. teams : triées par ordre de passage
export function findNextTeamId(
	teams: GameTeamBean[],
	currentTeamId: number | null,
): number | null {
	if (teams.length === 0) return null;
	const currentIndex = teams.findIndex((team) => team.id === currentTeamId);
	return teams[(currentIndex + 1) % teams.length]?.id ?? null;
}
