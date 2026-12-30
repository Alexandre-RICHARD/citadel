import { describe, expect, it } from "vitest";

import { wrapText } from "./wrapText";

// Une police où chaque caractère mesure 1
const context = {
	measureText: (text: string) => ({ width: text.length }) as TextMetrics,
};

describe("wrapText.ts", () => {
	describe("Lines", () => {
		it("SHOULD break between words WHEN the text is too wide", () => {
			expect(wrapText(context, "un deux trois", 7)).toEqual([
				"un deux",
				"trois",
			]);
		});

		it("SHOULD keep a word whole WHEN it is wider than the line", () => {
			expect(wrapText(context, "un extraordinaire", 5)).toEqual([
				"un",
				"extraordinaire",
			]);
		});
	});
});
