import type { Location } from "../../type/location.type";

const DEGREES_PER_RADIAN = 180 / Math.PI;

// Cap à suivre pour aller d'un point à l'autre : dans le jeu, x va vers l'est et y vers le sud
export function getBearing(from: Location, to: Location): number {
	const bearing = Math.atan2(to.x - from.x, from.y - to.y) * DEGREES_PER_RADIAN;
	return bearing < 0 ? bearing + 360 : bearing;
}
