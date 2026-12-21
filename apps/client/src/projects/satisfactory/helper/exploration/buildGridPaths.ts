import type { Location } from "../../type/location.type";
import type { Camera } from "./camera.type";
import type { GroundSegment } from "./groundSegment.type";
import { toPathData } from "./toPathData";

const GRID_STEP = 25;
const GRID_REACH = 300;

// Le quadrillage est accroché au monde, pas au joueur : il défile sous lui quand il avance. Il s'efface avec la distance
export function buildGridPaths(
	camera: Camera,
	groundHeight: number,
): { d: string; opacity: number }[] {
	const { x, y } = camera.pose.location;
	const originX = Math.round(x / GRID_STEP) * GRID_STEP;
	const originY = Math.round(y / GRID_STEP) * GRID_STEP;
	const segmentsByBand: GroundSegment[][] = [[], [], [], []];

	function toGround(east: number, south: number): Location {
		return { x: originX + east, y: originY + south, z: groundHeight };
	}
	function addSegment(from: Location, to: Location): void {
		const distance = Math.hypot(
			(from.x + to.x) / 2 - x,
			(from.y + to.y) / 2 - y,
		);
		const band = Math.floor((distance / GRID_REACH) * segmentsByBand.length);
		segmentsByBand[band]?.push([from, to]);
	}

	for (let across = -GRID_REACH; across <= GRID_REACH; across += GRID_STEP)
		for (let along = -GRID_REACH; along < GRID_REACH; along += GRID_STEP) {
			addSegment(toGround(across, along), toGround(across, along + GRID_STEP));
			addSegment(toGround(along, across), toGround(along + GRID_STEP, across));
		}

	return segmentsByBand.map((segments, band) => ({
		d: toPathData(segments, camera),
		opacity: 1 - band / segmentsByBand.length,
	}));
}
