import { describe, expect, it } from "vitest";

import { normalizeGameCode } from "./normalizeGameCode";

describe("normalizeGameCode.ts", () => {
	describe("typed code", () => {
		it("SHOULD drop spaces and dashes WHEN the code is copied by hand", () => {
			expect(normalizeGameCode(" ABCD-23 45 ")).toBe("ABCD2345");
		});

		it("SHOULD use upper case WHEN the code is typed in lower case", () => {
			expect(normalizeGameCode("abcd2345")).toBe("ABCD2345");
		});
	});
});
