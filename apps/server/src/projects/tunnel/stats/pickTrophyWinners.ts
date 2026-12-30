import type { StatsTrophyWinnerDto } from "@citadel/specs/src/projects/tunnel/dto/stats/statsTrophyWinnerDto.type.ts";

type Candidate = Pick<StatsTrophyWinnerDto, "teamId" | "value"> &
	Partial<StatsTrophyWinnerDto>;

/**
 * Le meilleur exploit d'un trophée. À égalité, toutes les équipes concernées gagnent, chacune avec son premier exemple :
 * les candidats arrivent dans l'ordre de la partie. rate : ce qui se compare, si ce n'est pas la valeur affichée
 */
export function pickTrophyWinners(
	candidates: readonly Candidate[],
	rate: (candidate: Candidate) => number = ({ value }) => value,
): StatsTrophyWinnerDto[] {
	const best = Math.max(...candidates.map(rate));
	const winners = new Map<number, StatsTrophyWinnerDto>();
	for (const candidate of candidates)
		if (rate(candidate) === best && !winners.has(candidate.teamId))
			winners.set(candidate.teamId, {
				outOf: null,
				themeId: null,
				victimTeamIds: [],
				...candidate,
			});
	return [...winners.values()];
}
