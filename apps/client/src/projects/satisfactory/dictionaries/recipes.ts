import { GameItemsEnum } from "../enums/gameItems.enum";
import { RecipesEnum } from "../enums/recipes.enum";
import type { RecipesDictionary } from "../type/recipesDictionary.type";
import { GAME_ITEMS } from "./gameItems";

export const RECIPES: RecipesDictionary = {
	// ====== Raw resources items =======
	// Iron_Ore
	[RecipesEnum.Iron_Ore_Limestone]: {
		recipeName: RecipesEnum.Iron_Ore_Limestone,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 24,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Copper_Ore
	[RecipesEnum.Copper_Ore_Quartz]: {
		recipeName: RecipesEnum.Copper_Ore_Quartz,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Raw_Quartz],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ore],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Copper_Ore_Sulfur]: {
		recipeName: RecipesEnum.Copper_Ore_Sulfur,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ore],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Limestone
	[RecipesEnum.Limestone_Sulfur]: {
		recipeName: RecipesEnum.Limestone_Sulfur,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Coal
	[RecipesEnum.Alternate_Charcoal]: {
		recipeName: RecipesEnum.Alternate_Charcoal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Wood],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Biocoal]: {
		recipeName: RecipesEnum.Alternate_Biocoal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Biomass],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 6,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Coal_Iron]: {
		recipeName: RecipesEnum.Coal_Iron,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 18,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Coal_Limestone]: {
		recipeName: RecipesEnum.Coal_Limestone,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 36,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Water
	[RecipesEnum.Unpackage_Water]: {
		recipeName: RecipesEnum.Unpackage_Water,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Water],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 1,
	},
	// Packaged_Water
	[RecipesEnum.Packaged_Water]: {
		recipeName: RecipesEnum.Packaged_Water,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Water],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 2,
	},
	// Crude_Oil
	[RecipesEnum.Unpackage_Oil]: {
		recipeName: RecipesEnum.Unpackage_Oil,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Oil],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crude_Oil],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 2,
	},
	// Packaged_Oil
	[RecipesEnum.Packaged_Oil]: {
		recipeName: RecipesEnum.Packaged_Oil,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crude_Oil],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Oil],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 4,
	},
	// Caterium_Ore
	[RecipesEnum.Caterium_Ore_Copper]: {
		recipeName: RecipesEnum.Caterium_Ore_Copper,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ore],
				quantityPerCycle: 15,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ore],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Caterium_Ore_Quartz]: {
		recipeName: RecipesEnum.Caterium_Ore_Quartz,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Raw_Quartz],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ore],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Bauxite
	[RecipesEnum.Bauxite_Caterium]: {
		recipeName: RecipesEnum.Bauxite_Caterium,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ore],
				quantityPerCycle: 15,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Bauxite],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Bauxite_Copper]: {
		recipeName: RecipesEnum.Bauxite_Copper,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ore],
				quantityPerCycle: 18,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Bauxite],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Raw_Quartz
	[RecipesEnum.Raw_Quartz_Bauxite]: {
		recipeName: RecipesEnum.Raw_Quartz_Bauxite,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Bauxite],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Raw_Quartz],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Raw_Quartz_Coal]: {
		recipeName: RecipesEnum.Raw_Quartz_Coal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 24,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Raw_Quartz],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Sulfur
	[RecipesEnum.Sulfur_Coal]: {
		recipeName: RecipesEnum.Sulfur_Coal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Sulfur_Iron]: {
		recipeName: RecipesEnum.Sulfur_Iron,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 30,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Uranium
	[RecipesEnum.Uranium_Ore_Bauxite]: {
		recipeName: RecipesEnum.Uranium_Ore_Bauxite,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Bauxite],
				quantityPerCycle: 48,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Nitrogen_Gas
	[RecipesEnum.Unpackage_Nitrogen_Gas]: {
		recipeName: RecipesEnum.Unpackage_Nitrogen_Gas,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Nitrogen_Gas],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nitrogen_Gas],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Fluid_Tank],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 1,
	},
	[RecipesEnum.Nitrogen_Gas_Bauxite]: {
		recipeName: RecipesEnum.Nitrogen_Gas_Bauxite,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Bauxite],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nitrogen_Gas],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Nitrogen_Gas_Caterium]: {
		recipeName: RecipesEnum.Nitrogen_Gas_Caterium,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ore],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nitrogen_Gas],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Packaged_Nitrogen_Gas
	[RecipesEnum.Packaged_Nitrogen_Gas]: {
		recipeName: RecipesEnum.Packaged_Nitrogen_Gas,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nitrogen_Gas],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Fluid_Tank],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Nitrogen_Gas],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 1,
	},

	// ========== Tier 1 items ==========
	// Iron_Ingot
	[RecipesEnum.Iron_Ingot]: {
		recipeName: RecipesEnum.Iron_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Smelter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	[RecipesEnum.Alternate_Basic_Iron_Ingot]: {
		recipeName: RecipesEnum.Alternate_Basic_Iron_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 8,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Pure_Iron_Ingot]: {
		recipeName: RecipesEnum.Alternate_Pure_Iron_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 7,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 13,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Iron_Alloy_Ingot]: {
		recipeName: RecipesEnum.Alternate_Iron_Alloy_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 8,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ore],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 15,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Leached_Iron_Ingot]: {
		recipeName: RecipesEnum.Alternate_Leached_Iron_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 6,
	},
	// Iron_Plate
	[RecipesEnum.Iron_Plate]: {
		recipeName: RecipesEnum.Iron_Plate,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Coated_Iron_Plate]: {
		recipeName: RecipesEnum.Alternate_Coated_Iron_Plate,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Alternate_Steel_Cast_Plate]: {
		recipeName: RecipesEnum.Alternate_Steel_Cast_Plate,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 4,
	},
	// Iron_Rod
	[RecipesEnum.Iron_Rod]: {
		recipeName: RecipesEnum.Iron_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rod],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Steel_Rod]: {
		recipeName: RecipesEnum.Alternate_Steel_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rod],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 5,
	},
	[RecipesEnum.Alternate_Aluminum_Rod]: {
		recipeName: RecipesEnum.Alternate_Aluminum_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Ingot],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rod],
				quantityPerCycle: 7,
			},
		],
		initCycleDuration: 8,
	},
	// Copper_Ingot
	[RecipesEnum.Copper_Ingot]: {
		recipeName: RecipesEnum.Copper_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Smelter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ore],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	[RecipesEnum.Alternate_Tempered_Copper_Ingot]: {
		recipeName: RecipesEnum.Alternate_Tempered_Copper_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ore],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Petroleum_Coke],
				quantityPerCycle: 8,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Pure_Copper_Ingot]: {
		recipeName: RecipesEnum.Alternate_Pure_Copper_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ore],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 15,
			},
		],
		initCycleDuration: 24,
	},
	[RecipesEnum.Alternate_Copper_Alloy_Ingot]: {
		recipeName: RecipesEnum.Alternate_Copper_Alloy_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ore],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Leached_Copper_Ingot]: {
		recipeName: RecipesEnum.Alternate_Leached_Copper_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ore],
				quantityPerCycle: 9,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 22,
			},
		],
		initCycleDuration: 12,
	},
	// Wire
	[RecipesEnum.Wire]: {
		recipeName: RecipesEnum.Wire,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Iron_Wire]: {
		recipeName: RecipesEnum.Alternate_Iron_Wire,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 9,
			},
		],
		initCycleDuration: 24,
	},
	[RecipesEnum.Alternate_Caterium_Wire]: {
		recipeName: RecipesEnum.Alternate_Caterium_Wire,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ingot],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 8,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Fused_Wire]: {
		recipeName: RecipesEnum.Alternate_Fused_Wire,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ingot],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 30,
			},
		],
		initCycleDuration: 20,
	},
	// Cable
	[RecipesEnum.Cable]: {
		recipeName: RecipesEnum.Cable,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Cable],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	[RecipesEnum.Alternate_Coated_Cable]: {
		recipeName: RecipesEnum.Alternate_Coated_Cable,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Cable],
				quantityPerCycle: 9,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Alternate_Insulated_Cable]: {
		recipeName: RecipesEnum.Alternate_Insulated_Cable,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 9,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Cable],
				quantityPerCycle: 20,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Quickwire_Cable]: {
		recipeName: RecipesEnum.Alternate_Quickwire_Cable,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Cable],
				quantityPerCycle: 11,
			},
		],
		initCycleDuration: 24,
	},
	// Concrete
	[RecipesEnum.Concrete]: {
		recipeName: RecipesEnum.Concrete,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Wet_Concrete]: {
		recipeName: RecipesEnum.Alternate_Wet_Concrete,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alternate_Rubber_Concrete]: {
		recipeName: RecipesEnum.Alternate_Rubber_Concrete,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 9,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Fine_Concrete]: {
		recipeName: RecipesEnum.Alternate_Fine_Concrete,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Silica],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 12,
	},
	// Screw
	[RecipesEnum.Screw]: {
		recipeName: RecipesEnum.Screw,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rod],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Screw],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Cast_Screw]: {
		recipeName: RecipesEnum.Alternate_Cast_Screw,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Screw],
				quantityPerCycle: 20,
			},
		],
		initCycleDuration: 24,
	},
	[RecipesEnum.Alternate_Steel_Screw]: {
		recipeName: RecipesEnum.Alternate_Steel_Screw,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Beam],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Screw],
				quantityPerCycle: 52,
			},
		],
		initCycleDuration: 12,
	},
	// Reinforced_Iron_Plate
	[RecipesEnum.Reinforced_Iron_Plate]: {
		recipeName: RecipesEnum.Reinforced_Iron_Plate,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Screw],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Stitched_Iron_Plate]: {
		recipeName: RecipesEnum.Alternate_Stitched_Iron_Plate,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 32,
	},
	[RecipesEnum.Alternate_Bolted_Iron_Plate]: {
		recipeName: RecipesEnum.Alternate_Bolted_Iron_Plate,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 18,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Screw],
				quantityPerCycle: 50,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Adhered_Iron_Plate]: {
		recipeName: RecipesEnum.Alternate_Adhered_Iron_Plate,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 16,
	},
	// Biomass
	[RecipesEnum.Biomass_Wood]: {
		recipeName: RecipesEnum.Biomass_Wood,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Wood],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Biomass],
				quantityPerCycle: 20,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Biomass_Leaves]: {
		recipeName: RecipesEnum.Biomass_Leaves,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Leaves],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Biomass],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 5,
	},
	[RecipesEnum.Biomass_Alien_Protein]: {
		recipeName: RecipesEnum.Biomass_Alien_Protein,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alien_Protein],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Biomass],
				quantityPerCycle: 100,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Biomass_Mycelia]: {
		recipeName: RecipesEnum.Biomass_Mycelia,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Mycelia],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Biomass],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 4,
	},

	// ========== Tier 2 items ==========
	// Copper_Sheet
	[RecipesEnum.Copper_Sheet]: {
		recipeName: RecipesEnum.Copper_Sheet,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Sheet],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Steamed_Copper_Sheet]: {
		recipeName: RecipesEnum.Alternate_Steamed_Copper_Sheet,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Sheet],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 8,
	},
	// Rotor
	[RecipesEnum.Rotor]: {
		recipeName: RecipesEnum.Rotor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rod],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Screw],
				quantityPerCycle: 25,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rotor],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 15,
	},
	[RecipesEnum.Alternate_Copper_Rotor]: {
		recipeName: RecipesEnum.Alternate_Copper_Rotor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Sheet],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Screw],
				quantityPerCycle: 52,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rotor],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 16,
	},
	[RecipesEnum.Alternate_Steel_Rotor]: {
		recipeName: RecipesEnum.Alternate_Steel_Rotor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rotor],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	// Modular_Frame
	[RecipesEnum.Modular_Frame]: {
		recipeName: RecipesEnum.Modular_Frame,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rod],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Modular_Frame],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 60,
	},
	[RecipesEnum.Alternate_Steeled_Frame]: {
		recipeName: RecipesEnum.Alternate_Steeled_Frame,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Modular_Frame],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 60,
	},
	[RecipesEnum.Alternate_Bolted_Frame]: {
		recipeName: RecipesEnum.Alternate_Bolted_Frame,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Screw],
				quantityPerCycle: 56,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Modular_Frame],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 24,
	},
	// Smart_Plating
	[RecipesEnum.Smart_Plating]: {
		recipeName: RecipesEnum.Smart_Plating,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rotor],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Smart_Plating],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 30,
	},
	[RecipesEnum.Alternate_Plastic_Smart_Plating]: {
		recipeName: RecipesEnum.Alternate_Plastic_Smart_Plating,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rotor],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Smart_Plating],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 24,
	},
	// Solid_Biofuel
	[RecipesEnum.Solid_Biofuel]: {
		recipeName: RecipesEnum.Solid_Biofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Biomass],
				quantityPerCycle: 8,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Solid_Biofuel],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 4,
	},

	// ========== Tier 3 items ==========
	// Steel_Ingot
	[RecipesEnum.Steel_Ingot]: {
		recipeName: RecipesEnum.Steel_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Solid_Steel_Ingot]: {
		recipeName: RecipesEnum.Alternate_Solid_Steel_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alternate_Coke_Steel_Ingot]: {
		recipeName: RecipesEnum.Alternate_Coke_Steel_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 15,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Petroleum_Coke],
				quantityPerCycle: 15,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 20,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Compacted_Steel_Ingot]: {
		recipeName: RecipesEnum.Alternate_Compacted_Steel_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ore],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Compacted_Coal],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 24,
	},
	// Steel_Beam
	[RecipesEnum.Steel_Beam]: {
		recipeName: RecipesEnum.Steel_Beam,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Beam],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Molded_Beam]: {
		recipeName: RecipesEnum.Alternate_Molded_Beam,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 24,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 16,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Beam],
				quantityPerCycle: 9,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Aluminum_Beam]: {
		recipeName: RecipesEnum.Alternate_Aluminum_Beam,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Ingot],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Beam],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 8,
	},
	// Steel_Pipe
	[RecipesEnum.Steel_Pipe]: {
		recipeName: RecipesEnum.Steel_Pipe,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Iron_Pipe]: {
		recipeName: RecipesEnum.Alternate_Iron_Pipe,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Molded_Steel_Pipe]: {
		recipeName: RecipesEnum.Alternate_Molded_Steel_Pipe,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 6,
	},
	// Versatile_Framework
	[RecipesEnum.Versatile_Framework]: {
		recipeName: RecipesEnum.Versatile_Framework,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Modular_Frame],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Beam],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Versatile_Framework],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 24,
	},
	[RecipesEnum.Alternate_Flexible_Framework]: {
		recipeName: RecipesEnum.Alternate_Flexible_Framework,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Modular_Frame],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Beam],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 8,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Versatile_Framework],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 16,
	},

	// ========== Tier 4 items ==========
	// Encased_Industrial_Beam
	[RecipesEnum.Encased_Industrial_Beam]: {
		recipeName: RecipesEnum.Encased_Industrial_Beam,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Beam],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Industrial_Beam],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 10,
	},
	[RecipesEnum.Alternate_Encased_Industrial_Pipe]: {
		recipeName: RecipesEnum.Alternate_Encased_Industrial_Pipe,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Industrial_Beam],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 15,
	},
	// Stator
	[RecipesEnum.Stator]: {
		recipeName: RecipesEnum.Stator,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 8,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Stator],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Quickwire_Stator]: {
		recipeName: RecipesEnum.Alternate_Quickwire_Stator,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 15,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Stator],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 15,
	},
	// Motor
	[RecipesEnum.Motor]: {
		recipeName: RecipesEnum.Motor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rotor],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Stator],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Motor],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Rigor_Motor]: {
		recipeName: RecipesEnum.Alternate_Rigor_Motor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rotor],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Stator],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Crystal_Oscillator],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Motor],
				quantityPerCycle: 6,
			},
		],
		initCycleDuration: 48,
	},
	[RecipesEnum.Alternate_Electric_Motor]: {
		recipeName: RecipesEnum.Alternate_Electric_Motor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Electromagnetic_Control_Rod],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rotor],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Motor],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 16,
	},
	// Automated_Wiring
	[RecipesEnum.Automated_Wiring]: {
		recipeName: RecipesEnum.Automated_Wiring,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Stator],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Cable],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Automated_Wiring],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 24,
	},
	[RecipesEnum.Alternate_Automated_Speed_Wiring]: {
		recipeName: RecipesEnum.Alternate_Automated_Speed_Wiring,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Stator],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 40,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.High_Speed_Connector],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Automated_Wiring],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 32,
	},

	// ========== Tier 5 items ==========
	// Plastic
	[RecipesEnum.Residual_Plastic]: {
		recipeName: RecipesEnum.Residual_Plastic,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Polymer_Resin],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Plastic]: {
		recipeName: RecipesEnum.Plastic,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crude_Oil],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Recycled_Plastic]: {
		recipeName: RecipesEnum.Alternate_Recycled_Plastic,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 12,
	},
	// Rubber
	[RecipesEnum.Residual_Rubber]: {
		recipeName: RecipesEnum.Residual_Rubber,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Polymer_Resin],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Rubber]: {
		recipeName: RecipesEnum.Rubber,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crude_Oil],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Recycled_Rubber]: {
		recipeName: RecipesEnum.Alternate_Recycled_Rubber,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 12,
	},
	// Polymer_Resin
	[RecipesEnum.Alternate_Polymer_Resin]: {
		recipeName: RecipesEnum.Alternate_Polymer_Resin,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crude_Oil],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Polymer_Resin],
				quantityPerCycle: 13,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	// Petroleum_Coke
	[RecipesEnum.Petroleum_Coke]: {
		recipeName: RecipesEnum.Petroleum_Coke,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Petroleum_Coke],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 6,
	},
	// Circuit_Board
	[RecipesEnum.Circuit_Board]: {
		recipeName: RecipesEnum.Circuit_Board,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Sheet],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Alternate_Electrode_Circuit_Board]: {
		recipeName: RecipesEnum.Alternate_Electrode_Circuit_Board,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Petroleum_Coke],
				quantityPerCycle: 8,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Caterium_Circuit_Board]: {
		recipeName: RecipesEnum.Alternate_Caterium_Circuit_Board,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 30,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 7,
			},
		],
		initCycleDuration: 48,
	},
	[RecipesEnum.Alternate_Silicon_Circuit_Board]: {
		recipeName: RecipesEnum.Alternate_Silicon_Circuit_Board,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Sheet],
				quantityPerCycle: 11,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Silica],
				quantityPerCycle: 11,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 24,
	},
	// Fuel
	[RecipesEnum.Residual_Fuel]: {
		recipeName: RecipesEnum.Residual_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Fuel]: {
		recipeName: RecipesEnum.Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crude_Oil],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Polymer_Resin],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Unpackage_Fuel]: {
		recipeName: RecipesEnum.Unpackage_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Fuel],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 2,
	},
	[RecipesEnum.Alternate_Diluted_Fuel]: {
		recipeName: RecipesEnum.Alternate_Diluted_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 6,
	},
	// Packaged_Fuel
	[RecipesEnum.Packaged_Fuel]: {
		recipeName: RecipesEnum.Packaged_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Fuel],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alternate_Diluted_Packaged_Fuel]: {
		recipeName: RecipesEnum.Alternate_Diluted_Packaged_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Water],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Fuel],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 2,
	},
	// Heavy_Oil_Residue
	[RecipesEnum.Alternate_Heavy_Oil_Residue]: {
		recipeName: RecipesEnum.Alternate_Heavy_Oil_Residue,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crude_Oil],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Polymer_Resin],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Unpackage_Heavy_Oil_Residue]: {
		recipeName: RecipesEnum.Unpackage_Heavy_Oil_Residue,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Heavy_Oil_Residue],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	// Packaged_Heavy_Oil_Residue
	[RecipesEnum.Packaged_Heavy_Oil_Residue]: {
		recipeName: RecipesEnum.Packaged_Heavy_Oil_Residue,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Heavy_Oil_Residue],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 4,
	},
	// Liquid_Biofuel
	[RecipesEnum.Liquid_Biofuel]: {
		recipeName: RecipesEnum.Liquid_Biofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Solid_Biofuel],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Liquid_Biofuel],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Unpackage_Liquid_Biofuel]: {
		recipeName: RecipesEnum.Unpackage_Liquid_Biofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Liquid_Biofuel],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Liquid_Biofuel],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 2,
	},
	// Packaged_Liquid_Biofuel
	[RecipesEnum.Packaged_Liquid_Biofuel]: {
		recipeName: RecipesEnum.Packaged_Liquid_Biofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Liquid_Biofuel],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Liquid_Biofuel],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 3,
	},
	// Empty_Canister
	[RecipesEnum.Empty_Canister]: {
		recipeName: RecipesEnum.Empty_Canister,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Steel_Canister]: {
		recipeName: RecipesEnum.Alternate_Steel_Canister,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Ingot],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Coated_Iron_Canister]: {
		recipeName: RecipesEnum.Alternate_Coated_Iron_Canister,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Sheet],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 4,
	},

	// ========== Tier 6 items ==========
	// Computer
	[RecipesEnum.Computer]: {
		recipeName: RecipesEnum.Computer,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Cable],
				quantityPerCycle: 8,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 16,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Computer],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 24,
	},
	[RecipesEnum.Alternate_Crystal_Computer]: {
		recipeName: RecipesEnum.Alternate_Crystal_Computer,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Crystal_Oscillator],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Computer],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 36,
	},
	[RecipesEnum.Alternate_Caterium_Computer]: {
		recipeName: RecipesEnum.Alternate_Caterium_Computer,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 14,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Computer],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 16,
	},
	// Heavy_Modular_Frame
	[RecipesEnum.Heavy_Modular_Frame]: {
		recipeName: RecipesEnum.Heavy_Modular_Frame,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Modular_Frame],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 20,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Industrial_Beam],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Screw],
				quantityPerCycle: 120,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Modular_Frame],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 30,
	},
	[RecipesEnum.Alternate_Heavy_Encased_Frame]: {
		recipeName: RecipesEnum.Alternate_Heavy_Encased_Frame,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Modular_Frame],
				quantityPerCycle: 8,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Industrial_Beam],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 36,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 22,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Modular_Frame],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 64,
	},
	[RecipesEnum.Alternate_Heavy_Flexible_Frame]: {
		recipeName: RecipesEnum.Alternate_Heavy_Flexible_Frame,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Modular_Frame],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Industrial_Beam],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 20,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Screw],
				quantityPerCycle: 104,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Modular_Frame],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 16,
	},
	// Modular_Engine
	[RecipesEnum.Modular_Engine]: {
		recipeName: RecipesEnum.Modular_Engine,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Motor],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 15,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Smart_Plating],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Modular_Engine],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 60,
	},
	// Adaptive_Control_Unit
	[RecipesEnum.Adaptive_Control_Unit]: {
		recipeName: RecipesEnum.Adaptive_Control_Unit,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Automated_Wiring],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Modular_Frame],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Computer],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Adaptive_Control_Unit],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 60,
	},

	// ========== Tier 7 items ==========
	// Alumina_Solution
	[RecipesEnum.Alumina_Solution]: {
		recipeName: RecipesEnum.Alumina_Solution,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Bauxite],
				quantityPerCycle: 12,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 18,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alumina_Solution],
				quantityPerCycle: 12,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Silica],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Unpackage_Alumina_Solution]: {
		recipeName: RecipesEnum.Unpackage_Alumina_Solution,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Alumina_Solution],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alumina_Solution],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 1,
	},
	[RecipesEnum.Alternate_Sloppy_Alumina]: {
		recipeName: RecipesEnum.Alternate_Sloppy_Alumina,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Bauxite],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alumina_Solution],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 3,
	},
	// Packaged_Alumina_Solution
	[RecipesEnum.Packaged_Alumina_Solution]: {
		recipeName: RecipesEnum.Packaged_Alumina_Solution,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alumina_Solution],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Alumina_Solution],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 1,
	},
	// Aluminum_Scrap
	[RecipesEnum.Aluminum_Scrap]: {
		recipeName: RecipesEnum.Aluminum_Scrap,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alumina_Solution],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Scrap],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 1,
	},
	[RecipesEnum.Alternate_Instant_Scrap]: {
		recipeName: RecipesEnum.Alternate_Instant_Scrap,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Bauxite],
				quantityPerCycle: 15,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Scrap],
				quantityPerCycle: 30,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Electrode_Aluminum_Scrap]: {
		recipeName: RecipesEnum.Alternate_Electrode_Aluminum_Scrap,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alumina_Solution],
				quantityPerCycle: 12,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Petroleum_Coke],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Scrap],
				quantityPerCycle: 20,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 7,
			},
		],
		initCycleDuration: 4,
	},
	// Aluminum_Ingot
	[RecipesEnum.Aluminum_Ingot]: {
		recipeName: RecipesEnum.Aluminum_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Scrap],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Silica],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Ingot],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Pure_Aluminum_Ingot]: {
		recipeName: RecipesEnum.Alternate_Pure_Aluminum_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Smelter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Scrap],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Ingot],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	// Alclad_Aluminum_Sheet
	[RecipesEnum.Alclad_Aluminum_Sheet]: {
		recipeName: RecipesEnum.Alclad_Aluminum_Sheet,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Ingot],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alclad_Aluminum_Sheet],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 6,
	},
	// Aluminum_Casing
	[RecipesEnum.Aluminum_Casing]: {
		recipeName: RecipesEnum.Aluminum_Casing,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Ingot],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 2,
	},
	[RecipesEnum.Alternate_Alclad_Casing]: {
		recipeName: RecipesEnum.Alternate_Alclad_Casing,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Ingot],
				quantityPerCycle: 20,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 15,
			},
		],
		initCycleDuration: 8,
	},
	// Radio_Control_Unit
	[RecipesEnum.Radio_Control_Unit]: {
		recipeName: RecipesEnum.Radio_Control_Unit,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 32,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Crystal_Oscillator],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Computer],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Radio_Control_Unit],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 48,
	},
	[RecipesEnum.Alternate_Radio_Connection_Unit]: {
		recipeName: RecipesEnum.Alternate_Radio_Connection_Unit,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heat_Sink],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.High_Speed_Connector],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quartz_Crystal],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Radio_Control_Unit],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 16,
	},
	[RecipesEnum.Alternate_Radio_Control_System]: {
		recipeName: RecipesEnum.Alternate_Radio_Control_System,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crystal_Oscillator],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 60,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 30,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Radio_Control_Unit],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 40,
	},
	// Sulfuric_Acid
	[RecipesEnum.Sulfuric_Acid]: {
		recipeName: RecipesEnum.Sulfuric_Acid,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Unpackage_Sulfuric_Acid]: {
		recipeName: RecipesEnum.Unpackage_Sulfuric_Acid,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Sulfuric_Acid],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 1,
	},
	// Packaged_Sulfuric_Acid
	[RecipesEnum.Packaged_Sulfuric_Acid]: {
		recipeName: RecipesEnum.Packaged_Sulfuric_Acid,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Sulfuric_Acid],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 3,
	},
	// Battery
	[RecipesEnum.Battery]: {
		recipeName: RecipesEnum.Battery,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 2.5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Alumina_Solution],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Battery],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 1.5,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alternate_Classic_Battery]: {
		recipeName: RecipesEnum.Alternate_Classic_Battery,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Alclad_Aluminum_Sheet],
				quantityPerCycle: 7,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 8,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Battery],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 8,
	},
	// Supercomputer
	[RecipesEnum.Supercomputer]: {
		recipeName: RecipesEnum.Supercomputer,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Computer],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.AI_Limiter],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.High_Speed_Connector],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 28,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Supercomputer],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 32,
	},
	[RecipesEnum.Alternate_OC_Supercomputer]: {
		recipeName: RecipesEnum.Alternate_OC_Supercomputer,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Radio_Control_Unit],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Cooling_System],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Supercomputer],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 20,
	},
	[RecipesEnum.Alternate_Super_State_Computer]: {
		recipeName: RecipesEnum.Alternate_Super_State_Computer,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Computer],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Electromagnetic_Control_Rod],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Battery],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 25,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Supercomputer],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 25,
	},
	// Assembly_Director_System
	[RecipesEnum.Assembly_Director_System]: {
		recipeName: RecipesEnum.Assembly_Director_System,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Adaptive_Control_Unit],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Supercomputer],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Assembly_Director_System],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 80,
	},

	// ========== Tier 8 items ==========
	// Encased_Uranium_Cell
	[RecipesEnum.Encased_Uranium_Cell]: {
		recipeName: RecipesEnum.Encased_Uranium_Cell,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 8,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Uranium_Cell],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Infused_Uranium_Cell]: {
		recipeName: RecipesEnum.Alternate_Infused_Uranium_Cell,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Silica],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 15,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Uranium_Cell],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 12,
	},
	// Electromagnetic_Control_Rod
	[RecipesEnum.Electromagnetic_Control_Rod]: {
		recipeName: RecipesEnum.Electromagnetic_Control_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Stator],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.AI_Limiter],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Electromagnetic_Control_Rod],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 30,
	},
	[RecipesEnum.Alternate_Electromagnetic_Connection_Rod]: {
		recipeName: RecipesEnum.Alternate_Electromagnetic_Connection_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Stator],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.High_Speed_Connector],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Electromagnetic_Control_Rod],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 15,
	},
	// Uranium_Fuel_Rod
	[RecipesEnum.Uranium_Fuel_Rod]: {
		recipeName: RecipesEnum.Uranium_Fuel_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Uranium_Cell],
				quantityPerCycle: 50,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Industrial_Beam],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Electromagnetic_Control_Rod],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium_Fuel_Rod],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 150,
	},
	[RecipesEnum.Alternate_Uranium_Fuel_Unit]: {
		recipeName: RecipesEnum.Alternate_Uranium_Fuel_Unit,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Uranium_Cell],
				quantityPerCycle: 100,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Electromagnetic_Control_Rod],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Crystal_Oscillator],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rotor],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium_Fuel_Rod],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 300,
	},
	// Magnetic_Field_Generator
	[RecipesEnum.Magnetic_Field_Generator]: {
		recipeName: RecipesEnum.Magnetic_Field_Generator,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Versatile_Framework],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Electromagnetic_Control_Rod],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Magnetic_Field_Generator],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 120,
	},
	// Empty_Fluid_Tank
	[RecipesEnum.Empty_Fluid_Tank]: {
		recipeName: RecipesEnum.Empty_Fluid_Tank,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Ingot],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Fluid_Tank],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 1,
	},
	// Heat_Sink
	[RecipesEnum.Alternate_Heat_Exchanger]: {
		recipeName: RecipesEnum.Alternate_Heat_Exchanger,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heat_Sink],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Heat_Sink]: {
		recipeName: RecipesEnum.Heat_Sink,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alclad_Aluminum_Sheet],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Sheet],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heat_Sink],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 8,
	},
	// Cooling_System
	[RecipesEnum.Cooling_System]: {
		recipeName: RecipesEnum.Cooling_System,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heat_Sink],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Nitrogen_Gas],
				quantityPerCycle: 25,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Cooling_System],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 10,
	},
	[RecipesEnum.Alternate_Cooling_Device]: {
		recipeName: RecipesEnum.Alternate_Cooling_Device,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heat_Sink],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Motor],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Nitrogen_Gas],
				quantityPerCycle: 24,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Cooling_System],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 24,
	},
	// Fused_Modular_Frame
	[RecipesEnum.Fused_Modular_Frame]: {
		recipeName: RecipesEnum.Fused_Modular_Frame,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Modular_Frame],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 50,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Nitrogen_Gas],
				quantityPerCycle: 25,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fused_Modular_Frame],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 40,
	},
	[RecipesEnum.Alternate_Heat_Fused_Frame]: {
		recipeName: RecipesEnum.Alternate_Heat_Fused_Frame,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Modular_Frame],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Ingot],
				quantityPerCycle: 50,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Nitric_Acid],
				quantityPerCycle: 8,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fused_Modular_Frame],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 20,
	},
	// Turbo_Motor
	[RecipesEnum.Turbo_Motor]: {
		recipeName: RecipesEnum.Turbo_Motor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Cooling_System],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Radio_Control_Unit],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Motor],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 24,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbo_Motor],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 32,
	},
	[RecipesEnum.Alternate_Turbo_Pressure_Motor]: {
		recipeName: RecipesEnum.Alternate_Turbo_Pressure_Motor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Motor],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Pressure_Conversion_Cube],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Nitrogen_Gas],
				quantityPerCycle: 24,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Stator],
				quantityPerCycle: 8,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbo_Motor],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 32,
	},
	[RecipesEnum.Alternate_Turbo_Electric_Motor]: {
		recipeName: RecipesEnum.Alternate_Turbo_Electric_Motor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Motor],
				quantityPerCycle: 7,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Radio_Control_Unit],
				quantityPerCycle: 9,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Electromagnetic_Control_Rod],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rotor],
				quantityPerCycle: 7,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbo_Motor],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 64,
	},
	// Thermal_Propulsion_Rocket
	[RecipesEnum.Thermal_Propulsion_Rocket]: {
		recipeName: RecipesEnum.Thermal_Propulsion_Rocket,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Modular_Engine],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Turbo_Motor],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Cooling_System],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Fused_Modular_Frame],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Thermal_Propulsion_Rocket],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 120,
	},
	// Nitric_Acid
	[RecipesEnum.Nitric_Acid]: {
		recipeName: RecipesEnum.Nitric_Acid,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nitrogen_Gas],
				quantityPerCycle: 12,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nitric_Acid],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Unpackage_Nitric_Acid]: {
		recipeName: RecipesEnum.Unpackage_Nitric_Acid,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nitric_Acid],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nitric_Acid],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Fluid_Tank],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 3,
	},
	// Packaged_Nitric_Acid
	[RecipesEnum.Packaged_Nitric_Acid]: {
		recipeName: RecipesEnum.Packaged_Nitric_Acid,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nitric_Acid],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Fluid_Tank],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Nitric_Acid],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	// Non_Fissile_Uranium
	[RecipesEnum.Non_Fissile_Uranium]: {
		recipeName: RecipesEnum.Non_Fissile_Uranium,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium_Waste],
				quantityPerCycle: 15,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Silica],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Nitric_Acid],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Non_Fissile_Uranium],
				quantityPerCycle: 20,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 6,
			},
		],
		initCycleDuration: 24,
	},
	[RecipesEnum.Alternate_Fertile_Uranium]: {
		recipeName: RecipesEnum.Alternate_Fertile_Uranium,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium_Waste],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Nitric_Acid],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Non_Fissile_Uranium],
				quantityPerCycle: 20,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 8,
			},
		],
		initCycleDuration: 12,
	},
	// Plutonium_Pellet
	[RecipesEnum.Plutonium_Pellet]: {
		recipeName: RecipesEnum.Plutonium_Pellet,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Non_Fissile_Uranium],
				quantityPerCycle: 100,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium_Waste],
				quantityPerCycle: 25,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plutonium_Pellet],
				quantityPerCycle: 30,
			},
		],
		initCycleDuration: 60,
	},
	// Encased_Plutonium_Cell
	[RecipesEnum.Encased_Plutonium_Cell]: {
		recipeName: RecipesEnum.Encased_Plutonium_Cell,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plutonium_Pellet],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Plutonium_Cell],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Instant_Plutonium_Cell]: {
		recipeName: RecipesEnum.Alternate_Instant_Plutonium_Cell,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Non_Fissile_Uranium],
				quantityPerCycle: 150,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Plutonium_Cell],
				quantityPerCycle: 20,
			},
		],
		initCycleDuration: 120,
	},
	// Plutonium_Fuel_Rod
	[RecipesEnum.Plutonium_Fuel_Rod]: {
		recipeName: RecipesEnum.Plutonium_Fuel_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Plutonium_Cell],
				quantityPerCycle: 30,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Beam],
				quantityPerCycle: 18,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Electromagnetic_Control_Rod],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Heat_Sink],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plutonium_Fuel_Rod],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 240,
	},
	[RecipesEnum.Alternate_Plutonium_Fuel_Unit]: {
		recipeName: RecipesEnum.Alternate_Plutonium_Fuel_Unit,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Plutonium_Cell],
				quantityPerCycle: 20,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Pressure_Conversion_Cube],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plutonium_Fuel_Rod],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 120,
	},
	// Copper_Powder
	[RecipesEnum.Copper_Powder]: {
		recipeName: RecipesEnum.Copper_Powder,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 30,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Powder],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 6,
	},
	// Pressure_Conversion_Cube
	[RecipesEnum.Pressure_Conversion_Cube]: {
		recipeName: RecipesEnum.Pressure_Conversion_Cube,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fused_Modular_Frame],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Radio_Control_Unit],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Pressure_Conversion_Cube],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 60,
	},
	// Nuclear_Pasta
	[RecipesEnum.Nuclear_Pasta]: {
		recipeName: RecipesEnum.Nuclear_Pasta,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Powder],
				quantityPerCycle: 200,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Pressure_Conversion_Cube],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nuclear_Pasta],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 120,
	},

	// ========== Tier 9 items ==========
	// Diamonds
	[RecipesEnum.Diamonds]: {
		recipeName: RecipesEnum.Diamonds,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Diamonds],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	[RecipesEnum.Alternate_Petroleum_Diamonds]: {
		recipeName: RecipesEnum.Alternate_Petroleum_Diamonds,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Petroleum_Coke],
				quantityPerCycle: 24,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Diamonds],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	[RecipesEnum.Alternate_Oil_Based_Diamonds]: {
		recipeName: RecipesEnum.Alternate_Oil_Based_Diamonds,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crude_Oil],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Diamonds],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alternate_Pink_Diamonds]: {
		recipeName: RecipesEnum.Alternate_Pink_Diamonds,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 8,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quartz_Crystal],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Diamonds],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Cloudy_Diamonds]: {
		recipeName: RecipesEnum.Alternate_Cloudy_Diamonds,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 12,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 24,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Diamonds],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alternate_Turbo_Diamonds]: {
		recipeName: RecipesEnum.Alternate_Turbo_Diamonds,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 30,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Turbofuel],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Diamonds],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 3,
	},
	// Time_Crystal
	[RecipesEnum.Time_Crystal]: {
		recipeName: RecipesEnum.Time_Crystal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Diamonds],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Time_Crystal],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 10,
	},
	// Ficsite_Ingot
	[RecipesEnum.Ficsite_Ingot_Iron]: {
		recipeName: RecipesEnum.Ficsite_Ingot_Iron,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 24,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsite_Ingot],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Ficsite_Ingot_Aluminum]: {
		recipeName: RecipesEnum.Ficsite_Ingot_Aluminum,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Ingot],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsite_Ingot],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	[RecipesEnum.Ficsite_Ingot_Caterium]: {
		recipeName: RecipesEnum.Ficsite_Ingot_Caterium,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ingot],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsite_Ingot],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 4,
	},
	// Ficsite_Trigon
	[RecipesEnum.Ficsite_Trigon]: {
		recipeName: RecipesEnum.Ficsite_Trigon,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsite_Trigon],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 6,
	},
	// Biochemical_Sculptor
	[RecipesEnum.Biochemical_Sculptor]: {
		recipeName: RecipesEnum.Biochemical_Sculptor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Assembly_Director_System],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsite_Trigon],
				quantityPerCycle: 80,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Biochemical_Sculptor],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 120,
	},
	// Excited_Photonic_Matter
	[RecipesEnum.Excited_Photonic_Matter]: {
		recipeName: RecipesEnum.Excited_Photonic_Matter,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Excited_Photonic_Matter],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 3,
	},
	// Dark_Matter_Residue
	[RecipesEnum.Dark_Matter_Residue]: {
		recipeName: RecipesEnum.Dark_Matter_Residue,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 6,
	},
	// Dark_Matter_Crystal
	[RecipesEnum.Dark_Matter_Crystal]: {
		recipeName: RecipesEnum.Dark_Matter_Crystal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Diamonds],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Crystal],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	[RecipesEnum.Alternate_Dark_Matter_Crystallization]: {
		recipeName: RecipesEnum.Alternate_Dark_Matter_Crystallization,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Crystal],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alternate_Dark_Matter_Trap]: {
		recipeName: RecipesEnum.Alternate_Dark_Matter_Trap,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Time_Crystal],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Crystal],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 2,
	},
	// Superposition_Oscillator
	[RecipesEnum.Superposition_Oscillator]: {
		recipeName: RecipesEnum.Superposition_Oscillator,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Quantum_Encoder],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Crystal],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Crystal_Oscillator],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Alclad_Aluminum_Sheet],
				quantityPerCycle: 9,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Excited_Photonic_Matter],
				quantityPerCycle: 25,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Superposition_Oscillator],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 25,
			},
		],
		initCycleDuration: 12,
	},
	// Neural_Quantum_Processor
	[RecipesEnum.Neural_Quantum_Processor]: {
		recipeName: RecipesEnum.Neural_Quantum_Processor,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Quantum_Encoder],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Time_Crystal],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Supercomputer],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsite_Trigon],
				quantityPerCycle: 15,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Excited_Photonic_Matter],
				quantityPerCycle: 25,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Neural_Quantum_Processor],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 25,
			},
		],
		initCycleDuration: 20,
	},
	// AI_Expansion_Server
	[RecipesEnum.AI_Expansion_Server]: {
		recipeName: RecipesEnum.AI_Expansion_Server,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Quantum_Encoder],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Magnetic_Field_Generator],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Neural_Quantum_Processor],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Superposition_Oscillator],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Excited_Photonic_Matter],
				quantityPerCycle: 25,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.AI_Expansion_Server],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 25,
			},
		],
		initCycleDuration: 15,
	},
	// Singularity_Cell
	[RecipesEnum.Singularity_Cell]: {
		recipeName: RecipesEnum.Singularity_Cell,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nuclear_Pasta],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Crystal],
				quantityPerCycle: 20,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 100,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Concrete],
				quantityPerCycle: 200,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Singularity_Cell],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 60,
	},
	// Ballistic_Warp_Drive
	[RecipesEnum.Ballistic_Warp_Drive]: {
		recipeName: RecipesEnum.Ballistic_Warp_Drive,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Thermal_Propulsion_Rocket],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Singularity_Cell],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Superposition_Oscillator],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Crystal],
				quantityPerCycle: 40,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ballistic_Warp_Drive],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 60,
	},
	// Ficsonium
	[RecipesEnum.Ficsonium]: {
		recipeName: RecipesEnum.Ficsonium,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Particle_Accelerator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plutonium_Waste],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Singularity_Cell],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsonium],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	// Ficsonium_Fuel_Rod
	[RecipesEnum.Ficsonium_Fuel_Rod]: {
		recipeName: RecipesEnum.Ficsonium_Fuel_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Quantum_Encoder],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsonium],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Electromagnetic_Control_Rod],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsite_Trigon],
				quantityPerCycle: 40,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Excited_Photonic_Matter],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsonium_Fuel_Rod],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 20,
			},
		],
		initCycleDuration: 24,
	},

	// =========== MAM items ============
	// Power_Shard
	[RecipesEnum.Power_Shard_Blue_Power_Slug]: {
		recipeName: RecipesEnum.Power_Shard_Blue_Power_Slug,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Blue_Power_Slug],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power_Shard],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Power_Shard_Yellow_Power_Slug]: {
		recipeName: RecipesEnum.Power_Shard_Yellow_Power_Slug,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Yellow_Power_Slug],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power_Shard],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Power_Shard_Purple_Power_Slug]: {
		recipeName: RecipesEnum.Power_Shard_Purple_Power_Slug,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Purple_Power_Slug],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power_Shard],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 24,
	},
	[RecipesEnum.Synthetic_Power_Shard]: {
		recipeName: RecipesEnum.Synthetic_Power_Shard,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Quantum_Encoder],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Time_Crystal],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Crystal],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quartz_Crystal],
				quantityPerCycle: 12,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Excited_Photonic_Matter],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power_Shard],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 12,
	},
	// Alien_Protein
	[RecipesEnum.Alien_Protein_Spitter]: {
		recipeName: RecipesEnum.Alien_Protein_Spitter,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Spitter_Remains],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alien_Protein],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alien_Protein_Hog]: {
		recipeName: RecipesEnum.Alien_Protein_Hog,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Hog_Remains],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alien_Protein],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alien_Protein_Stinger]: {
		recipeName: RecipesEnum.Alien_Protein_Stinger,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Stinger_Remains],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alien_Protein],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alien_Protein_Hatcher]: {
		recipeName: RecipesEnum.Alien_Protein_Hatcher,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Hatcher_Remains],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alien_Protein],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 3,
	},
	// Alien_DNA_Capsule
	[RecipesEnum.Alien_DNA_Capsule]: {
		recipeName: RecipesEnum.Alien_DNA_Capsule,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alien_Protein],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alien_DNA_Capsule],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	// Fabric
	[RecipesEnum.Fabric]: {
		recipeName: RecipesEnum.Fabric,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Mycelia],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Biomass],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fabric],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Polyester_Fabric]: {
		recipeName: RecipesEnum.Alternate_Polyester_Fabric,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Polymer_Resin],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fabric],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	// Caterium_Ingot
	[RecipesEnum.Caterium_Ingot]: {
		recipeName: RecipesEnum.Caterium_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Smelter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ore],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ingot],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Pure_Caterium_Ingot]: {
		recipeName: RecipesEnum.Alternate_Pure_Caterium_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ore],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ingot],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 5,
	},
	[RecipesEnum.Alternate_Tempered_Caterium_Ingot]: {
		recipeName: RecipesEnum.Alternate_Tempered_Caterium_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ore],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Petroleum_Coke],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ingot],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Alternate_Leached_Caterium_Ingot]: {
		recipeName: RecipesEnum.Alternate_Leached_Caterium_Ingot,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ore],
				quantityPerCycle: 9,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfuric_Acid],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ingot],
				quantityPerCycle: 6,
			},
		],
		initCycleDuration: 10,
	},
	// Quickwire
	[RecipesEnum.Quickwire]: {
		recipeName: RecipesEnum.Quickwire,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ingot],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 5,
	},
	[RecipesEnum.Alternate_Fused_Quickwire]: {
		recipeName: RecipesEnum.Alternate_Fused_Quickwire,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Caterium_Ingot],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 8,
	},
	// AI_Limiter
	[RecipesEnum.AI_Limiter]: {
		recipeName: RecipesEnum.AI_Limiter,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Sheet],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.AI_Limiter],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Alternate_Plastic_AI_Limiter]: {
		recipeName: RecipesEnum.Alternate_Plastic_AI_Limiter,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 30,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Plastic],
				quantityPerCycle: 7,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.AI_Limiter],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 15,
	},
	// High_Speed_Connector
	[RecipesEnum.High_Speed_Connector]: {
		recipeName: RecipesEnum.High_Speed_Connector,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 56,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Cable],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.High_Speed_Connector],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 16,
	},
	[RecipesEnum.Alternate_Silicon_High_Speed_Connector]: {
		recipeName: RecipesEnum.Alternate_Silicon_High_Speed_Connector,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 60,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Silica],
				quantityPerCycle: 25,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Circuit_Board],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.High_Speed_Connector],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 40,
	},
	// Quartz_Crystal
	[RecipesEnum.Quartz_Crystal]: {
		recipeName: RecipesEnum.Quartz_Crystal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Raw_Quartz],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quartz_Crystal],
				quantityPerCycle: 3,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Alternate_Pure_Quartz_Crystal]: {
		recipeName: RecipesEnum.Alternate_Pure_Quartz_Crystal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Raw_Quartz],
				quantityPerCycle: 9,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quartz_Crystal],
				quantityPerCycle: 7,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Alternate_Fused_Quartz_Crystal]: {
		recipeName: RecipesEnum.Alternate_Fused_Quartz_Crystal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Raw_Quartz],
				quantityPerCycle: 25,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 12,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quartz_Crystal],
				quantityPerCycle: 18,
			},
		],
		initCycleDuration: 20,
	},
	// Silica
	[RecipesEnum.Silica]: {
		recipeName: RecipesEnum.Silica,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Raw_Quartz],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Silica],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Alternate_Cheap_Silica]: {
		recipeName: RecipesEnum.Alternate_Cheap_Silica,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Raw_Quartz],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Silica],
				quantityPerCycle: 7,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Alternate_Distilled_Silica]: {
		recipeName: RecipesEnum.Alternate_Distilled_Silica,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Dissolved_Silica],
				quantityPerCycle: 12,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Limestone],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Silica],
				quantityPerCycle: 27,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 8,
			},
		],
		initCycleDuration: 6,
	},
	// Crystal_Oscillator
	[RecipesEnum.Crystal_Oscillator]: {
		recipeName: RecipesEnum.Crystal_Oscillator,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quartz_Crystal],
				quantityPerCycle: 36,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Cable],
				quantityPerCycle: 28,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Reinforced_Iron_Plate],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crystal_Oscillator],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 120,
	},
	[RecipesEnum.Alternate_Insulated_Crystal_Oscillator]: {
		recipeName: RecipesEnum.Alternate_Insulated_Crystal_Oscillator,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quartz_Crystal],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Rubber],
				quantityPerCycle: 7,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.AI_Limiter],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Crystal_Oscillator],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 32,
	},
	// Dissolved_Silica
	[RecipesEnum.Alternate_Quartz_Purification]: {
		recipeName: RecipesEnum.Alternate_Quartz_Purification,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Raw_Quartz],
				quantityPerCycle: 24,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Nitric_Acid],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Quartz_Crystal],
				quantityPerCycle: 15,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dissolved_Silica],
				quantityPerCycle: 12,
			},
		],
		initCycleDuration: 12,
	},
	// Black_Powder
	[RecipesEnum.Black_Powder]: {
		recipeName: RecipesEnum.Black_Powder,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Black_Powder],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Alternate_Fine_Black_Powder]: {
		recipeName: RecipesEnum.Alternate_Fine_Black_Powder,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Compacted_Coal],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Black_Powder],
				quantityPerCycle: 6,
			},
		],
		initCycleDuration: 8,
	},
	// Compacted_Coal
	[RecipesEnum.Alternate_Compacted_Coal]: {
		recipeName: RecipesEnum.Alternate_Compacted_Coal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Compacted_Coal],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 12,
	},
	// Turbofuel
	[RecipesEnum.Turbofuel]: {
		recipeName: RecipesEnum.Turbofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Compacted_Coal],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbofuel],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 16,
	},
	[RecipesEnum.Unpackage_Turbofuel]: {
		recipeName: RecipesEnum.Unpackage_Turbofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Turbofuel],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbofuel],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Alternate_Turbo_Heavy_Fuel]: {
		recipeName: RecipesEnum.Alternate_Turbo_Heavy_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Compacted_Coal],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbofuel],
				quantityPerCycle: 4,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Alternate_Turbo_Blend_Fuel]: {
		recipeName: RecipesEnum.Alternate_Turbo_Blend_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Petroleum_Coke],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbofuel],
				quantityPerCycle: 6,
			},
		],
		initCycleDuration: 8,
	},
	// Packaged_Turbofuel
	[RecipesEnum.Packaged_Turbofuel]: {
		recipeName: RecipesEnum.Packaged_Turbofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbofuel],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Canister],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Turbofuel],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	// Smokeless_Powder
	[RecipesEnum.Smokeless_Powder]: {
		recipeName: RecipesEnum.Smokeless_Powder,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Black_Powder],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Heavy_Oil_Residue],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Smokeless_Powder],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 6,
	},
	// Rocket_Fuel
	[RecipesEnum.Rocket_Fuel]: {
		recipeName: RecipesEnum.Rocket_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbofuel],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Nitric_Acid],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rocket_Fuel],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Compacted_Coal],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Unpackage_Rocket_Fuel]: {
		recipeName: RecipesEnum.Unpackage_Rocket_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Rocket_Fuel],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rocket_Fuel],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Fluid_Tank],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 1,
	},
	[RecipesEnum.Alternate_Nitro_Rocket_Fuel]: {
		recipeName: RecipesEnum.Alternate_Nitro_Rocket_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Nitrogen_Gas],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Sulfur],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rocket_Fuel],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Compacted_Coal],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2.4,
	},
	// Packaged_Rocket_Fuel
	[RecipesEnum.Packaged_Rocket_Fuel]: {
		recipeName: RecipesEnum.Packaged_Rocket_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rocket_Fuel],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Fluid_Tank],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Rocket_Fuel],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 1,
	},
	// Ionized_Fuel
	[RecipesEnum.Ionized_Fuel]: {
		recipeName: RecipesEnum.Ionized_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Refinery],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rocket_Fuel],
				quantityPerCycle: 16,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Power_Shard],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ionized_Fuel],
				quantityPerCycle: 16,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Compacted_Coal],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 24,
	},
	[RecipesEnum.Unpackage_Ionized_Fuel]: {
		recipeName: RecipesEnum.Unpackage_Ionized_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Ionized_Fuel],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ionized_Fuel],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Fluid_Tank],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Alternate_Dark_Ion_Fuel]: {
		recipeName: RecipesEnum.Alternate_Dark_Ion_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Converter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Rocket_Fuel],
				quantityPerCycle: 12,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Crystal],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ionized_Fuel],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Compacted_Coal],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 3,
	},
	// Packaged_Ionized_Fuel
	[RecipesEnum.Packaged_Ionized_Fuel]: {
		recipeName: RecipesEnum.Packaged_Ionized_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Packager],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ionized_Fuel],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Empty_Fluid_Tank],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Ionized_Fuel],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 3,
	},
	// Reanimated_SAM
	[RecipesEnum.Reanimated_SAM]: {
		recipeName: RecipesEnum.Reanimated_SAM,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.SAM],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 2,
	},
	// SAM_Fluctuator
	[RecipesEnum.SAM_Fluctuator]: {
		recipeName: RecipesEnum.SAM_Fluctuator,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Reanimated_SAM],
				quantityPerCycle: 6,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Wire],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.SAM_Fluctuator],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	// Alien_Power_Matrix
	[RecipesEnum.Alien_Power_Matrix]: {
		recipeName: RecipesEnum.Alien_Power_Matrix,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Quantum_Encoder],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.SAM_Fluctuator],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Power_Shard],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Superposition_Oscillator],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Excited_Photonic_Matter],
				quantityPerCycle: 24,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Alien_Power_Matrix],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Dark_Matter_Residue],
				quantityPerCycle: 24,
			},
		],
		initCycleDuration: 24,
	},

	// = Classic Automatable equipments =
	// Portable_Miner
	[RecipesEnum.Alternate_Automated_Miner]: {
		recipeName: RecipesEnum.Alternate_Automated_Miner,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Portable_Miner],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 60,
	},
	// Gas_Filter
	[RecipesEnum.Gas_Filter]: {
		recipeName: RecipesEnum.Gas_Filter,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fabric],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 4,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Plate],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Gas_Filter],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 8,
	},
	// Iodine_Infused_Filter
	[RecipesEnum.Iodine_Infused_Filter]: {
		recipeName: RecipesEnum.Iodine_Infused_Filter,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Gas_Filter],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 8,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iodine_Infused_Filter],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 16,
	},

	// === MAM Automatable equipments ===
	// Iron_Rebar
	[RecipesEnum.Iron_Rebar]: {
		recipeName: RecipesEnum.Iron_Rebar,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rod],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rebar],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 4,
	},
	// Stun_Rebar
	[RecipesEnum.Stun_Rebar]: {
		recipeName: RecipesEnum.Stun_Rebar,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rebar],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quickwire],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Stun_Rebar],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	// Shatter_Rebar
	[RecipesEnum.Shatter_Rebar]: {
		recipeName: RecipesEnum.Shatter_Rebar,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rebar],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Quartz_Crystal],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Shatter_Rebar],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	// Explosive_Rebar
	[RecipesEnum.Explosive_Rebar]: {
		recipeName: RecipesEnum.Explosive_Rebar,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Rebar],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Smokeless_Powder],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Explosive_Rebar],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	// Nobelisk
	[RecipesEnum.Nobelisk]: {
		recipeName: RecipesEnum.Nobelisk,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Black_Powder],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Steel_Pipe],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nobelisk],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	// Gas_Nobelisk
	[RecipesEnum.Gas_Nobelisk]: {
		recipeName: RecipesEnum.Gas_Nobelisk,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nobelisk],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Biomass],
				quantityPerCycle: 10,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Gas_Nobelisk],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	// Pulse_Nobelisk
	[RecipesEnum.Pulse_Nobelisk]: {
		recipeName: RecipesEnum.Pulse_Nobelisk,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nobelisk],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Crystal_Oscillator],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Pulse_Nobelisk],
				quantityPerCycle: 5,
			},
		],
		initCycleDuration: 60,
	},
	// Cluster_Nobelisk
	[RecipesEnum.Cluster_Nobelisk]: {
		recipeName: RecipesEnum.Cluster_Nobelisk,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nobelisk],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Smokeless_Powder],
				quantityPerCycle: 4,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Cluster_Nobelisk],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 24,
	},
	// Nuke_Nobelisk
	[RecipesEnum.Nuke_Nobelisk]: {
		recipeName: RecipesEnum.Nuke_Nobelisk,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nobelisk],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Encased_Uranium_Cell],
				quantityPerCycle: 20,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Smokeless_Powder],
				quantityPerCycle: 10,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.AI_Limiter],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Nuke_Nobelisk],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 120,
	},
	// Rifle_Ammo
	[RecipesEnum.Rifle_Ammo]: {
		recipeName: RecipesEnum.Rifle_Ammo,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Sheet],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Smokeless_Powder],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rifle_Ammo],
				quantityPerCycle: 15,
			},
		],
		initCycleDuration: 12,
	},
	// Homing_Rifle_Ammo
	[RecipesEnum.Homing_Rifle_Ammo]: {
		recipeName: RecipesEnum.Homing_Rifle_Ammo,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rifle_Ammo],
				quantityPerCycle: 20,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.High_Speed_Connector],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Homing_Rifle_Ammo],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 24,
	},
	// Turbo_Rifle_Ammo
	[RecipesEnum.Turbo_Rifle_Ammo]: {
		recipeName: RecipesEnum.Turbo_Rifle_Ammo,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Blender],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rifle_Ammo],
				quantityPerCycle: 25,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Turbofuel],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbo_Rifle_Ammo],
				quantityPerCycle: 50,
			},
		],
		initCycleDuration: 12,
	},
	[RecipesEnum.Packaged_Turbo_Rifle_Ammo]: {
		recipeName: RecipesEnum.Packaged_Turbo_Rifle_Ammo,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Manufacturer],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rifle_Ammo],
				quantityPerCycle: 25,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Aluminum_Casing],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Turbofuel],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbo_Rifle_Ammo],
				quantityPerCycle: 50,
			},
		],
		initCycleDuration: 12,
	},

	// ======= Generators recipes =======
	// Biomass_Burner 30 Mw
	[RecipesEnum.Biomass_Burner_Leaves]: {
		recipeName: RecipesEnum.Biomass_Burner_Leaves,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Biomass_Burner],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Leaves],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 30,
			},
		],
		initCycleDuration: 0.5,
	},
	[RecipesEnum.Biomass_Burner_Mycelia]: {
		recipeName: RecipesEnum.Biomass_Burner_Mycelia,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Biomass_Burner],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Mycelia],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 30,
			},
		],
		initCycleDuration: 2 / 3,
	},
	[RecipesEnum.Biomass_Burner_Wood]: {
		recipeName: RecipesEnum.Biomass_Burner_Wood,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Biomass_Burner],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Wood],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 30,
			},
		],
		initCycleDuration: 10 / 3,
	},
	[RecipesEnum.Biomass_Burner_Biomass]: {
		recipeName: RecipesEnum.Biomass_Burner_Biomass,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Biomass_Burner],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Biomass],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 30,
			},
		],
		initCycleDuration: 6,
	},
	[RecipesEnum.Biomass_Burner_Solid_Biofuel]: {
		recipeName: RecipesEnum.Biomass_Burner_Solid_Biofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Biomass_Burner],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Solid_Biofuel],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 30,
			},
		],
		initCycleDuration: 15,
	},
	[RecipesEnum.Biomass_Burner_Packaged_Liquid_Biofuel]: {
		recipeName: RecipesEnum.Biomass_Burner_Packaged_Liquid_Biofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Biomass_Burner],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Packaged_Liquid_Biofuel],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 30,
			},
		],
		initCycleDuration: 25,
	},
	// Coal_Powered_Generator 75 Mw
	[RecipesEnum.Coal_Powered_Generator_Coal]: {
		recipeName: RecipesEnum.Coal_Powered_Generator_Coal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Coal_Powered_Generator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Coal],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 75,
			},
		],
		initCycleDuration: 4,
	},
	[RecipesEnum.Coal_Powered_Generator_Compacted_Coal]: {
		recipeName: RecipesEnum.Coal_Powered_Generator_Compacted_Coal,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Coal_Powered_Generator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Compacted_Coal],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 6.3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 75,
			},
		],
		initCycleDuration: 8.4,
	},
	[RecipesEnum.Coal_Powered_Generator_Petroleum_Coke]: {
		recipeName: RecipesEnum.Coal_Powered_Generator_Petroleum_Coke,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Coal_Powered_Generator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Petroleum_Coke],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 1.8,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 75,
			},
		],
		initCycleDuration: 2.4,
	},
	// Fuel_Powered_Generator 250 Mw
	[RecipesEnum.Fuel_Powered_Generator_Fuel]: {
		recipeName: RecipesEnum.Fuel_Powered_Generator_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Fuel_Powered_Generator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Fuel],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 250,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Fuel_Powered_Generator_Liquid_Biofuel]: {
		recipeName: RecipesEnum.Fuel_Powered_Generator_Liquid_Biofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Fuel_Powered_Generator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Liquid_Biofuel],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 250,
			},
		],
		initCycleDuration: 3,
	},
	[RecipesEnum.Fuel_Powered_Generator_Turbofuel]: {
		recipeName: RecipesEnum.Fuel_Powered_Generator_Turbofuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Fuel_Powered_Generator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Turbofuel],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 250,
			},
		],
		initCycleDuration: 8,
	},
	[RecipesEnum.Fuel_Powered_Generator_Rocket_Fuel]: {
		recipeName: RecipesEnum.Fuel_Powered_Generator_Rocket_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Fuel_Powered_Generator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Rocket_Fuel],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 250,
			},
		],
		initCycleDuration: 14.4,
	},
	[RecipesEnum.Fuel_Powered_Generator_Ionized_Fuel]: {
		recipeName: RecipesEnum.Fuel_Powered_Generator_Ionized_Fuel,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Fuel_Powered_Generator],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ionized_Fuel],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 250,
			},
		],
		initCycleDuration: 20,
	},
	// Nuclear_Power_Plant 2 500 Mw
	[RecipesEnum.Nuclear_Power_Plant_Uranium_Fuel_Rod]: {
		recipeName: RecipesEnum.Nuclear_Power_Plant_Uranium_Fuel_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Nuclear_Power_Plant],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium_Fuel_Rod],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 1200,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 2500,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Uranium_Waste],
				quantityPerCycle: 50,
			},
		],
		initCycleDuration: 300,
	},
	[RecipesEnum.Nuclear_Power_Plant_Plutonium_Fuel_Rod]: {
		recipeName: RecipesEnum.Nuclear_Power_Plant_Plutonium_Fuel_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Nuclear_Power_Plant],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Plutonium_Fuel_Rod],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 2400,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 2500,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Plutonium_Waste],
				quantityPerCycle: 10,
			},
		],
		initCycleDuration: 600,
	},
	[RecipesEnum.Nuclear_Power_Plant_Ficsonium_Fuel_Rod]: {
		recipeName: RecipesEnum.Nuclear_Power_Plant_Ficsonium_Fuel_Rod,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Nuclear_Power_Plant],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Ficsonium_Fuel_Rod],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Water],
				quantityPerCycle: 240,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Power],
				quantityPerCycle: 2500,
			},
		],
		initCycleDuration: 60,
	},

	// ========= FICSMAS items ==========
	// FICSMAS_Tree_Branch
	[RecipesEnum.FICSMAS_Tree_Branch]: {
		recipeName: RecipesEnum.FICSMAS_Tree_Branch,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Gift],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Tree_Branch],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 6,
	},
	// Red_FICSMAS_Ornament
	[RecipesEnum.Red_FICSMAS_Ornament]: {
		recipeName: RecipesEnum.Red_FICSMAS_Ornament,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Smelter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Gift],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Red_FICSMAS_Ornament],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	// Blue_FICSMAS_Ornament
	[RecipesEnum.Blue_FICSMAS_Ornament]: {
		recipeName: RecipesEnum.Blue_FICSMAS_Ornament,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Smelter],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Gift],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Blue_FICSMAS_Ornament],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 12,
	},
	// Copper_FICSMAS_Ornament
	[RecipesEnum.Copper_FICSMAS_Ornament]: {
		recipeName: RecipesEnum.Copper_FICSMAS_Ornament,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Red_FICSMAS_Ornament],
				quantityPerCycle: 2,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_Ingot],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_FICSMAS_Ornament],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	// Iron_FICSMAS_Ornament
	[RecipesEnum.Iron_FICSMAS_Ornament]: {
		recipeName: RecipesEnum.Iron_FICSMAS_Ornament,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Foundry],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Blue_FICSMAS_Ornament],
				quantityPerCycle: 3,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_Ingot],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_FICSMAS_Ornament],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	// FICSMAS_Wreath
	[RecipesEnum.FICSMAS_Wreath]: {
		recipeName: RecipesEnum.FICSMAS_Wreath,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Tree_Branch],
				quantityPerCycle: 15,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Ornament_Bundle],
				quantityPerCycle: 6,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Wreath],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 60,
	},
	// FICSMAS_Ornament_Bundle
	[RecipesEnum.FICSMAS_Ornament_Bundle]: {
		recipeName: RecipesEnum.FICSMAS_Ornament_Bundle,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.Copper_FICSMAS_Ornament],
				quantityPerCycle: 1,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Iron_FICSMAS_Ornament],
				quantityPerCycle: 1,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Ornament_Bundle],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	// Candy_Cane
	[RecipesEnum.Candy_Cane]: {
		recipeName: RecipesEnum.Candy_Cane,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Gift],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Candy_Cane],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	// FICSMAS_Bow
	[RecipesEnum.FICSMAS_Bow]: {
		recipeName: RecipesEnum.FICSMAS_Bow,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Gift],
				quantityPerCycle: 2,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Bow],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
	// FICSMAS_Actual_Snow
	[RecipesEnum.FICSMAS_Actual_Snow]: {
		recipeName: RecipesEnum.FICSMAS_Actual_Snow,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Gift],
				quantityPerCycle: 5,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Actual_Snow],
				quantityPerCycle: 2,
			},
		],
		initCycleDuration: 12,
	},
	// FICSMAS_Wonder_Star
	[RecipesEnum.FICSMAS_Wonder_Star]: {
		recipeName: RecipesEnum.FICSMAS_Wonder_Star,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Assembler],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Wreath],
				quantityPerCycle: 5,
			},
			{
				item: GAME_ITEMS[GameItemsEnum.Candy_Cane],
				quantityPerCycle: 20,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Wonder_Star],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 60,
	},
	// Snowball
	[RecipesEnum.Snowball]: {
		recipeName: RecipesEnum.Snowball,
		craftBuildings: GAME_ITEMS[GameItemsEnum.Constructor],
		itemsIn: [
			{
				item: GAME_ITEMS[GameItemsEnum.FICSMAS_Actual_Snow],
				quantityPerCycle: 3,
			},
		],
		itemsOut: [
			{
				item: GAME_ITEMS[GameItemsEnum.Snowball],
				quantityPerCycle: 1,
			},
		],
		initCycleDuration: 12,
	},
};
