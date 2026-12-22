import { traceArch } from "@citadel/common/src/browser/canvas/traceArch";
import { easeInOutCubic } from "@citadel/common/src/universal/animation/easeInOutCubic";
import { clamp } from "@citadel/common/src/universal/number/clamp";

import { TransitionPhaseEnum } from "../transitionPhase.enum";
import type { TransitionPoint } from "../transitionPoint.type";
import type { TransitionPainter } from "./transitionPainter.type";
import type { TransitionPainterOptions } from "./transitionPainterOptions.type";

// Retard de chaque arche sur la précédente, en part de la phase
const STAGGER = 0.09;
// Une arche tient le cercle de 0,9 fois sa demi-largeur : il faut un peu plus que le coin le plus loin pour tout couvrir
const COVER_FACTOR = 1.25;

// Le Tunnel : des arches emboîtées, une par couleur du projet, s'ouvrent depuis le bouton comme l'entrée d'un tunnel ;
// la dernière, couleur du fond, couvre l'écran. Au retour, elles s'ouvrent au centre et laissent voir la page
export function createArchesPainter({
	width,
	height,
	palette,
	origin,
}: TransitionPainterOptions): TransitionPainter {
	const colors = [...palette.decorations, palette.background];
	const center = { x: width / 2, y: height / 2 };

	function getMaxHalfWidth(from: TransitionPoint): number {
		return (
			COVER_FACTOR *
			Math.max(
				Math.hypot(from.x, from.y),
				Math.hypot(width - from.x, from.y),
				Math.hypot(from.x, height - from.y),
				Math.hypot(width - from.x, height - from.y),
			)
		);
	}

	// Demi-largeur de chaque arche : la première part la première et reste la plus grande
	function getHalfWidths(progress: number, maxHalfWidth: number): number[] {
		const duration = 1 - (colors.length - 1) * STAGGER;
		return colors.map(
			(_color, index) =>
				easeInOutCubic(clamp((progress - index * STAGGER) / duration, 0, 1)) *
				maxHalfWidth,
		);
	}

	function fillArch(
		context: CanvasRenderingContext2D,
		at: TransitionPoint,
		halfWidth: number,
	): void {
		if (halfWidth <= 0) return;
		context.beginPath();
		traceArch(context, at, halfWidth, true);
		context.fill();
	}

	return {
		draw(context, { phase, progress }) {
			if (phase === TransitionPhaseEnum.Cover) {
				getHalfWidths(progress, getMaxHalfWidth(origin)).forEach(
					(halfWidth, index) => {
						context.fillStyle = colors[index];
						fillArch(context, origin, halfWidth);
					},
				);
				return;
			}

			// Le fond, des bandes de couleur, puis un trou en forme d'arche qui laisse voir la page
			const halfWidths = getHalfWidths(progress, getMaxHalfWidth(center));
			context.fillStyle = palette.background;
			context.fillRect(0, 0, width, height);
			halfWidths.slice(0, -1).forEach((halfWidth, index) => {
				context.fillStyle = colors[index];
				fillArch(context, center, halfWidth);
			});
			context.globalCompositeOperation = "destination-out";
			fillArch(context, center, halfWidths.at(-1) ?? 0);
			context.globalCompositeOperation = "source-over";
		},
	};
}
