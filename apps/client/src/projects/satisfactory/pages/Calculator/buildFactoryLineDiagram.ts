import { roundNumber } from "@citadel/common/src/universal/number/roundNumber";
import type { Edge, Node } from "vis-network/standalone";

import { ITEM_NAMES } from "../../dictionaries/itemNames";
import { RECIPE_NAMES } from "../../dictionaries/recipeNames";
import type { FactoryLine } from "../../type/factoryLine.type";
import type { InitialRawResource } from "../../type/initialRawResource.type";

// Les ressources à fournir se distinguent des étapes par leur couleur
const RAW_RESOURCE_COLOR = "#d6e8ff";

function formatRate(quantityPerMinute: number) {
	return `${roundNumber(quantityPerMinute, 2)} / min`;
}

function getStepLabel(step: FactoryLine) {
	return [
		`<b>${RECIPE_NAMES[step.recipe.recipeName]}</b>`,
		`${step.buildingNumber}x ${ITEM_NAMES[step.recipe.craftBuildings.name]} à ${step.overclocking} %`,
		`${roundNumber(step.powerRequired, 1)} MW | ${roundNumber(step.energyRequired, 1)} MJ par objet`,
	].join("\n");
}

function getFlowLabel({ item, quantityPerMinute }: InitialRawResource) {
	return `${ITEM_NAMES[item.name]}\n${formatRate(quantityPerMinute)}`;
}

// Le graphe de la chaîne : une boîte par étape et par ressource à fournir, une flèche par objet qui passe de l'une à
// l'autre, avec son débit
export function buildFactoryLineDiagram(factoryLine: FactoryLine): {
	nodes: Node[];
	edges: Edge[];
} {
	const nodes: Node[] = [];
	const edges: Edge[] = [];

	function addStep(step: FactoryLine) {
		nodes.push({ id: step.id, label: getStepLabel(step) });
		step.parents.forEach((parent) => {
			edges.push({
				from: parent.id,
				to: step.id,
				label: getFlowLabel(parent),
			});
			addStep(parent);
		});
		step.rawResources.forEach((rawResource) => {
			const rawResourceId = `${step.id}:${rawResource.item.name}`;
			nodes.push({
				id: rawResourceId,
				label: `<b>${ITEM_NAMES[rawResource.item.name]}</b>\n${formatRate(rawResource.quantityPerMinute)}`,
				color: RAW_RESOURCE_COLOR,
				margin: { top: 12, right: 20, bottom: 12, left: 20 },
			});
			edges.push({
				from: rawResourceId,
				to: step.id,
				label: getFlowLabel(rawResource),
			});
		});
	}
	addStep(factoryLine);

	return { nodes, edges };
}
