import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";

export type ThemeRow = {
	id: number;
	userId: number | null;
	name: string;
	icon: string;
	color: TunnelColorEnum;
	createdAt: Date;
	updatedAt: Date;
};
