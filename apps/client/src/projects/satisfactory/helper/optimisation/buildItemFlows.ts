import type { ItemRate } from "../../type/itemRate.type";
import type { ProductionMachine } from "../../type/productionMachine.type";
import type { ConveyorNetwork } from "./conveyorNetwork.type";
import { FLUID_CLASS_NAMES } from "./fluidClassNames";
import { getMachineNodes } from "./getMachineNodes";
import { getReachableNodes } from "./getReachableNodes";
import type { ItemFlow } from "./itemFlow.type";
import type { ItemFlowEnd } from "./itemFlowEnd.type";

export function buildItemFlows(
	machines: ProductionMachine[],
	networks: ConveyorNetwork[],
): ItemFlow[] {
	return networks.flatMap((network) => {
		const flows = new Map<string, ItemFlow>();
		const uncertainNodes = getReachableNodes(
			network.unknownSourceNodes,
			network.links,
		);

		function addEnds(
			machineId: string,
			node: string,
			rates: ItemRate[],
			side: "producers" | "consumers",
		): void {
			if (!network.nodes.has(node)) return;
			for (const { itemClassName, perMinuteAtFullSpeed } of rates) {
				if (FLUID_CLASS_NAMES.has(itemClassName)) continue;
				const flow = flows.get(itemClassName) ?? {
					network,
					itemClassName,
					producers: [],
					consumers: [],
					isUncertain: false,
				};
				const end: ItemFlowEnd = { machineId, node, perMinuteAtFullSpeed };
				flow[side].push(end);
				if (side === "consumers" && uncertainNodes.has(node))
					flow.isUncertain = true;
				flows.set(itemClassName, flow);
			}
		}

		for (const { id, inputs, outputs } of machines) {
			const { input, output } = getMachineNodes(id);
			addEnds(id, input, inputs, "consumers");
			addEnds(id, output, outputs, "producers");
		}
		return [...flows.values()];
	});
}
