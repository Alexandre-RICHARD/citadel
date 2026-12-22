import type { TunnelColorEnum } from "../../enum/tunnelColor.enum.ts";
import type { ScoreAdjustmentDto } from "../team/scoreAdjustmentDto.type.ts";

// Une équipe de la partie. score : les points des questions qu'elle a encaissées, plus ses ajustements
export type HostTeamDto = {
	id: number;
	name: string;
	color: TunnelColorEnum;
	playOrder: number;
	members: string[];
	score: number;
	adjustments: ScoreAdjustmentDto[];
};
