import type { TunnelColorEnum } from "../../enum/tunnelColor.enum.ts";
import type { ScoreAdjustmentDto } from "../team/scoreAdjustmentDto.type.ts";

export type PublicTeamDto = {
	id: number;
	name: string;
	color: TunnelColorEnum;
	playOrder: number;
	members: string[];
	score: number;
	adjustments: ScoreAdjustmentDto[];
	isPaused: boolean;
};
