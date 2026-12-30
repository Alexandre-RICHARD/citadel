import { describe, expect, it } from "vitest";

import { isGameCode } from "./isGameCode.ts";

describe("isGameCode.ts", () => {
	describe("accepted values", () => {
		it("SHOULD accept a code WHEN it has eight characters of the alphabet", () => {
			expect(isGameCode("ABCD2345")).toBe(true);
		});
	});

	describe("rejected values", () => {
		it.each([
			{ reason: "it is empty", value: "" },
			{ reason: "it is too short", value: "ABCD234" },
			{ reason: "it is too long", value: "ABCD23456" },
			{ reason: "it holds an ambiguous character", value: "ABCD2340" },
			{ reason: "it is in lower case", value: "abcd2345" },
		])("SHOULD reject a code WHEN $reason", ({ value }) => {
			expect(isGameCode(value)).toBe(false);
		});
	});
});
