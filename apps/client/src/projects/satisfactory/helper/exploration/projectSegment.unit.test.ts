import { describe, expect, it } from "vitest";

import type { Camera } from "./camera.type";
import { projectSegment } from "./projectSegment";

const CAMERA: Camera = {
	pose: { location: { x: 0, y: 0, z: 0 }, heading: 0, pitch: 0 },
	width: 1000,
	height: 800,
};

describe("projectSegment.ts", () => {
	describe("visible part", () => {
		it("SHOULD be null WHEN the segment is behind the player", () => {
			expect(
				projectSegment({ x: 0, y: 5, z: 0 }, { x: 0, y: 10, z: 0 }, CAMERA),
			).toBeNull();
		});

		it("SHOULD cut the part behind the player WHEN the segment crosses their position", () => {
			const segment = projectSegment(
				{ x: 1, y: 10, z: 0 },
				{ x: 1, y: -10, z: 0 },
				CAMERA,
			);

			expect(segment?.[0].x).toBeCloseTo(1500);
			expect(segment?.[1].x).toBeCloseTo(550);
		});
	});
});
