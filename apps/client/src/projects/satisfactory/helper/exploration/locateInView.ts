import type { Point } from "@citadel/common/src/universal/geometry/point.type";
import { clamp } from "@citadel/common/src/universal/number/clamp";

import type { Location } from "../../type/location.type";
import type { Camera } from "./camera.type";
import { getBearing } from "./getBearing";
import { getSignedAngle } from "./getSignedAngle";
import { toCameraPoint } from "./toCameraPoint";
import { toScreenPoint } from "./toScreenPoint";
import type { ViewLocation } from "./viewLocation.type";

const EDGE_X = 40;
const EDGE_TOP = 64;
const EDGE_BOTTOM = 48;
const HALF_VIEW_ANGLE = 45;
const HALF_TURN = 180;

// Le bord de l'écran se parcourt comme on se retourne : du milieu du côté, juste hors de la vue, jusqu'au milieu du bas,
// juste derrière le joueur
function getEdgePoint(turn: number, { width, height }: Camera): Point {
	const middleY = height / 2;
	const bottomY = height - EDGE_BOTTOM;
	const sideLength = bottomY - middleY;
	const bottomLength = width / 2 - EDGE_X;

	const ratio = clamp(
		(Math.abs(turn) - HALF_VIEW_ANGLE) / (HALF_TURN - HALF_VIEW_ANGLE),
		0,
		1,
	);
	const path = ratio * (sideLength + bottomLength);
	const distanceToSide = EDGE_X + Math.max(0, path - sideLength);
	return {
		x: turn < 0 ? distanceToSide : width - distanceToSide,
		y: middleY + Math.min(path, sideLength),
	};
}

export function locateInView(target: Location, camera: Camera): ViewLocation {
	const turn = getSignedAngle(
		camera.pose.heading,
		getBearing(camera.pose.location, target),
	);

	const cameraPoint = toCameraPoint(target, camera.pose);
	if (cameraPoint.depth > 0) {
		const { x, y } = toScreenPoint(cameraPoint, camera);
		if (x >= 0 && x <= camera.width)
			return {
				// Trop haut ou trop bas : au bord, dans la bonne direction
				point:
					y >= 0 && y <= camera.height
						? { x, y }
						: {
								x: clamp(x, EDGE_X, camera.width - EDGE_X),
								y: clamp(y, EDGE_TOP, camera.height - EDGE_BOTTOM),
							},
				isInView: y >= 0 && y <= camera.height,
				turn,
			};
	}

	return { point: getEdgePoint(turn, camera), isInView: false, turn };
}
