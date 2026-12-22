import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";

export type GameThemeRow = {
	id: number;
	sourceThemeId: number | null;
	name: string;
	icon: string;
	color: TunnelColorEnum;
	position: number;
};
