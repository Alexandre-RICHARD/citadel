import type { FlowLink } from "./flowLink.type";

export function getReachableNodes(
	startNodes: string[],
	links: FlowLink[],
): Set<string> {
	const reachableNodes = new Set(startNodes);
	const queue = [...startNodes];
	for (const node of queue)
		for (const { from, to } of links)
			if (from === node && !reachableNodes.has(to)) {
				reachableNodes.add(to);
				queue.push(to);
			}
	return reachableNodes;
}
