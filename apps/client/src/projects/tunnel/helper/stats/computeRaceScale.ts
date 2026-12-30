import type { GameStatsFm } from "../../api/model/gameStatsFm.type";

type RaceScale = {
	// La place d'un score et d'un tour dans le graphique, de 0 à 1 ; y part du haut, comme à l'écran
	x: (turn: number) => number;
	y: (score: number) => number;
	ticks: number[];
	turnCount: number;
};

const STEPS = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500];
const MAX_INTERVALS = 5;

// Une échelle à graduations rondes, qui contient toujours zéro (un ajustement peut rendre un score négatif)
export function computeRaceScale(race: GameStatsFm["scoreRace"]): RaceScale {
	const scores = race.flatMap((team) => team.scores);
	const lowest = Math.min(0, ...scores);
	const highest = Math.max(1, ...scores);
	const step =
		STEPS.find((value) => (highest - lowest) / value <= MAX_INTERVALS) ?? 1000;
	const bottom = Math.floor(lowest / step) * step;
	const top = Math.ceil(highest / step) * step;
	const turnCount = Math.max(1, (race[0]?.scores.length ?? 1) - 1);
	return {
		x: (turn) => turn / turnCount,
		y: (score) => (top - score) / (top - bottom),
		ticks: Array.from(
			{ length: Math.round((top - bottom) / step) + 1 },
			(_, index) => bottom + index * step,
		),
		turnCount,
	};
}
