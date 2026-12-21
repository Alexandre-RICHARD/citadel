import { describe, expect, it } from "vitest";

import { GameItemsEnum } from "../../enums/gameItems.enum";
import { RecipesEnum } from "../../enums/recipes.enum";
import { getDefaultRecipe } from "./getDefaultRecipe";

describe("getDefaultRecipe.ts", () => {
	describe("choice", () => {
		it("SHOULD pick the recipe named after the item WHEN another one comes first", () => {
			expect(getDefaultRecipe(GameItemsEnum.Plastic)?.recipeName).toBe(
				RecipesEnum.Plastic,
			);
		});

		it("SHOULD ignore the recipes that only give the item as a by-product", () => {
			expect(getDefaultRecipe(GameItemsEnum.Compacted_Coal)?.recipeName).toBe(
				RecipesEnum.Alternate_Compacted_Coal,
			);
		});

		it("SHOULD prefer an alternate recipe to unpackaging", () => {
			expect(
				getDefaultRecipe(GameItemsEnum.Heavy_Oil_Residue)?.recipeName,
			).toBe(RecipesEnum.Alternate_Heavy_Oil_Residue);
		});

		it("SHOULD find nothing WHEN the item is only a by-product", () => {
			expect(getDefaultRecipe(GameItemsEnum.Uranium_Waste)).toBeUndefined();
		});
	});
});
