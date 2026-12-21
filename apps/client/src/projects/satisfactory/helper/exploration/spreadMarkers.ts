import type { Marker } from "./marker.type";

// Sans cet écart, un arrondi (y - h + h > y) laisserait deux objets empilés se chevaucher, et la boucle tourner sans fin
const GAP = 1;

function findOverlap(marker: Marker, placed: Marker[]): Marker | undefined {
	return placed.find(
		(other) =>
			Math.abs(other.centerX - marker.centerX) <
				(other.width + marker.width) / 2 &&
			marker.top < other.top + other.height &&
			other.top < marker.top + marker.height,
	);
}

function shift(marker: Marker, placed: Marker[], isUpwards: boolean): Marker {
	let shifted = marker;
	let overlap = findOverlap(shifted, placed);
	while (overlap) {
		shifted = {
			...shifted,
			top: isUpwards
				? overlap.top - shifted.height - GAP
				: overlap.top + overlap.height + GAP,
		};
		overlap = findOverlap(shifted, placed);
	}
	return shifted;
}

// Empile les objets qui se cacheraient l'un l'autre, comme ceux d'une même épave : chacun doit rester cliquable. Le premier
// garde sa place, les suivants montent, ou descendent s'ils sortaient par le haut
export function spreadMarkers(
	markers: readonly Marker[],
	minTop: number,
): Marker[] {
	const placed: Marker[] = [];
	for (const marker of markers) {
		const raised = shift(marker, placed, true);
		placed.push(raised.top >= minTop ? raised : shift(marker, placed, false));
	}
	return placed;
}
