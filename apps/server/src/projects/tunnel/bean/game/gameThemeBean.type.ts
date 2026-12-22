import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";

import type { GameQuestionBean } from "./gameQuestionBean.type.ts";

// Un thème de la partie. questions : les questions tirées, dans l'ordre de jeu. reserveCount : les non tirées.
// availableCount : ce qu'un nouveau tirage pourrait prendre dans la banque (calculé en brouillon seulement)
export type GameThemeBean = {
	id: number;
	sourceThemeId: number | null;
	name: string;
	icon: string;
	color: TunnelColorEnum;
	position: number;
	questions: GameQuestionBean[];
	reserveCount: number;
	availableCount: number;
};
