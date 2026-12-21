import type { Factory } from "../../type/factory.type";
import type { ProductionMachine } from "../../type/productionMachine.type";
import type { BalancedFactory } from "./balancedFactory.type";
import { buildConveyorNetworks } from "./buildConveyorNetworks";
import { buildItemFlows } from "./buildItemFlows";
import { computeMaxFlow } from "./computeMaxFlow";
import type { FlowLink } from "./flowLink.type";
import { FLUID_CLASS_NAMES } from "./fluidClassNames";
import { getMachineNodes } from "./getMachineNodes";
import { getReachableNodes } from "./getReachableNodes";
import type { ItemFlow } from "./itemFlow.type";
import type { ItemFlowEnd } from "./itemFlowEnd.type";
import { shareFairly } from "./shareFairly";
import type { SlowConveyor } from "./slowConveyor.type";
import type { SpeedLimit } from "./speedLimit.type";

const FULL_SPEED = 100;
// Une chaîne plus profonde, ou une boucle de recyclage qui ne se stabilise pas, s'arrête là
const MAX_ROUNDS = 100;
const SPEED_TOLERANCE = 1e-3;
const FLOW_TOLERANCE = 1e-3;

function reverseLinks(links: FlowLink[]): FlowLink[] {
	return links.map((link) => ({ ...link, from: link.to, to: link.from }));
}

function removeCapacities(links: FlowLink[]): FlowLink[] {
	return links.map((link) => ({
		...link,
		capacity: Number.POSITIVE_INFINITY,
	}));
}

function sumByNode(entries: [string, number][]): Map<string, number> {
	const totals = new Map<string, number>();
	for (const [node, amount] of entries)
		totals.set(node, (totals.get(node) ?? 0) + amount);
	return totals;
}

// L'objet qui bloque toute la machine : aucun convoyeur ne l'emporte, ou aucun ne l'apporte
function findMissingItem(
	{ id, inputs, outputs }: ProductionMachine,
	flows: ItemFlow[],
): SpeedLimit | undefined {
	const missingOutput = outputs.find(
		({ itemClassName }) =>
			!FLUID_CLASS_NAMES.has(itemClassName) &&
			!flows.some(
				(flow) =>
					flow.itemClassName === itemClassName &&
					flow.producers.some(({ machineId }) => machineId === id),
			),
	);
	if (missingOutput)
		return { side: "demand", itemClassName: missingOutput.itemClassName };

	const missingInput = inputs.find(
		({ itemClassName }) =>
			!FLUID_CLASS_NAMES.has(itemClassName) &&
			!flows.some(
				(flow) =>
					flow.itemClassName === itemClassName &&
					flow.consumers.some(({ machineId }) => machineId === id) &&
					(flow.isUncertain || flow.producers.length > 0),
			),
	);
	return missingInput
		? { side: "supply", itemClassName: missingInput.itemClassName }
		: undefined;
}

// Le réglage le plus rapide envisagé. Jamais plus de 100 % : au-delà, il faut des éclats. Une machine qui remplit un
// conteneur garde son réglage : rien ne dit combien le joueur en veut
function getMaxSpeed(
	{ id, speed, inputs, outputs }: ProductionMachine,
	flows: ItemFlow[],
): number {
	const usesFluid = [...inputs, ...outputs].some(({ itemClassName }) =>
		FLUID_CLASS_NAMES.has(itemClassName),
	);
	const fillsContainer = flows.some(({ network, producers }) => {
		if (!producers.some(({ machineId }) => machineId === id)) return false;
		const reachableNodes = getReachableNodes(
			[getMachineNodes(id).output],
			network.links,
		);
		return network.absorberNodes.some((node) => reachableNodes.has(node));
	});
	return usesFluid || fillsContainer ? speed : Math.max(FULL_SPEED, speed);
}

// Le réglage de chaque machine pour que ce qui est fait soit consommé, et l'inverse, à partir des débits des recettes
export function balanceFactory(factory: Factory): BalancedFactory {
	const flows = buildItemFlows(
		factory.machines,
		buildConveyorNetworks(factory),
	);
	const certainFlows = flows.filter(({ isUncertain }) => !isUncertain);
	const speeds = new Map<string, number>();
	const limits = new Map<string, SpeedLimit>();
	for (const machine of factory.machines) {
		const missingItem = findMissingItem(machine, flows);
		if (missingItem) limits.set(machine.id, missingItem);
		const canRun =
			machine.outputs.length > 0 && !machine.isPaused && !missingItem;
		speeds.set(machine.id, canRun ? getMaxSpeed(machine, flows) : 0);
	}

	function getAmounts(ends: ItemFlowEnd[]): Map<string, number> {
		return sumByNode(
			ends.map(({ machineId, node, perMinuteAtFullSpeed }) => [
				node,
				((speeds.get(machineId) ?? 0) / FULL_SPEED) * perMinuteAtFullSpeed,
			]),
		);
	}

	function getSuppliesAndDemands({ network, producers, consumers }: ItemFlow): {
		supplies: Map<string, number>;
		demands: Map<string, number>;
	} {
		const supplies = getAmounts(producers);
		const demands = getAmounts(consumers);
		const totalSupply = [...supplies.values()].reduce(
			(total, supply) => total + supply,
			0,
		);
		for (const node of network.absorberNodes) demands.set(node, totalSupply);
		return { supplies, demands };
	}

	function slowDown(
		flow: ItemFlow,
		side: SpeedLimit["side"],
		links: FlowLink[],
	): boolean {
		const { supplies, demands } = getSuppliesAndDemands(flow);
		const shares =
			side === "demand"
				? shareFairly(reverseLinks(links), demands, supplies)
				: shareFairly(links, supplies, demands);

		let hasChanged = false;
		for (const { machineId, node, perMinuteAtFullSpeed } of side === "demand"
			? flow.producers
			: flow.consumers) {
			const speed =
				((shares.get(node) ?? 0) / perMinuteAtFullSpeed) * FULL_SPEED;
			if (speed < (speeds.get(machineId) ?? 0) - SPEED_TOLERANCE) {
				speeds.set(machineId, speed);
				limits.set(machineId, { side, itemClassName: flow.itemClassName });
				hasChanged = true;
			}
		}
		return hasChanged;
	}

	// Un réglage qui baisse en fait baisser d'autres, plus haut ou plus bas dans la chaîne : on recommence jusqu'au calme
	function settle(
		side: SpeedLimit["side"],
		getLinks: (flow: ItemFlow) => FlowLink[],
	): void {
		for (let round = 0; round < MAX_ROUNDS; round += 1) {
			const changes = certainFlows.map((flow) =>
				slowDown(flow, side, getLinks(flow)),
			);
			if (!changes.includes(true)) return;
		}
	}

	function findSlowConveyors(): SlowConveyor[] {
		return certainFlows.flatMap((flow) => {
			const { links } = flow.network;
			const { supplies, demands } = getSuppliesAndDemands(flow);
			const { total, saturatedLinks } = computeMaxFlow(
				links,
				supplies,
				demands,
			);
			const unlimited = computeMaxFlow(
				removeCapacities(links),
				supplies,
				demands,
			);
			const blockedPerMinute = unlimited.total - total;
			if (blockedPerMinute < FLOW_TOLERANCE) return [];
			return [
				...new Set(saturatedLinks.map(({ conveyorId }) => conveyorId)),
			].map((conveyorId) => ({
				conveyorId,
				itemClassName: flow.itemClassName,
				blockedPerMinute,
			}));
		});
	}

	// D'abord ce que la fin de chaîne demande, comme si rien ne manquait ; puis ce que l'amont peut vraiment donner ; puis
	// de nouveau la demande, qui a pu baisser
	function settleChain(getLinks: (flow: ItemFlow) => FlowLink[]): void {
		settle("demand", getLinks);
		settle("supply", getLinks);
		settle("demand", getLinks);
	}

	// Une première fois avec des convoyeurs sans limite : ceux qui bloquent alors sont les vrais coupables, pas ceux d'une
	// machine à qui il manque de toute façon de la matière
	settleChain(({ network }) => removeCapacities(network.links));
	const slowConveyors = findSlowConveyors();
	settleChain(({ network }) => network.links);

	return {
		speeds,
		limits,
		slowConveyors,
		uncertainMachineIds: new Set(
			flows
				.filter(({ isUncertain }) => isUncertain)
				.flatMap(({ consumers }) => consumers)
				.map(({ machineId }) => machineId),
		),
	};
}
