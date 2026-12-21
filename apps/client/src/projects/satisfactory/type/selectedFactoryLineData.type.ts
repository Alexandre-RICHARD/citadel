import type { GameItemsEnum } from "../enums/gameItems.enum";
import type { RecipesEnum } from "../enums/recipes.enum";

export type SelectedFactoryLineData = {
	selectedItem?: GameItemsEnum;
	selectedRecipeName?: RecipesEnum;
	itemPerMinute?: number;
};
