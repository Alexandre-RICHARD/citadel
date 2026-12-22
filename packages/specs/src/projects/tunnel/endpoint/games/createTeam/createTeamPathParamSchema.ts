import { z } from "zod";

import { pathParamIdSchema } from "../../../../../specUtils/schemaValidator/id/pathParamIdSchema.ts";

export const createTeamPathParamSchema = z.object({
	id: pathParamIdSchema("ID"),
});
