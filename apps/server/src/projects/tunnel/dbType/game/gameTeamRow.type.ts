import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";

export type GameTeamRow = {
	id: number;
	name: string;
	color: TunnelColorEnum;
	playOrder: number;
};
