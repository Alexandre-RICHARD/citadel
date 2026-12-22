import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";

// Du plus facile au plus dur. Object.values d'une enum numérique mélangerait noms et valeurs
export const difficulties = [
	DifficultyEnum.EASY,
	DifficultyEnum.INTERMEDIATE,
	DifficultyEnum.HARD,
	DifficultyEnum.EXTREME,
] as const;
