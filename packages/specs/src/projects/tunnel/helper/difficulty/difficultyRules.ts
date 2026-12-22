import { DifficultyEnum } from "../../enum/difficulty.enum.ts";
import type { DifficultyRule } from "./difficultyRule.type.ts";

// Fixes, en dur : une réponse remarquable (bonus) rapporte toujours un point de plus
export const difficultyRules: Record<DifficultyEnum, DifficultyRule> = {
	[DifficultyEnum.EASY]: { points: 1, timerSeconds: 20 },
	[DifficultyEnum.INTERMEDIATE]: { points: 2, timerSeconds: 30 },
	[DifficultyEnum.HARD]: { points: 3, timerSeconds: 45 },
	[DifficultyEnum.EXTREME]: { points: 5, timerSeconds: 60 },
};
