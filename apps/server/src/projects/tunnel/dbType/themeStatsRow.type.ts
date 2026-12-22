import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";

// Un thème et les compteurs des questions du compte qui lit. MariaDB renvoie les SUM en texte : le mapper convertit
export type ThemeStatsRow = {
	id: number;
	name: string;
	icon: string;
	color: TunnelColorEnum;
	isPublic: number;
	easyCount: number | string | null;
	intermediateCount: number | string | null;
	hardCount: number | string | null;
	extremeCount: number | string | null;
	usedCount: number | string | null;
};
