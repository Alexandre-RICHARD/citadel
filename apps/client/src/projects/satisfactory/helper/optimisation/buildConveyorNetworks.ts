import type { Factory } from "../../type/factory.type";
import type { ConveyorNetwork } from "./conveyorNetwork.type";
import type { FlowLink } from "./flowLink.type";
import { getMachineNodes } from "./getMachineNodes";

function buildLinks({
	conveyors,
	attachmentIds,
	storageIds,
}: Factory): FlowLink[] {
	// Ces points laissent passer les objets ; tout le reste (machine, gare, puits…) coupe le réseau en deux
	const passThroughIds = new Set([
		...conveyors.map(({ id }) => id),
		...attachmentIds,
		...storageIds,
	]);
	const conveyorIds = new Set(conveyors.map(({ id }) => id));

	return conveyors.flatMap(({ id, fromId, toId, itemsPerMinute }) => {
		const link = { capacity: itemsPerMinute, conveyorId: id };
		const links: FlowLink[] = [];
		if (fromId !== undefined)
			links.push({
				...link,
				from: passThroughIds.has(fromId)
					? fromId
					: getMachineNodes(fromId).output,
				to: id,
			});
		// Entre deux convoyeurs, le lien est déjà décrit par l'entrée du second
		if (toId !== undefined && !conveyorIds.has(toId))
			links.push({
				...link,
				from: id,
				to: passThroughIds.has(toId) ? toId : getMachineNodes(toId).input,
			});
		return links;
	});
}

function groupByNetwork(links: FlowLink[]): FlowLink[][] {
	const linksByNode = new Map<string, FlowLink[]>();
	for (const link of links)
		for (const node of [link.from, link.to])
			linksByNode.set(node, [...(linksByNode.get(node) ?? []), link]);

	const visitedNodes = new Set<string>();
	const networks: FlowLink[][] = [];
	for (const startNode of linksByNode.keys()) {
		if (visitedNodes.has(startNode)) continue;
		visitedNodes.add(startNode);
		const networkLinks = new Set<FlowLink>();
		const queue = [startNode];
		for (const node of queue)
			for (const link of linksByNode.get(node) ?? []) {
				networkLinks.add(link);
				for (const neighbor of [link.from, link.to])
					if (!visitedNodes.has(neighbor)) {
						visitedNodes.add(neighbor);
						queue.push(neighbor);
					}
			}
		networks.push([...networkLinks]);
	}
	return networks;
}

export function buildConveyorNetworks(factory: Factory): ConveyorNetwork[] {
	const machineNodes = new Set(
		factory.machines.flatMap(({ id }) => Object.values(getMachineNodes(id))),
	);
	// Un convoyeur ou un répartiteur sans suite est un cul-de-sac : il se remplit et bloque
	const deadEndIds = new Set([
		...factory.conveyors.map(({ id }) => id),
		...factory.attachmentIds,
	]);

	return groupByNetwork(buildLinks(factory)).map((links) => {
		const nodes = new Set(links.flatMap(({ from, to }) => [from, to]));
		const fromNodes = new Set(links.map(({ from }) => from));
		const toNodes = new Set(links.map(({ to }) => to));
		const boundaryNodes = [...nodes].filter(
			(node) => !machineNodes.has(node) && !deadEndIds.has(node),
		);
		return {
			links,
			nodes,
			absorberNodes: boundaryNodes.filter((node) => !fromNodes.has(node)),
			unknownSourceNodes: boundaryNodes.filter((node) => !toNodes.has(node)),
		};
	});
}
