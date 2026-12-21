import type { Location } from "../../type/location.type";
import type { Pose } from "../../type/pose.type";
import type { CameraPoint } from "./cameraPoint.type";

const RADIANS_PER_DEGREE = Math.PI / 180;

export function toCameraPoint(point: Location, pose: Pose): CameraPoint {
	const heading = pose.heading * RADIANS_PER_DEGREE;
	const pitch = pose.pitch * RADIANS_PER_DEGREE;
	const east = point.x - pose.location.x;
	const south = point.y - pose.location.y;
	const height = point.z - pose.location.z;

	const forward = east * Math.sin(heading) - south * Math.cos(heading);
	return {
		depth: forward * Math.cos(pitch) + height * Math.sin(pitch),
		right: east * Math.cos(heading) + south * Math.sin(heading),
		up: height * Math.cos(pitch) - forward * Math.sin(pitch),
	};
}
