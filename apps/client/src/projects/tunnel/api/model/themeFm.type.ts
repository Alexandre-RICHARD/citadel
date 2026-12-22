import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

// Les compteurs ne portent que sur les questions du compte, même dans un thème public
export type ThemeFm = {
	id: number;
	name: string;
	icon: string;
	color: TunnelColorEnum;
	isPublic: boolean;
	// [faciles, intermédiaires, difficiles, extrêmes]
	questionCountByDifficulty: [number, number, number, number];
	questionCount: number;
	usedQuestionCount: number;
	// Créé de façon optimiste, pas encore confirmé par le serveur
	isTemporary: boolean;
};
