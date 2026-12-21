import type { Pose } from "../../type/pose.type";

export type Camera = {
	pose: Pose;
	// Taille de la vue, en pixels
	width: number;
	height: number;
};
