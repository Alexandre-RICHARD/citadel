import { describe, expect, it } from "vitest";

import type { Camera } from "./camera.type";
import { locateInView } from "./locateInView";

function buildCamera(heading: number, pitch = 0): Camera {
	return {
		pose: { location: { x: 0, y: 0, z: 0 }, heading, pitch },
		width: 1000,
		height: 800,
	};
}

const EAST = { x: 100, y: 0, z: 0 };

describe("locateInView.ts", () => {
	describe("target in view", () => {
		it("SHOULD be at the center WHEN the player looks straight at it", () => {
			const location = locateInView(EAST, buildCamera(90));

			expect(location.isInView).toBe(true);
			expect(location).toHaveProperty("point.x", expect.closeTo(500));
			expect(location).toHaveProperty("point.y", expect.closeTo(400));
		});

		it("SHOULD be right of the center WHEN the player looks left of it", () => {
			expect(locateInView(EAST, buildCamera(70))).toHaveProperty(
				"point.x",
				expect.closeTo(500 + 500 * Math.tan((20 * Math.PI) / 180)),
			);
		});

		it("SHOULD be above the center WHEN the target is higher", () => {
			expect(locateInView({ ...EAST, z: 20 }, buildCamera(90))).toHaveProperty(
				"point.y",
				expect.closeTo(300),
			);
		});

		it("SHOULD be below the center WHEN the player looks up", () => {
			expect(locateInView(EAST, buildCamera(90, 20))).toHaveProperty(
				"point.y",
				expect.closeTo(400 + 500 * Math.tan((20 * Math.PI) / 180)),
			);
		});
	});

	describe("target out of view", () => {
		it("SHOULD be at the top edge WHEN the target is far above", () => {
			const { isInView, point } = locateInView(
				{ ...EAST, z: 500 },
				buildCamera(90),
			);

			expect(isInView).toBe(false);
			expect(point.x).toBeCloseTo(500);
			expect(point.y).toBe(64);
		});

		it.each([
			{ position: "on the right edge", heading: 30, turn: 60, x: 960 },
			{ position: "on the left edge", heading: 150, turn: -60, x: 40 },
			{ position: "at the bottom center", heading: 270, turn: 180, x: 500 },
		])(
			"SHOULD be $position WHEN the player heads to $heading",
			({ heading, turn, x }) => {
				const location = locateInView(EAST, buildCamera(heading));

				expect(location.isInView).toBe(false);
				expect(location.turn).toBeCloseTo(turn);
				expect(location.point.x).toBeCloseTo(x);
			},
		);

		it("SHOULD go down the edge WHEN the target is further behind", () => {
			const beside = locateInView(EAST, buildCamera(20));
			const behind = locateInView(EAST, buildCamera(340));

			expect(behind.point.y).toBeGreaterThan(beside.point.y);
		});
	});
});
