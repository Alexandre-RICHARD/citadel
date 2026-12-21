import { describe, expect, it } from "vitest";

import { GAME_ITEMS } from "../../dictionaries/gameItems";
import { RECIPES } from "../../dictionaries/recipes";
import { GameItemsEnum } from "../../enums/gameItems.enum";
import { RecipesEnum } from "../../enums/recipes.enum";
import { buildFactoryLine } from "./buildFactoryLine";
import { summariseFactoryLine } from "./summariseFactoryLine";

// Les plaques et les vis viennent toutes deux de lingots de fer
const reinforcedPlateLine = buildFactoryLine({
	item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
	recipe: RECIPES[RecipesEnum.Reinforced_Iron_Plate],
	itemsPerMinute: 5,
});

describe("summariseFactoryLine.ts", () => {
	describe("totals", () => {
		it("SHOULD add up a raw resource WHEN several steps consume it", () => {
			// 5 plaques renforcées : 30 plaques (45 lingots) et 60 vis (15 tiges, 15 lingots)
			expect(
				summariseFactoryLine(reinforcedPlateLine).rawResources,
			).toStrictEqual([
				{ item: GAME_ITEMS[GameItemsEnum.Iron_Ore], quantityPerMinute: 60 },
			]);
		});

		it("SHOULD add up the power of every step", () => {
			const stepPowers: number[] = [];
			function collectPowers(step: typeof reinforcedPlateLine) {
				stepPowers.push(step.powerRequired);
				step.parents.forEach(collectPowers);
			}
			collectPowers(reinforcedPlateLine);
			const { totalPowerRequired, totalEnergyRequired } =
				summariseFactoryLine(reinforcedPlateLine);

			expect(totalPowerRequired).toBeCloseTo(
				stepPowers.reduce((total, power) => total + power, 0),
			);
			expect(totalEnergyRequired).toBeCloseTo((totalPowerRequired * 60) / 5);
		});
	});
});
