import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

import { tunnelPalette } from "../../palette/tunnelPalette";

type Dot = { x: number; y: number; radius: number; color: TunnelColorEnum };

export function drawTeamDot(
	context: CanvasRenderingContext2D,
	{ x, y, radius, color }: Dot,
): void {
	context.fillStyle = tunnelPalette[color].dark;
	context.beginPath();
	context.arc(x, y, radius, 0, Math.PI * 2);
	context.fill();
}
