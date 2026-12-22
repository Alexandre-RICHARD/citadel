import { z } from "zod";

import { pathParamIdSchema } from "../../../../../specUtils/schemaValidator/id/pathParamIdSchema.ts";

export const drawGamePathParamSchema = z.object({
	id: pathParamIdSchema("ID"),
});
