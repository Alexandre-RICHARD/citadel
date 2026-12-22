import type { TunnelColorEnum } from "../../enum/tunnelColor.enum.ts";
import type { HostQuestionDto } from "./hostQuestionDto.type.ts";

// Un thème choisi pour la partie, recopié de la banque. sourceThemeId : vide si le thème de la banque a été supprimé.
// questions : vide tant que le tirage n'est pas fait. reserveCount : les questions non tirées, gardées en réserve.
// availableCount : les questions de la banque qu'un tirage pourrait prendre, avec les options actuelles.
// pot : la cagnotte, somme des points des questions en suspens
export type HostThemeDto = {
	id: number;
	sourceThemeId: number | null;
	name: string;
	icon: string;
	color: TunnelColorEnum;
	questions: HostQuestionDto[];
	reserveCount: number;
	availableCount: number;
	pot: number;
	isCompleted: boolean;
};
