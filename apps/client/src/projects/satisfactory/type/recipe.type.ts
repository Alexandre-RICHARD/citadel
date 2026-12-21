import type { RecipesEnum } from "../enums/recipes.enum";
import type { GameItemGeneratorBuilding } from "./gameItems/gameItemGeneratorBuilding.type";
import type { GameItemManufacturerBuilding } from "./gameItems/gameItemManufacturerBuilding.type";
import type { ItemsInOut } from "./itemsInOut.type";

export type Recipe = {
	recipeName: RecipesEnum;
	craftBuildings: GameItemGeneratorBuilding | GameItemManufacturerBuilding;
	itemsIn: ItemsInOut[];
	itemsOut: ItemsInOut[];
	initCycleDuration: number;
};
