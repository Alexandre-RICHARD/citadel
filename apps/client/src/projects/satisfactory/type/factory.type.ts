import type { Conveyor } from "./conveyor.type";
import type { ProductionMachine } from "./productionMachine.type";

export type Factory = {
	machines: ProductionMachine[];
	conveyors: Conveyor[];
	attachmentIds: string[];
	storageIds: string[];
};
