import type { GetRecap } from "@citadel/specs/src/projects/tunnel/endpoint/recap/getRecap/getRecapEndpoint.interface.ts";
import { HttpStatutCodeSuccessEnum } from "@citadel/specs/src/specUtils/httpStatutCodeSuccess.enum.ts";

import { asyncRequestHandler } from "../../../common/routing/asyncRequestHandler.ts";
import { recapService } from "../service/recapService.ts";

export const recapController = {
	get: asyncRequestHandler<GetRecap>(async (request, response) =>
		response
			.status(HttpStatutCodeSuccessEnum.SUCCESS)
			.json(await recapService.getRecap(request.params.token)),
	),
};
