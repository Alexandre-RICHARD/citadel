import { describe, expect, it } from "vitest";

import { buildArpeggio } from "./buildArpeggio";

describe("buildArpeggio.ts", () => {
	describe("start of the notes", () => {
		it("SHOULD space the notes WHEN a step is given", () => {
			expect(
				buildArpeggio([100, 200], { start: 1, step: 0.5, duration: 2 }),
			).toEqual([
				{ frequency: 100, start: 1, duration: 2 },
				{ frequency: 200, start: 1.5, duration: 2 },
			]);
		});

		it("SHOULD play a chord WHEN the step is zero", () => {
			const starts = buildArpeggio([100, 200], {
				start: 1,
				step: 0,
				duration: 2,
			}).map(({ start }) => start);

			expect(starts).toEqual([1, 1]);
		});
	});
});
