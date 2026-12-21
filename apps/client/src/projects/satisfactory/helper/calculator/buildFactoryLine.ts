import { roundNumber } from "@citadel/common/src/universal/number/roundNumber";

import type { GameItemsEnum } from "../../enums/gameItems.enum";
import type { FactoryLine } from "../../type/factoryLine.type";
import type { GameItemResource } from "../../type/gameItems/gameItemResource.type";
import type { InitialRawResource } from "../../type/initialRawResource.type";
import type { ItemsInOut } from "../../type/itemsInOut.type";
import type { Recipe } from "../../type/recipe.type";
import { getDefaultRecipe } from "./getDefaultRecipe";
import { getItemsPerMinute } from "./getItemsPerMinute";
import { getRecipePower } from "./getRecipePower";

type Args = {
	item: GameItemResource;
	recipe: Recipe;
	itemsPerMinute: number;
	id?: string;
	// Les objets déjà produits plus loin dans la chaîne : les produire ici bouclerait sans fin
	downstreamItems?: GameItemsEnum[];
};

// La chaîne qui produit itemsPerMinute de l'objet avec cette recette, en remontant jusqu'aux ressources brutes. Les
// entrées sont produites par leur recette de base ; les sous-produits ne sont pas comptés.
export function buildFactoryLine({
	item,
	recipe,
	itemsPerMinute,
	id = recipe.recipeName,
	downstreamItems = [],
}: Args): FactoryLine {
	const producedPerCycle =
		recipe.itemsOut.find((itemOut) => itemOut.item.name === item.name)
			?.quantityPerCycle ?? 1;
	const perBuildingAtFullSpeed = getItemsPerMinute({
		cycleDuration: recipe.initCycleDuration,
		cycleItemCount: producedPerCycle,
	});
	const buildingNumber = Math.ceil(itemsPerMinute / perBuildingAtFullSpeed);
	// Toutes les machines tournent à la même cadence, juste assez pour le débit voulu
	const overclocking = roundNumber(
		(itemsPerMinute / (buildingNumber * perBuildingAtFullSpeed)) * 100,
		2,
		"ceil",
	);
	const powerRequired =
		getRecipePower({ recipe, overclocking }).requiredPower * buildingNumber;

	const chainItems = [...downstreamItems, item.name];
	function getNeededPerMinute(itemIn: ItemsInOut) {
		return (itemIn.quantityPerCycle * itemsPerMinute) / producedPerCycle;
	}

	const parents: FactoryLine[] = [];
	const rawResources: InitialRawResource[] = [];
	recipe.itemsIn.forEach((itemIn) => {
		const itemInRecipe =
			itemIn.item.isRawResource || chainItems.includes(itemIn.item.name)
				? undefined
				: getDefaultRecipe(itemIn.item.name);
		if (itemInRecipe) {
			parents.push(
				buildFactoryLine({
					item: itemIn.item,
					recipe: itemInRecipe,
					itemsPerMinute: getNeededPerMinute(itemIn),
					id: `${id}/${itemIn.item.name}`,
					downstreamItems: chainItems,
				}),
			);
			return;
		}
		rawResources.push({
			item: itemIn.item,
			quantityPerMinute: getNeededPerMinute(itemIn),
		});
	});

	return {
		id,
		item,
		recipe,
		quantityPerMinute: itemsPerMinute,
		buildingNumber,
		overclocking,
		powerRequired,
		energyRequired: (powerRequired * 60) / itemsPerMinute,
		parents,
		rawResources,
	};
}
