import { z } from "zod";

import { pathParamIdSchema } from "../../../../../specUtils/schemaValidator/id/pathParamIdSchema.ts";

export const getHostGamePathParamSchema = z.object({
	id: pathParamIdSchema("ID"),
});
