import type { TunnelColorEnum } from "../../enum/tunnelColor.enum.ts";
import type { RecapQuestionDto } from "./recapQuestionDto.type.ts";

// Un thème de la partie et ses questions validées ; questionCount : toutes ses questions en jeu, validées ou non
export type RecapThemeDto = {
	id: number;
	name: string;
	icon: string;
	color: TunnelColorEnum;
	questionCount: number;
	questions: RecapQuestionDto[];
};
