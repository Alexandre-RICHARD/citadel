import type { Point } from "@citadel/common/src/universal/geometry/point.type";

export type ViewLocation = {
	point: Point;
	// Hors de la vue, le point est au bord de l'écran
	isInView: boolean;
	// De combien se tourner pour lui faire face, à gauche si négatif
	turn: number;
};
