import type { StatsTrophyDto } from "@citadel/specs/src/projects/tunnel/dto/stats/statsTrophyDto.type.ts";
import type { StatsTrophyWinnerDto } from "@citadel/specs/src/projects/tunnel/dto/stats/statsTrophyWinnerDto.type.ts";
import { TrophyEnum } from "@citadel/specs/src/projects/tunnel/enum/trophy.enum.ts";
import { VerdictEnum } from "@citadel/specs/src/projects/tunnel/enum/verdict.enum.ts";

import type { GameFacts } from "./gameFacts.type.ts";
import { pickTrophyWinners } from "./pickTrophyWinners.ts";
import { sumPoints } from "./sumPoints.ts";

// Une seule bonne réponse n'est pas une série, et un seul choix ne dit rien d'un tempérament
const MIN_STREAK = 2;
const MIN_DECISIONS = 2;

function countByTeam(teamIds: readonly number[]): Map<number, number> {
	const counts = new Map<number, number>();
	for (const teamId of teamIds)
		counts.set(teamId, (counts.get(teamId) ?? 0) + 1);
	return counts;
}

function pickStreaks(streaks: GameFacts["streaks"]): StatsTrophyWinnerDto[] {
	return pickTrophyWinners(
		streaks
			.filter(({ length }) => length >= MIN_STREAK)
			.map(({ teamId, themeId, length }) => ({
				teamId,
				themeId,
				value: length,
			})),
	);
}

function pickHeists(banks: GameFacts["banks"]): StatsTrophyWinnerDto[] {
	return pickTrophyWinners(
		banks
			.filter(({ stolen }) => stolen.length > 0)
			.map(({ teamId, themeId, stolen }) => ({
				teamId,
				themeId,
				value: sumPoints(stolen),
				victimTeamIds: stolen.map((victim) => victim.teamId),
			})),
	);
}

function pickPigeons(banks: GameFacts["banks"]): StatsTrophyWinnerDto[] {
	const lostByTeam = new Map<number, number>();
	for (const { teamId, points } of banks.flatMap(({ stolen }) => stolen))
		lostByTeam.set(teamId, (lostByTeam.get(teamId) ?? 0) + points);
	return pickTrophyWinners(
		[...lostByTeam].map(([teamId, value]) => ({ teamId, value })),
	);
}

function toPotCandidates(
	pots: readonly { teamId: number; themeId: number; points: number }[],
) {
	return pots.map(({ teamId, themeId, points }) => ({
		teamId,
		themeId,
		value: points,
	}));
}

function computeRate({
	value,
	outOf,
}: {
	value: number;
	outOf?: number | null;
}): number {
	return value / (outOf ?? 1);
}

// Celles qui font ce choix le plus souvent, en proportion : sinon, l'équipe qui répond le mieux gagnerait toujours
function pickTemper(
	decisions: GameFacts["decisions"],
	hasContinued: boolean,
): StatsTrophyWinnerDto[] {
	const totals = countByTeam(decisions.map(({ teamId }) => teamId));
	const choices = countByTeam(
		decisions
			.filter((decision) => decision.hasContinued === hasContinued)
			.map(({ teamId }) => teamId),
	);
	const candidates = [...totals]
		.filter(([, total]) => total >= MIN_DECISIONS)
		.map(([teamId, outOf]) => ({
			teamId,
			outOf,
			value: choices.get(teamId) ?? 0,
		}));
	// Toutes au même rythme : ni tête brûlée, ni prudente
	if (new Set(candidates.map(computeRate)).size < 2) return [];
	return pickTrophyWinners(candidates, computeRate);
}

export function buildTrophyDtos({
	answers,
	banks,
	decisions,
	lostPots,
	streaks,
}: GameFacts): StatsTrophyDto[] {
	const bonuses = countByTeam(
		answers
			.filter(({ verdict }) => verdict === VerdictEnum.BONUS)
			.map(({ teamId }) => teamId),
	);
	const trophies: StatsTrophyDto[] = [
		{ type: TrophyEnum.LONGEST_TUNNEL, winners: pickStreaks(streaks) },
		{
			type: TrophyEnum.FINEST_FALL,
			winners: pickStreaks(streaks.filter(({ hasFallen }) => hasFallen)),
		},
		{ type: TrophyEnum.HEIST, winners: pickHeists(banks) },
		{
			type: TrophyEnum.JACKPOT,
			winners: pickTrophyWinners(toPotCandidates(banks)),
		},
		{
			type: TrophyEnum.SO_CLOSE,
			winners: pickTrophyWinners(toPotCandidates(lostPots)),
		},
		{ type: TrophyEnum.PIGEON, winners: pickPigeons(banks) },
		{ type: TrophyEnum.DAREDEVIL, winners: pickTemper(decisions, true) },
		{ type: TrophyEnum.CAUTIOUS, winners: pickTemper(decisions, false) },
		{
			type: TrophyEnum.BRILLIANT,
			winners: pickTrophyWinners(
				[...bonuses].map(([teamId, value]) => ({ teamId, value })),
			),
		},
	];
	return trophies.filter(({ winners }) => winners.length > 0);
}
