import type { TunnelColorEnum } from "../../enum/tunnelColor.enum.ts";
import type { ScoreAdjustmentDto } from "../team/scoreAdjustmentDto.type.ts";

// Une équipe au classement officiel. members : réduits à leur initiale (« C. »), comme à la clôture
export type RecapTeamDto = {
	id: number;
	name: string;
	color: TunnelColorEnum;
	rank: number;
	score: number;
	members: string[];
	adjustments: ScoreAdjustmentDto[];
};
