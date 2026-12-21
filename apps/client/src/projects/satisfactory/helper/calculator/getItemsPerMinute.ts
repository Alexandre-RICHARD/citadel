import { roundNumber } from "@citadel/common/src/universal/number/roundNumber";

type Args = {
	cycleDuration: number;
	cycleItemCount: number;
};

// Ce qu'une machine produit ou consomme par minute, d'après sa durée de cycle en secondes
export function getItemsPerMinute({
	cycleDuration,
	cycleItemCount,
}: Args): number {
	return roundNumber((60 / cycleDuration) * cycleItemCount, 2);
}
