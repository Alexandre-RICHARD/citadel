import { describe, expect, it } from "vitest";

import { filterEmojis } from "./filterEmojis";

const star = { emoji: "⭐", annotation: "étoile", group: 5, version: 1 };
const ball = {
	emoji: "⚽",
	annotation: "ballon de football",
	tags: ["sport"],
	group: 6,
	version: 1,
};

describe("filterEmojis.ts", () => {
	describe("without search", () => {
		it("SHOULD keep the opened category WHEN the search is empty", () => {
			expect(filterEmojis([star, ball], "  ", 6)).toEqual([ball]);
		});
	});

	describe("with a search", () => {
		it("SHOULD ignore accents and categories WHEN searching a name", () => {
			expect(filterEmojis([star, ball], "Etoile", 6)).toEqual([star]);
		});

		it("SHOULD match the tags WHEN the name differs", () => {
			expect(filterEmojis([star, ball], "sport", 5)).toEqual([ball]);
		});
	});
});
