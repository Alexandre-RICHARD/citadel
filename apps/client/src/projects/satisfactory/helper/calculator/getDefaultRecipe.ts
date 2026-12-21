import { RECIPES } from "../../dictionaries/recipes";
import type { GameItemsEnum } from "../../enums/gameItems.enum";
import type { Recipe } from "../../type/recipe.type";

function isAlternate(recipe: Recipe) {
	return recipe.recipeName.startsWith("Alternate_");
}

// Déconditionner suppose d'avoir conditionné l'objet avant : la chaîne tournerait en rond
function isUnpackaging(recipe: Recipe) {
	return recipe.recipeName.startsWith("Unpackage_");
}

function isMainOutput(recipe: Recipe, item: GameItemsEnum) {
	return recipe.itemsOut[0]?.item.name === item;
}

// La recette de base d'un objet : celle qui porte son nom, sinon une recette dont il est le produit principal, en
// préférant les recettes standards aux alternatives, et tout au déconditionnement. Un objet qui n'est qu'un
// sous-produit n'en a pas : la chaîne le prend comme une ressource à lui fournir.
export function getDefaultRecipe(item: GameItemsEnum): Recipe | undefined {
	const recipes = Object.values(RECIPES).filter((recipe) =>
		isMainOutput(recipe, item),
	);

	return (
		recipes.find((recipe) => String(recipe.recipeName) === String(item)) ??
		recipes.find((recipe) => !isAlternate(recipe) && !isUnpackaging(recipe)) ??
		recipes.find((recipe) => !isUnpackaging(recipe)) ??
		recipes[0]
	);
}
