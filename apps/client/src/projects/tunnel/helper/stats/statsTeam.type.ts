import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

// Ce que les stats montrent d'une équipe, à la TV comme dans le récapitulatif
export type StatsTeam = {
	id: number;
	name: string;
	color: TunnelColorEnum;
	playOrder: number;
	score: number;
	adjustments: { points: number; reason: string }[];
};
