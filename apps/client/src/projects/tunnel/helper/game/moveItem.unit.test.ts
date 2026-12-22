import { describe, expect, it } from "vitest";

import { moveItem } from "./moveItem";

describe("moveItem.ts", () => {
	describe("move", () => {
		it("SHOULD move the item up WHEN it goes to a lower index", () => {
			expect(moveItem(["a", "b", "c"], 2, 1)).toEqual(["a", "c", "b"]);
		});

		it("SHOULD leave the list unchanged WHEN the target is out of bounds", () => {
			expect(moveItem(["a", "b"], 0, -1)).toEqual(["a", "b"]);
		});
	});
});
