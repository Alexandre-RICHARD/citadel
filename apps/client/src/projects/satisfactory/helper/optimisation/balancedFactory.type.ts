import type { SlowConveyor } from "./slowConveyor.type";
import type { SpeedLimit } from "./speedLimit.type";

export type BalancedFactory = {
	// En pourcentage, par machine
	speeds: Map<string, number>;
	limits: Map<string, SpeedLimit>;
	uncertainMachineIds: Set<string>;
	slowConveyors: SlowConveyor[];
};
