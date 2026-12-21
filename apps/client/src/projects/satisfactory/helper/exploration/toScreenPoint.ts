import type { Point } from "@citadel/common/src/universal/geometry/point.type";

import type { Camera } from "./camera.type";
import type { CameraPoint } from "./cameraPoint.type";

// Avec une distance focale d'une demi-largeur, la vue couvre 90° d'un bord à l'autre, comme le jeu par défaut
export function toScreenPoint(
	{ depth, right, up }: CameraPoint,
	{ width, height }: Pick<Camera, "width" | "height">,
): Point {
	const focalLength = width / 2;
	return {
		x: width / 2 + (focalLength * right) / depth,
		y: height / 2 - (focalLength * up) / depth,
	};
}
