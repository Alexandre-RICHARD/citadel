import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";

// Une teinte par mode : bleu, jaune, orange puis rouge, du plus facile au plus dur
export const difficultyColors: Record<
	DifficultyEnum,
	{ light: string; dark: string }
> = {
	[DifficultyEnum.EASY]: { light: "#1565c0", dark: "#62aeff" },
	[DifficultyEnum.INTERMEDIATE]: { light: "#b38600", dark: "#f2ce3e" },
	[DifficultyEnum.HARD]: { light: "#d9600a", dark: "#ff9a4d" },
	[DifficultyEnum.EXTREME]: { light: "#c62828", dark: "#ff6b62" },
};
