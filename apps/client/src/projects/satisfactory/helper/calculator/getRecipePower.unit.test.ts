import { describe, expect, it } from "vitest";

import { RECIPES } from "../../dictionaries/recipes";
import { RecipesEnum } from "../../enums/recipes.enum";
import { getRecipePower } from "./getRecipePower";

// 6 s par cycle, dans un constructeur de 4 MW
const recipe = RECIPES[RecipesEnum.Iron_Plate];

describe("getRecipePower.ts", () => {
	describe("clock speed", () => {
		it("SHOULD keep the base values WHEN the machine runs at 100 %", () => {
			expect(getRecipePower({ recipe, overclocking: 100 })).toStrictEqual({
				cycleDuration: 6,
				requiredPower: 4,
				requiredEnergy: 24,
			});
		});

		it("SHOULD shorten the cycle and raise the power faster than the speed WHEN overclocked", () => {
			const { cycleDuration, requiredPower } = getRecipePower({
				recipe,
				overclocking: 250,
			});

			expect(cycleDuration).toBeCloseTo(2.4);
			expect(requiredPower).toBeCloseTo(4 * 2.5 ** 1.321928);
		});
	});
});
