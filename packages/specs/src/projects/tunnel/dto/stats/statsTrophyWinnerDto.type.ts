// value : l'exploit (des points, des questions, des bonus…). outOf : le total auquel le comparer, pour les choix
// « continuer ou s'arrêter ». themeId : où il a eu lieu. victimTeamIds : les équipes volées
export type StatsTrophyWinnerDto = {
	teamId: number;
	value: number;
	outOf: number | null;
	themeId: number | null;
	victimTeamIds: number[];
};
