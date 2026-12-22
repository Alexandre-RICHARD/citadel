import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";

export type GameTeamBean = {
	id: number;
	name: string;
	color: TunnelColorEnum;
	playOrder: number;
	members: string[];
};
