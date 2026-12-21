import type { Location } from "../../type/location.type";

const CENTIMETERS_PER_METER = 100;

// Le jeu compte en centimètres
export function toMeters({ x, y, z }: Location): Location {
	return {
		x: x / CENTIMETERS_PER_METER,
		y: y / CENTIMETERS_PER_METER,
		z: z / CENTIMETERS_PER_METER,
	};
}
