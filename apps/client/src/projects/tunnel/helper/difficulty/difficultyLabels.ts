import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";

export const difficultyLabels: Record<DifficultyEnum, string> = {
	[DifficultyEnum.EASY]: "Facile",
	[DifficultyEnum.INTERMEDIATE]: "Intermédiaire",
	[DifficultyEnum.HARD]: "Difficile",
	[DifficultyEnum.EXTREME]: "Extrême",
};
