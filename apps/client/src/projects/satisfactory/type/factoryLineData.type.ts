import type { InitialRawResource } from "./initialRawResource.type";

export type FactoryLineData = {
	rawResources: InitialRawResource[];
	// En MW
	totalPowerRequired: number;
	// En MJ par objet final
	totalEnergyRequired: number;
};
