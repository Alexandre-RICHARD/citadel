import { GAME_ITEMS } from "../../dictionaries/gameItems";
import { RECIPES } from "../../dictionaries/recipes";
import { buildFactoryLine } from "../../helper/calculator/buildFactoryLine";
import type { FactoryLine } from "../../type/factoryLine.type";
import type { GameItemResource } from "../../type/gameItems/gameItemResource.type";
import type { SelectedFactoryLineData } from "../../type/selectedFactoryLineData.type";

// La chaîne à dessiner, une fois l'objet, la recette et un débit positif choisis
export function getFactoryLine({
	selectedItem,
	selectedRecipeName,
	itemPerMinute,
}: SelectedFactoryLineData): FactoryLine | null {
	if (!selectedItem || !selectedRecipeName || !itemPerMinute) return null;
	if (itemPerMinute <= 0) return null;

	return buildFactoryLine({
		item: GAME_ITEMS[selectedItem] as GameItemResource,
		recipe: RECIPES[selectedRecipeName],
		itemsPerMinute: itemPerMinute,
	});
}
