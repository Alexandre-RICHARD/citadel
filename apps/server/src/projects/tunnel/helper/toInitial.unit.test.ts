import { describe, expect, it } from "vitest";

import { toInitial } from "./toInitial.ts";

describe("toInitial.ts", () => {
	describe("Reducing a first name", () => {
		it("SHOULD keep the uppercase first letter and a dot WHEN the name is lowercase", () => {
			expect(toInitial("camille")).toBe("C.");
		});

		it("SHOULD keep an accented letter whole WHEN the name starts with one", () => {
			expect(toInitial("Élodie")).toBe("É.");
		});

		it("SHOULD stay the same WHEN the name is already an initial", () => {
			expect(toInitial("C.")).toBe("C.");
		});
	});
});
