import type { Location } from "./location.type";

// Où se tient le joueur (en mètres) et où il regarde (en degrés)
export type Pose = {
	location: Location;
	// 0 = nord, 90 = est
	heading: number;
	// -90 = vers le bas, 90 = vers le haut
	pitch: number;
};
