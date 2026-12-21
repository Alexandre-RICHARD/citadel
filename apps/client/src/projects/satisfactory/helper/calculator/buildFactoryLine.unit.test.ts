import { describe, expect, it } from "vitest";

import { GAME_ITEMS } from "../../dictionaries/gameItems";
import { RECIPES } from "../../dictionaries/recipes";
import { GameItemsEnum } from "../../enums/gameItems.enum";
import { RecipesEnum } from "../../enums/recipes.enum";
import { buildFactoryLine } from "./buildFactoryLine";

// Une plaque de fer : 3 lingots donnent 2 plaques en 6 s, soit 20 plaques par minute et par constructeur
const ironPlateLine = buildFactoryLine({
	item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
	recipe: RECIPES[RecipesEnum.Iron_Plate],
	itemsPerMinute: 30,
});

describe("buildFactoryLine.ts", () => {
	describe("machines", () => {
		it("SHOULD run just enough machines at the same speed WHEN the rate needs more than one", () => {
			expect(ironPlateLine.buildingNumber).toBe(2);
			expect(ironPlateLine.overclocking).toBe(75);
		});

		it("SHOULD count the power of every machine of the step", () => {
			// Un constructeur consomme 4 MW à 100 %
			expect(ironPlateLine.powerRequired).toBeCloseTo(2 * 4 * 0.75 ** 1.321928);
			expect(ironPlateLine.energyRequired).toBeCloseTo(
				(ironPlateLine.powerRequired * 60) / 30,
			);
		});
	});

	describe("inputs", () => {
		it("SHOULD produce an input with its base recipe at the rate the step consumes", () => {
			const [ingotStep] = ironPlateLine.parents;

			expect(ingotStep.recipe.recipeName).toBe(RecipesEnum.Iron_Ingot);
			expect(ingotStep.quantityPerMinute).toBe(45);
			expect(ingotStep.rawResources).toStrictEqual([
				{ item: GAME_ITEMS[GameItemsEnum.Iron_Ore], quantityPerMinute: 45 },
			]);
		});

		it("SHOULD keep the raw resources of a step WHEN its other inputs are produced", () => {
			const packagedWaterLine = buildFactoryLine({
				item: GAME_ITEMS[GameItemsEnum.Packaged_Water],
				recipe: RECIPES[RecipesEnum.Packaged_Water],
				itemsPerMinute: 60,
			});

			expect(
				packagedWaterLine.rawResources.map(({ item }) => item.name),
			).toStrictEqual([GameItemsEnum.Water]);
			expect(
				packagedWaterLine.parents.map(({ item }) => item.name),
			).toStrictEqual([GameItemsEnum.Empty_Canister]);
		});

		it("SHOULD take an item as an input WHEN the chain already produces it further down", () => {
			// Déconditionner l'eau rend le bidon qu'il a fallu remplir avant
			const canisterLine = buildFactoryLine({
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				recipe: RECIPES[RecipesEnum.Unpackage_Water],
				itemsPerMinute: 60,
			});
			const [packagingStep] = canisterLine.parents;

			expect(packagingStep.parents).toStrictEqual([]);
			expect(packagingStep.rawResources.map(({ item }) => item.name)).toContain(
				GameItemsEnum.Empty_Canister,
			);
		});

		it("SHOULD give every step a distinct id", () => {
			const ids: string[] = [];
			function collectIds(step: typeof ironPlateLine) {
				ids.push(step.id);
				step.parents.forEach(collectIds);
			}
			collectIds(
				buildFactoryLine({
					item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
					recipe: RECIPES[RecipesEnum.Reinforced_Iron_Plate],
					itemsPerMinute: 5,
				}),
			);

			expect(new Set(ids).size).toBe(ids.length);
		});
	});
});
