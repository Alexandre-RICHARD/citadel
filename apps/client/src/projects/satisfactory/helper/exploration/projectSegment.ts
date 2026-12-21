import type { Point } from "@citadel/common/src/universal/geometry/point.type";
import { interpolate } from "@citadel/common/src/universal/number/interpolate";

import type { Location } from "../../type/location.type";
import type { Camera } from "./camera.type";
import type { CameraPoint } from "./cameraPoint.type";
import { toCameraPoint } from "./toCameraPoint";
import { toScreenPoint } from "./toScreenPoint";

const NEAR_DEPTH = 0.5;

function cutAtNearDepth(behind: CameraPoint, ahead: CameraPoint): CameraPoint {
	const ratio = (NEAR_DEPTH - behind.depth) / (ahead.depth - behind.depth);
	return {
		depth: NEAR_DEPTH,
		right: interpolate(behind.right, ahead.right, ratio),
		up: interpolate(behind.up, ahead.up, ratio),
	};
}

// La partie du segment devant le joueur, à l'écran ; null s'il est tout entier derrière lui
export function projectSegment(
	from: Location,
	to: Location,
	camera: Camera,
): [Point, Point] | null {
	const start = toCameraPoint(from, camera.pose);
	const end = toCameraPoint(to, camera.pose);
	const isStartAhead = start.depth >= NEAR_DEPTH;
	const isEndAhead = end.depth >= NEAR_DEPTH;
	if (!isStartAhead && !isEndAhead) return null;

	return [
		toScreenPoint(isStartAhead ? start : cutAtNearDepth(start, end), camera),
		toScreenPoint(isEndAhead ? end : cutAtNearDepth(end, start), camera),
	];
}
