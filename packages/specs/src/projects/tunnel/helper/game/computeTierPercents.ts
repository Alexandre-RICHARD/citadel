import { tierRules } from "./tierRules.ts";

// Les quatre paliers en pourcentage : P, P + pas, P + 2 × pas, 120, avec pas = (120 − P) / 3 arrondi à l'entier
// inférieur. 60 donne 60, 80, 100, 120 ; 65 donne 65, 83, 101, 120
export function computeTierPercents(firstTierPercent: number): number[] {
	const step = Math.floor(
		(tierRules.maxPercent - firstTierPercent) / (tierRules.count - 1),
	);
	return Array.from({ length: tierRules.count }, (_, index) =>
		index === tierRules.count - 1
			? tierRules.maxPercent
			: firstTierPercent + index * step,
	);
}
