import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";

import { difficulties } from "../difficulty/difficulties";

// [faciles, intermédiaires, difficiles, extrêmes] : la répartition d'un tirage
export function countByDifficulty(
	questions: readonly { difficulty: DifficultyEnum }[],
): number[] {
	return difficulties.map(
		(difficulty) =>
			questions.filter((question) => question.difficulty === difficulty).length,
	);
}
