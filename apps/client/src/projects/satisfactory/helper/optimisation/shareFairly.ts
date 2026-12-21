import { sum } from "@citadel/common/src/universal/number/sum";

import { computeMaxFlow } from "./computeMaxFlow";
import type { FlowLink } from "./flowLink.type";

const TOLERANCE = 1e-6;
const SEARCH_STEPS = 40;

// Ce que reçoit chaque preneur quand il n'y en a pas pour tout le monde : comme les répartiteurs du jeu, à parts égales, et
// ce qu'un preneur n'utilise pas ou ne peut pas recevoir va aux autres
export function shareFairly(
	links: readonly FlowLink[],
	supplies: ReadonlyMap<string, number>,
	wanted: ReadonlyMap<string, number>,
): Map<string, number> {
	function canServe(shares: ReadonlyMap<string, number>): boolean {
		return (
			computeMaxFlow(links, supplies, shares).total >=
			sum([...shares.values()]) - TOLERANCE
		);
	}
	const totalSupply = sum([...supplies.values()]);
	const limits = new Map(
		[...wanted].map(([node, amount]) => [node, Math.min(amount, totalSupply)]),
	);
	if (canServe(limits)) return limits;

	const shares = new Map([...limits.keys()].map((node) => [node, 0]));
	let growingNodes = [...limits.keys()];

	function getSharesAt(level: number): Map<string, number> {
		const raised = new Map(shares);
		for (const node of growingNodes)
			raised.set(node, Math.min(limits.get(node) ?? 0, level));
		return raised;
	}

	while (growingNodes.length > 0) {
		let low = Math.max(...growingNodes.map((node) => shares.get(node) ?? 0));
		let high = totalSupply;
		for (let step = 0; step < SEARCH_STEPS; step += 1) {
			const middle = (low + high) / 2;
			if (canServe(getSharesAt(middle))) low = middle;
			else high = middle;
		}
		for (const [node, share] of getSharesAt(low)) shares.set(node, share);

		const stillGrowingNodes = growingNodes.filter((node) => {
			const share = shares.get(node) ?? 0;
			const next = share + TOLERANCE * 100;
			return (
				next < (limits.get(node) ?? 0) &&
				canServe(new Map(shares).set(node, next))
			);
		});
		if (stillGrowingNodes.length === growingNodes.length) break;
		growingNodes = stillGrowingNodes;
	}
	return shares;
}
