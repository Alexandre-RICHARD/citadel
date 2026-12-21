import type { Camera } from "./camera.type";
import type { GroundSegment } from "./groundSegment.type";
import { projectSegment } from "./projectSegment";

// L'attribut `d` d'un <path> SVG, avec les seules parties visibles
export function toPathData(segments: GroundSegment[], camera: Camera): string {
	return segments
		.map(([from, to]) => projectSegment(from, to, camera))
		.filter((segment) => segment !== null)
		.map(
			([start, end]) =>
				`M${start.x.toFixed(1)} ${start.y.toFixed(1)}L${end.x.toFixed(1)} ${end.y.toFixed(1)}`,
		)
		.join("");
}
