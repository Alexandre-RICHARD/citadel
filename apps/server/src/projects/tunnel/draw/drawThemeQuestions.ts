import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";

import { allocateDrawCounts } from "./allocateDrawCounts.ts";

type DrawableQuestion = { id: number; difficulty: DifficultyEnum };

type ThemeDraw = { drawnIds: number[]; reserveIds: number[] };

// Mélange de Fisher-Yates ; random est injecté pour que les tests soient reproductibles
function shuffle<Item>(items: Item[], random: () => number): Item[] {
	const shuffled = [...items];
	for (let index = shuffled.length - 1; index > 0; index -= 1) {
		const target = Math.floor(random() * (index + 1));
		[shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]];
	}
	return shuffled;
}

/**
 * Le tirage d'un thème : au plus maxCount questions, réparties entre les niveaux (allocateDrawCounts), classées par
 * niveau croissant et dans un ordre aléatoire au sein d'un même niveau. Les autres forment la réserve
 */
export function drawThemeQuestions(
	questions: DrawableQuestion[],
	maxCount: number,
	random: () => number = Math.random,
): ThemeDraw {
	const byDifficulty = Map.groupBy(
		shuffle(questions, random),
		(question) => question.difficulty,
	);
	const counts = allocateDrawCounts(
		new Map([...byDifficulty].map(([level, list]) => [level, list.length])),
		maxCount,
	);

	const drawnIds: number[] = [];
	const reserveIds: number[] = [];
	for (const level of [...byDifficulty.keys()].sort((a, b) => a - b)) {
		const list = byDifficulty.get(level) ?? [];
		const count = counts.get(level) ?? 0;
		drawnIds.push(...list.slice(0, count).map(({ id }) => id));
		reserveIds.push(...list.slice(count).map(({ id }) => id));
	}
	return { drawnIds, reserveIds };
}
