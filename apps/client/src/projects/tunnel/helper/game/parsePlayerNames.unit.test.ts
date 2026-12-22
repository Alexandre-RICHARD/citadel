import { describe, expect, it } from "vitest";

import { parsePlayerNames } from "./parsePlayerNames";

describe("parsePlayerNames.ts", () => {
	describe("Reading a list of players", () => {
		it("SHOULD return one trimmed name per line WHEN lines have spaces around", () => {
			// Arrange
			const text = "  Alice \nBob\r\n Chloé";

			// Act
			const names = parsePlayerNames(text);

			// Assert
			expect(names).toEqual(["Alice", "Bob", "Chloé"]);
		});

		it("SHOULD skip blank lines WHEN the list has empty or whitespace lines", () => {
			// Arrange
			const text = "Alice\n\n   \nBob\n";

			// Act
			const names = parsePlayerNames(text);

			// Assert
			expect(names).toEqual(["Alice", "Bob"]);
		});

		it("SHOULD cut a name to 50 characters WHEN it is longer", () => {
			// Arrange
			const text = "a".repeat(60);

			// Act
			const names = parsePlayerNames(text);

			// Assert
			expect(names).toEqual(["a".repeat(50)]);
		});
	});
});
