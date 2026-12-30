import type { TunnelColorEnum } from "../../enum/tunnelColor.enum.ts";
import type { StatsThemeSegmentDto } from "./statsThemeSegmentDto.type.ts";

// À qui sont allés les points d'un thème. segments : ses questions réussies, dans l'ordre. remainingPoints : ceux des
// questions jamais réussies, en un seul bloc : leur niveau reste secret, le hors compétition peut encore les jouer
export type StatsThemeDto = {
	id: number;
	name: string;
	icon: string;
	color: TunnelColorEnum;
	segments: StatsThemeSegmentDto[];
	remainingPoints: number;
};
