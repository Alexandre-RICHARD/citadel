import type { GameItemsEnum } from "../../enums/gameItems.enum";
import type { FactoryLine } from "../../type/factoryLine.type";
import type { FactoryLineData } from "../../type/factoryLineData.type";
import type { InitialRawResource } from "../../type/initialRawResource.type";

// Les totaux de la chaîne : puissance, énergie par objet final, et ressources brutes à lui fournir
export function summariseFactoryLine(
	factoryLine: FactoryLine,
): FactoryLineData {
	let totalPowerRequired = 0;
	const rawResources = new Map<GameItemsEnum, InitialRawResource>();

	function addStep(step: FactoryLine) {
		totalPowerRequired += step.powerRequired;
		step.rawResources.forEach(({ item, quantityPerMinute }) => {
			rawResources.set(item.name, {
				item,
				quantityPerMinute:
					(rawResources.get(item.name)?.quantityPerMinute ?? 0) +
					quantityPerMinute,
			});
		});
		step.parents.forEach(addStep);
	}
	addStep(factoryLine);

	return {
		rawResources: [...rawResources.values()],
		totalPowerRequired,
		totalEnergyRequired:
			(totalPowerRequired * 60) / factoryLine.quantityPerMinute,
	};
}
