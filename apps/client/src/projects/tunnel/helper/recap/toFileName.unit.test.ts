import { describe, expect, it } from "vitest";

import { toFileName } from "./toFileName";

describe("toFileName.ts", () => {
	describe("Building a file name", () => {
		it("SHOULD drop accents and join words with dashes WHEN the title is French", () => {
			expect(toFileName("Réveillon à Lyon : 2026 !", "png")).toBe(
				"reveillon-a-lyon-2026.png",
			);
		});

		it("SHOULD fall back to the project name WHEN nothing readable is left", () => {
			expect(toFileName("🎉", "csv")).toBe("le-tunnel.csv");
		});
	});
});
