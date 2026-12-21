import { clamp } from "@citadel/common/src/universal/number/clamp";

const FULL_OPACITY_DISTANCE = 100;
const OPACITY_LOSS_PER_METER = 0.001;
const MIN_OPACITY = 0.1;

// 100 % jusqu'à 100 m, puis 10 % de moins tous les 100 m, jusqu'à 10 % à 1 km
export function getDistanceOpacity(distance: number): number {
	return clamp(
		1 - (distance - FULL_OPACITY_DISTANCE) * OPACITY_LOSS_PER_METER,
		MIN_OPACITY,
		1,
	);
}
