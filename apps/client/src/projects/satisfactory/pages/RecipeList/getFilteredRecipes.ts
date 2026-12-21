import { stringSearcher } from "@citadel/common/src/universal/string/stringSearcher";

import { RECIPE_NAMES } from "../../dictionaries/recipeNames";
import { RECIPES } from "../../dictionaries/recipes";
import type { Recipe } from "../../type/recipe.type";

// Le filtre cherche dans le nom français comme dans le nom anglais de la recette
export function getFilteredRecipes(searchString: string): Recipe[] {
	return Object.values(RECIPES).filter((recipe) =>
		stringSearcher({
			searchString,
			value: `${recipe.recipeName} ${RECIPE_NAMES[recipe.recipeName]}`,
		}),
	);
}
