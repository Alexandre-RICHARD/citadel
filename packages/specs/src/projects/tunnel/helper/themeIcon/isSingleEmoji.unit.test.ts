import { describe, expect, it } from "vitest";

import { isSingleEmoji } from "./isSingleEmoji.ts";

describe("isSingleEmoji.ts", () => {
	describe("accepted values", () => {
		it.each([
			{ reason: "a simple emoji", value: "🎬" },
			{ reason: "an emoji with its variation selector", value: "❤️" },
			{ reason: "a skin tone emoji", value: "👍🏽" },
			{ reason: "a family emoji joined by zero width joiners", value: "👨‍👩‍👧‍👦" },
			{ reason: "a flag", value: "🇫🇷" },
		])("SHOULD accept $reason", ({ value }) => {
			expect(isSingleEmoji(value)).toBe(true);
		});
	});

	describe("rejected values", () => {
		it.each([
			{ reason: "an empty string", value: "" },
			{ reason: "a letter", value: "A" },
			{ reason: "a digit", value: "7" },
			{ reason: "two emojis", value: "🎬🎵" },
			{ reason: "an emoji followed by text", value: "🎬 Cinéma" },
		])("SHOULD reject $reason", ({ value }) => {
			expect(isSingleEmoji(value)).toBe(false);
		});
	});
});
