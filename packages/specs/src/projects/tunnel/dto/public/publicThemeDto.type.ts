import type { TunnelColorEnum } from "../../enum/tunnelColor.enum.ts";
import type { PublicQuestionDto } from "./publicQuestionDto.type.ts";

// Un thème vu par l'écran joueurs. validatedPoints, pot et remainingPoints : la barre de progression (points
// validés, en suspens, restants). currentAttempt : le numéro de la prochaine tentative sur la question en cours
export type PublicThemeDto = {
	id: number;
	name: string;
	icon: string;
	color: TunnelColorEnum;
	questionCount: number;
	remainingCount: number;
	validatedPoints: number;
	pot: number;
	remainingPoints: number;
	isCompleted: boolean;
	currentAttempt: number;
	questions: PublicQuestionDto[];
};
