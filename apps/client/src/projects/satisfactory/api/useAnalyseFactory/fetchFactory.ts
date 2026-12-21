import type { GetAllExtractors } from "@citadel/specs/src/projects/satisfactory/endpoint/getAllExtractorsEndpoint.interface";
import type { GetAllFactories } from "@citadel/specs/src/projects/satisfactory/endpoint/getAllFactoriesEndpoint.interface";
import type { GetBelts } from "@citadel/specs/src/projects/satisfactory/endpoint/getBeltsEndpoint.interface";
import type { GetConveyorAttachments } from "@citadel/specs/src/projects/satisfactory/endpoint/getConveyorAttachmentsEndpoint.interface";
import type { GetLifts } from "@citadel/specs/src/projects/satisfactory/endpoint/getLiftsEndpoint.interface";
import type { GetStorages } from "@citadel/specs/src/projects/satisfactory/endpoint/getStoragesEndpoint.interface";
import type { EndpointModel } from "@citadel/specs/src/specUtils/endpointModel.type";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import type { Factory } from "../../type/factory.type";
import { toConveyor } from "./toConveyor";
import { toProductionMachine } from "./toProductionMachine";

async function read<Spec extends EndpointModel>(
	url: Spec["request"]["url"],
): Promise<Spec["response"]> {
	return fetchHandler<Spec>(
		{ url, method: HttpMethodEnum.GET, protected: false },
		{ urlDomain: "http://localhost:8080" },
	);
}

export async function fetchFactory(): Promise<Factory> {
	const [extractors, factories, belts, lifts, attachments, storages] =
		await Promise.all([
			read<GetAllExtractors>("/getExtractor"),
			read<GetAllFactories>("/getFactory"),
			read<GetBelts>("/getBelts"),
			read<GetLifts>("/getLifts"),
			read<GetConveyorAttachments>("/getSplitterMerger"),
			read<GetStorages>("/getStorageInv"),
		]);

	return {
		machines: [...extractors.data, ...factories.data].map(toProductionMachine),
		conveyors: [...belts.data, ...lifts.data].map(toConveyor),
		attachmentIds: attachments.data.map(({ ID }) => ID),
		storageIds: storages.data.map(({ ID }) => ID),
	};
}
