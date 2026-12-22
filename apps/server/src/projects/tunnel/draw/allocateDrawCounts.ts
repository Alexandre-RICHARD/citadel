import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";

/**
 * Combien tirer de chaque niveau. Le maximum se répartit le plus également possible entre les niveaux présents, le
 * surplus allant aux niveaux les plus bas (10 sur 4 niveaux : 3, 3, 2, 2). Un niveau qui manque de questions les
 * donne toutes, et ses places se répartissent entre les autres de la même façon (10 avec un seul intermédiaire :
 * 3, 1, 3, 3). availableByDifficulty : les questions disponibles de chaque niveau
 */
export function allocateDrawCounts(
	availableByDifficulty: Map<DifficultyEnum, number>,
	maxCount: number,
): Map<DifficultyEnum, number> {
	const levels = [...availableByDifficulty.keys()].sort((a, b) => a - b);
	function available(level: DifficultyEnum): number {
		return availableByDifficulty.get(level) ?? 0;
	}
	const allocated = new Map(levels.map((level) => [level, 0]));

	let remaining = Math.min(
		maxCount,
		levels.reduce((sum, level) => sum + available(level), 0),
	);
	let open = levels.filter((level) => available(level) > 0);

	// Un niveau trop petit pour sa part égale prend tout ce qu'il a ; on recommence sans lui
	for (;;) {
		const share = Math.floor(remaining / open.length);
		const surplus = remaining % open.length;
		function partOf(index: number): number {
			return share + (index < surplus ? 1 : 0);
		}
		const saturated = open.filter(
			(level, index) => available(level) < partOf(index),
		);

		if (saturated.length === 0) {
			for (const [index, level] of open.entries())
				allocated.set(level, partOf(index));
			return allocated;
		}

		for (const level of saturated) {
			allocated.set(level, available(level));
			remaining -= available(level);
		}
		open = open.filter((level) => !saturated.includes(level));
	}
}
