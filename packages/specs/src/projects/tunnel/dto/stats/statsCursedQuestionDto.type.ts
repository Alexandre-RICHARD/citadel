import type { DifficultyEnum } from "../../enum/difficulty.enum.ts";

// La question qui a fait tomber le plus d'équipes. answer : vide si personne ne l'a trouvée
export type StatsCursedQuestionDto = {
	themeId: number;
	difficulty: DifficultyEnum;
	statement: string;
	answer: string | null;
	fallenTeamIds: number[];
};
