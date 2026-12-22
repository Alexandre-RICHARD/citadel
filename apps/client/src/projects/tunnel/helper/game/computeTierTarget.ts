/**
 * La cible d'un palier : les points possibles (questions tirées, hors bonus) fois le pourcentage, divisés par le
 * nombre d'équipes, arrondis au supérieur. 0 sans équipe
 */
export function computeTierTarget(
	possiblePoints: number,
	teamCount: number,
	percent: number,
): number {
	if (teamCount === 0) return 0;
	return Math.ceil((possiblePoints * percent) / 100 / teamCount);
}
