import type { Location } from "../../type/location.type";
import type { Camera } from "./camera.type";
import type { GroundSegment } from "./groundSegment.type";
import { toPathData } from "./toPathData";

const RING_SIDES = 72;

// Cercle au sol autour du joueur, pour juger des distances
export function buildRingPath(
	camera: Camera,
	groundHeight: number,
	radius: number,
): string {
	function getRingPoint(side: number): Location {
		const angle = (side / RING_SIDES) * 2 * Math.PI;
		return {
			x: camera.pose.location.x + radius * Math.cos(angle),
			y: camera.pose.location.y + radius * Math.sin(angle),
			z: groundHeight,
		};
	}

	const segments = Array.from(
		{ length: RING_SIDES },
		(_, side): GroundSegment => [getRingPoint(side), getRingPoint(side + 1)],
	);
	return toPathData(segments, camera);
}
