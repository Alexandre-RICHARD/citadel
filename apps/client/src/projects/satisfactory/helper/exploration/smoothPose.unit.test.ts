import { describe, expect, it } from "vitest";

import type { Pose } from "../../type/pose.type";
import { smoothPose } from "./smoothPose";

const NORTH_WEST: Pose = {
	location: { x: 0, y: 0, z: 0 },
	heading: 350,
	pitch: 0,
};

describe("smoothPose.ts", () => {
	describe("movement", () => {
		it("SHOULD get closer without overshooting", () => {
			const target = { ...NORTH_WEST, location: { x: 10, y: 0, z: 0 } };

			const { x } = smoothPose(NORTH_WEST, target, 16, 120).location;

			expect(x).toBeGreaterThan(0);
			expect(x).toBeLessThan(10);
		});

		it("SHOULD turn through the north WHEN it is the shortest way", () => {
			const { heading } = smoothPose(
				NORTH_WEST,
				{ ...NORTH_WEST, heading: 10 },
				16,
				120,
			);

			expect(heading).toBeGreaterThan(350);
		});
	});

	describe("arrival", () => {
		it("SHOULD return the target itself WHEN it is reached", () => {
			const target = { ...NORTH_WEST };

			expect(smoothPose(NORTH_WEST, target, 16, 120)).toBe(target);
		});

		it("SHOULD jump to the target WHEN the player teleported", () => {
			const target = { ...NORTH_WEST, location: { x: 5000, y: 0, z: 0 } };

			expect(smoothPose(NORTH_WEST, target, 16, 120)).toBe(target);
		});
	});
});
