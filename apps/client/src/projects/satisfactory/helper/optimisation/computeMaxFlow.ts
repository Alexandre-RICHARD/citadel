import type { FlowLink } from "./flowLink.type";

const SOURCE = "source";
const SINK = "sink";
const EPSILON = 1e-9;

type MaxFlow = {
	total: number;
	// Les convoyeurs pleins qui empêchent d'en faire passer plus, les plus en amont
	saturatedLinks: FlowLink[];
};

type Arc = { to: string; remaining: number; reverse: Arc | undefined };

function findPath(arcsByNode: Map<string, Arc[]>): {
	path: Arc[];
	reachedNodes: Set<string>;
} {
	const arcByReachedNode = new Map<string, { arc: Arc; from: string }>();
	const queue = [SOURCE];
	for (const node of queue) {
		for (const arc of arcsByNode.get(node) ?? []) {
			if (
				arc.remaining <= EPSILON ||
				arc.to === SOURCE ||
				arcByReachedNode.has(arc.to)
			)
				continue;
			arcByReachedNode.set(arc.to, { arc, from: node });
			queue.push(arc.to);
		}
		if (arcByReachedNode.has(SINK)) break;
	}

	const path: Arc[] = [];
	let step = arcByReachedNode.get(SINK);
	while (step) {
		path.push(step.arc);
		step = arcByReachedNode.get(step.from);
	}
	return { path, reachedNodes: new Set([SOURCE, ...arcByReachedNode.keys()]) };
}

// Le plus grand débit qui passe des fournisseurs aux preneurs, sans dépasser celui des convoyeurs (Edmonds-Karp)
export function computeMaxFlow(
	links: readonly FlowLink[],
	supplies: ReadonlyMap<string, number>,
	demands: ReadonlyMap<string, number>,
): MaxFlow {
	const arcsByNode = new Map<string, Arc[]>();
	function addArc(from: string, to: string, capacity: number): void {
		const arc: Arc = { to, remaining: capacity, reverse: undefined };
		const reverse: Arc = { to: from, remaining: 0, reverse: arc };
		arc.reverse = reverse;
		for (const [node, newArc] of [
			[from, arc],
			[to, reverse],
		] as const) {
			const arcs = arcsByNode.get(node);
			if (arcs) arcs.push(newArc);
			else arcsByNode.set(node, [newArc]);
		}
	}
	for (const { from, to, capacity } of links) addArc(from, to, capacity);
	for (const [node, supply] of supplies) addArc(SOURCE, node, supply);
	for (const [node, demand] of demands) addArc(node, SINK, demand);

	let total = 0;
	let { path, reachedNodes } = findPath(arcsByNode);
	while (path.length > 0) {
		const amount = Math.min(...path.map(({ remaining }) => remaining));
		for (const arc of path) {
			arc.remaining -= amount;
			if (arc.reverse) arc.reverse.remaining += amount;
		}
		total += amount;
		({ path, reachedNodes } = findPath(arcsByNode));
	}
	return {
		total,
		saturatedLinks: links.filter(
			({ from, to }) => reachedNodes.has(from) && !reachedNodes.has(to),
		),
	};
}
