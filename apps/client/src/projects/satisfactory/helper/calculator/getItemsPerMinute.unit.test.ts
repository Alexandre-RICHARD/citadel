import { describe, expect, it } from "vitest";

import { getItemsPerMinute } from "./getItemsPerMinute";

describe("getItemsPerMinute.ts", () => {
	describe("rates", () => {
		it("SHOULD convert a cycle into a rate per minute", () => {
			expect(getItemsPerMinute({ cycleDuration: 6, cycleItemCount: 2 })).toBe(
				20,
			);
		});

		it("SHOULD round to two decimals", () => {
			expect(getItemsPerMinute({ cycleDuration: 7, cycleItemCount: 1 })).toBe(
				8.57,
			);
		});
	});
});
