import { describe, expect, it } from "vitest";

import { TunnelColorEnum } from "../../enum/tunnelColor.enum.ts";
import { findFreeColor } from "./findFreeColor.ts";

describe("findFreeColor.ts", () => {
	describe("choice", () => {
		it("SHOULD propose a hue far from the taken ones WHEN red and blue are taken", () => {
			expect(findFreeColor([TunnelColorEnum.RED, TunnelColorEnum.BLUE])).toBe(
				TunnelColorEnum.GREEN,
			);
		});

		it("SHOULD give null WHEN all ten colors are taken", () => {
			expect(findFreeColor(Object.values(TunnelColorEnum))).toBeNull();
		});
	});
});
