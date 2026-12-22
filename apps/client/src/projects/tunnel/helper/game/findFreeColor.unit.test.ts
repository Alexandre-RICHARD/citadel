import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { describe, expect, it } from "vitest";

import { findFreeColor } from "./findFreeColor";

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
