import { interpolate } from "@citadel/common/src/universal/number/interpolate";

import type { Pose } from "../../type/pose.type";
import { getDistance } from "./getDistance";
import { getSignedAngle } from "./getSignedAngle";

// Au-delà, le joueur s'est téléporté (hypertube, réapparition) : glisser jusque-là n'aurait pas de sens
const TELEPORT_DISTANCE = 100;
const SETTLED_DISTANCE = 0.01;
const SETTLED_ANGLE = 0.02;

// Rapproche la vue de la dernière position lue : le jeu n'en donne que quelques-unes par seconde.
// Rend target elle-même une fois arrivée, pour que React n'ait plus rien à redessiner
export function smoothPose(
	current: Pose,
	target: Pose,
	elapsedMs: number,
	smoothingTimeMs: number,
): Pose {
	const distance = getDistance(current.location, target.location);
	const turn = getSignedAngle(current.heading, target.heading);
	const tilt = target.pitch - current.pitch;

	const isSettled =
		distance < SETTLED_DISTANCE &&
		Math.abs(turn) < SETTLED_ANGLE &&
		Math.abs(tilt) < SETTLED_ANGLE;
	if (isSettled || distance > TELEPORT_DISTANCE) return target;

	const ratio = 1 - Math.exp(-elapsedMs / smoothingTimeMs);
	return {
		location: {
			x: interpolate(current.location.x, target.location.x, ratio),
			y: interpolate(current.location.y, target.location.y, ratio),
			z: interpolate(current.location.z, target.location.z, ratio),
		},
		heading: (current.heading + turn * ratio + 360) % 360,
		pitch: current.pitch + tilt * ratio,
	};
}
