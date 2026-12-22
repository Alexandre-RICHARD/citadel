import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

// L'ordre de proposition : chaque nouvelle équipe reçoit la teinte la plus éloignée des précédentes (rouge puis
// orange se confondraient depuis le canapé)
const PROPOSAL_ORDER = [
	TunnelColorEnum.RED,
	TunnelColorEnum.BLUE,
	TunnelColorEnum.GREEN,
	TunnelColorEnum.GOLD,
	TunnelColorEnum.VIOLET,
	TunnelColorEnum.TEAL,
	TunnelColorEnum.ORANGE,
	TunnelColorEnum.PINK,
	TunnelColorEnum.INDIGO,
	TunnelColorEnum.SLATE,
];

// La prochaine couleur libre à proposer ; null si les dix sont prises
export function findFreeColor(
	takenColors: readonly TunnelColorEnum[],
): TunnelColorEnum | null {
	return PROPOSAL_ORDER.find((color) => !takenColors.includes(color)) ?? null;
}
