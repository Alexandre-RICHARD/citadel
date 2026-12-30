// Tout ce qu'une équipe a volé à une autre pendant la partie
export type StatsStealDto = {
	thiefTeamId: number;
	victimTeamId: number;
	points: number;
};
