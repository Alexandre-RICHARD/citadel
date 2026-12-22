import type { Point } from "../../universal/geometry/point.type.ts";

// Hauteur des montants sous le demi-cercle, en part de la demi-largeur : les proportions des arches du Tunnel
const LEG_RATIO = 0.8;

/**
 * Ajoute au chemin en cours une arche (deux montants surmontés d'un demi-cercle), centrée sur center : elle tient
 * entre center.y - 0.9 × halfWidth et center.y + 0.9 × halfWidth. Fermée, elle se remplit ; ouverte, ses montants
 * restent libres en bas, pour un trait. L'appelant ouvre le chemin
 */
export function traceArch(
	context: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
	center: Point,
	halfWidth: number,
	isClosed: boolean,
): void {
	const halfHeight = ((1 + LEG_RATIO) / 2) * halfWidth;
	const bottom = center.y + halfHeight;
	const circleCenterY = center.y - halfHeight + halfWidth;
	context.moveTo(center.x - halfWidth, bottom);
	context.lineTo(center.x - halfWidth, circleCenterY);
	context.arc(center.x, circleCenterY, halfWidth, Math.PI, 0);
	context.lineTo(center.x + halfWidth, bottom);
	if (isClosed) context.closePath();
}
