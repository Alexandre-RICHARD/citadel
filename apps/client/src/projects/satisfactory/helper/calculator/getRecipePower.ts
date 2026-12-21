import type { Recipe } from "../../type/recipe.type";

type Args = {
	recipe: Recipe;
	// En %, 100 étant la cadence de base
	overclocking: number;
};

// Le jeu fait croître la consommation plus vite que la cadence : puissance de base × cadence ^ 1,321928
export function getRecipePower({ recipe, overclocking }: Args) {
	const cycleDuration = recipe.initCycleDuration / (overclocking / 100);
	const requiredPower =
		recipe.craftBuildings.defaultPowerConsumption *
		(overclocking / 100) ** 1.321928;

	return {
		cycleDuration,
		// En MW, pour une machine
		requiredPower,
		// En MJ, pour un cycle
		requiredEnergy: requiredPower * cycleDuration,
	};
}
