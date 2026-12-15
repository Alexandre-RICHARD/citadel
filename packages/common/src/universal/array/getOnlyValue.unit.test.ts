import { describe, expect, it } from "vitest";

import { getOnlyValue } from "./getOnlyValue.ts";

describe("getOnlyValue.ts", () => {
	describe("one value", () => {
		it("SHOULD give it", () => {
			expect(getOnlyValue([7])).toBe(7);
		});
	});

	describe("no single value", () => {
		it.each([
			{ reason: "the list is empty", values: [] },
			{ reason: "it holds several values", values: [7, 8] },
		])("SHOULD give null WHEN $reason", ({ values }) => {
			expect(getOnlyValue(values)).toBeNull();
		});
	});
});
