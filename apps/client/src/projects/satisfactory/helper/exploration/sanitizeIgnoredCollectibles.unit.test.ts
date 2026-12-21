import { describe, expect, it } from "vitest";

import { sanitizeIgnoredCollectibles } from "./sanitizeIgnoredCollectibles";

describe("sanitizeIgnoredCollectibles.ts", () => {
	describe("stored value", () => {
		it("SHOULD be empty WHEN nothing valid is stored", () => {
			expect(sanitizeIgnoredCollectibles(undefined)).toStrictEqual([]);
		});

		it("SHOULD keep only the valid items", () => {
			expect(
				sanitizeIgnoredCollectibles([
					{ id: "a", name: "Slug" },
					{ id: 1 },
					null,
				]),
			).toStrictEqual([{ id: "a", name: "Slug" }]);
		});
	});
});
