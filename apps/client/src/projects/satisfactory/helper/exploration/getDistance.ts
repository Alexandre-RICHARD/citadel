import type { Location } from "../../type/location.type";

export function getDistance(from: Location, to: Location): number {
	return Math.hypot(to.x - from.x, to.y - from.y, to.z - from.z);
}
