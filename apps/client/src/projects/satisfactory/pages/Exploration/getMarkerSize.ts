import { interpolate } from "@citadel/common/src/universal/number/interpolate";

import type { Collectible } from "../../type/collectible.type";

const NEAR_ICON_SIZE = 76;
const FAR_ICON_SIZE = 40;
const EDGE_ICON_SIZE = 30;
const LABEL_HEIGHT = 42;
const DETAIL_HEIGHT = 16;
// En mètres : au-delà, les icônes gardent la plus petite taille
const FAR_ICON_DISTANCE = 1000;

// En pixels. Au bord de l'écran, tous les objets ont la même petite taille
export function getMarkerSize(
	{ detail }: Collectible,
	distance: number,
	isInView: boolean,
): { iconSize: number; width: number; height: number } {
	if (!isInView)
		return {
			iconSize: EDGE_ICON_SIZE,
			width: 60,
			height: EDGE_ICON_SIZE + LABEL_HEIGHT - 6,
		};

	const iconSize = interpolate(
		NEAR_ICON_SIZE,
		FAR_ICON_SIZE,
		Math.min(1, distance / FAR_ICON_DISTANCE),
	);
	return {
		iconSize,
		width: 140,
		height: iconSize + LABEL_HEIGHT + (detail ? DETAIL_HEIGHT : 0),
	};
}
