import { traceArch } from "@citadel/common/src/browser/canvas/traceArch";
import { hexToRgba } from "@citadel/common/src/universal/color/hexToRgba";

import type { BackgroundEffect } from "./backgroundEffect.type";

// Une arche part du fond toutes les ARCH_INTERVAL secondes et met TRAVEL_SECONDS à sortir de l'écran
const ARCH_INTERVAL = 1.1;
const TRAVEL_SECONDS = 9;
// Le point de fuite reste sur la droite, loin du texte de la présentation
const VANISHING_X = 0.8;
const VANISHING_Y = 0.56;
// Une arche sur quatre prend la couleur du projet : le niveau extrême, la quatrième arche allumée
const ACCENT_EVERY = 4;

// Le Tunnel : des arches emboîtées qui viennent du fond, comme un tunnel qu'on traverse. La perspective est simple :
// la taille d'une arche suit l'inverse de sa profondeur, qui diminue au fil du temps
export function createArchesEffect(): BackgroundEffect {
	let elapsed = 0;

	return {
		draw(context, { width, height, deltaTime, palette }) {
			elapsed += deltaTime;
			const center = { x: VANISHING_X * width, y: VANISHING_Y * height };
			const nearestHalfWidth = 0.55 * Math.min(width, height);
			const newestIndex = Math.floor(elapsed / ARCH_INTERVAL);
			const archCount = Math.ceil(TRAVEL_SECONDS / ARCH_INTERVAL);

			context.lineCap = "round";
			// Des plus lointaines aux plus proches : les proches passent par-dessus
			for (let index = newestIndex; index > newestIndex - archCount; index--) {
				const age = elapsed - index * ARCH_INTERVAL;
				// Profondeur de 8 (au fond) à 1 (au premier plan), puis l'arche sort
				const depth = 8 - (7 * age) / TRAVEL_SECONDS;
				if (age < 0 || depth <= 0.6) continue;
				const halfWidth = nearestHalfWidth / depth;
				// Apparaît au fond, s'efface au premier plan
				const fade = Math.min(1, age / 1.5) * Math.min(1, (depth - 0.6) / 0.8);
				const isAccent = index % ACCENT_EVERY === 0;
				context.strokeStyle = hexToRgba(
					isAccent ? palette.accent : palette.text,
					(isAccent ? 0.7 : 0.16) * fade,
				);
				context.lineWidth = Math.max(1, halfWidth * 0.06);
				context.beginPath();
				traceArch(context, center, halfWidth, false);
				context.stroke();
			}
		},
	};
}
