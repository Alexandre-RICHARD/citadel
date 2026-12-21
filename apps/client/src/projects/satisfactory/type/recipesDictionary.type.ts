import type { RecipesEnum } from "../enums/recipes.enum";
import type { Recipe } from "./recipe.type";

export type RecipesDictionary = Record<RecipesEnum, Recipe>;
