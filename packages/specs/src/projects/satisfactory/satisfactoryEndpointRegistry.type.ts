import type { GetAllExtractors } from "./endpoint/getAllExtractorsEndpoint.interface.ts";
import type { GetAllFactories } from "./endpoint/getAllFactoriesEndpoint.interface.ts";
import type { GetAllGenerators } from "./endpoint/getAllGeneratorsEndpoint.interface.ts";
import type { GetBelts } from "./endpoint/getBeltsEndpoint.interface.ts";
import type { GetConveyorAttachments } from "./endpoint/getConveyorAttachmentsEndpoint.interface.ts";
import type { GetCreatures } from "./endpoint/getCreaturesEndpoint.interface.ts";
import type { GetDropPods } from "./endpoint/getDropPodsEndpoint.interface.ts";
import type { GetExplorationSink } from "./endpoint/getExplorationSinkEndpoint.interface.ts";
import type { GetItemPickups } from "./endpoint/getItemPickupsEndpoint.interface.ts";
import type { GetLifts } from "./endpoint/getLiftsEndpoint.interface.ts";
import type { GetPlayers } from "./endpoint/getPlayersEndpoint.interface.ts";
import type { GetResourceSink } from "./endpoint/getResourceSinkEndpoint.interface.ts";
import type { GetStorages } from "./endpoint/getStoragesEndpoint.interface.ts";
import type { GetUnlockItems } from "./endpoint/getUnlockItemsEndpoint.interface.ts";

export type SatisfactoryEndpointRegistry =
	| GetAllExtractors
	| GetAllFactories
	| GetAllGenerators
	| GetBelts
	| GetConveyorAttachments
	| GetCreatures
	| GetDropPods
	| GetExplorationSink
	| GetItemPickups
	| GetLifts
	| GetPlayers
	| GetResourceSink
	| GetStorages
	| GetUnlockItems;
