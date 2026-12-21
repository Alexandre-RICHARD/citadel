import { describe, expect, it } from "vitest";

import { spreadMarkers } from "./spreadMarkers";

function buildMarker(id: string, centerX: number, top: number) {
	return { id, centerX, top, width: 112, height: 100 };
}

describe("spreadMarkers.ts", () => {
	describe("overlapping markers", () => {
		it("SHOULD stack them above the first one", () => {
			const markers = spreadMarkers(
				[
					buildMarker("a", 500, 400),
					buildMarker("b", 510, 410),
					buildMarker("c", 490, 390),
				],
				0,
			);

			expect(markers.map(({ top }) => top)).toStrictEqual([400, 299, 198]);
		});

		it("SHOULD stack them below WHEN there is no room above", () => {
			const markers = spreadMarkers(
				[buildMarker("a", 500, 80), buildMarker("b", 500, 80)],
				70,
			);

			expect(markers.map(({ top }) => top)).toStrictEqual([80, 181]);
		});
	});

	describe("fractional positions", () => {
		it("SHOULD end WHEN rounding makes stacked markers touch", () => {
			const markers = Array.from({ length: 500 }, (_, index) => ({
				id: String(index),
				centerX: 500,
				width: 112,
				top: 400 + index / 7,
				height: 100 / 3 + index / 11,
			}));

			expect(spreadMarkers(markers, 0)).toHaveLength(500);
		});
	});

	describe("separate markers", () => {
		it("SHOULD leave them in place", () => {
			const markers = [buildMarker("a", 100, 400), buildMarker("b", 500, 400)];

			expect(spreadMarkers(markers, 0)).toStrictEqual(markers);
		});
	});
});
