import { z } from "zod";

import { pathParamIdSchema } from "../../../../../specUtils/schemaValidator/id/pathParamIdSchema.ts";

export const createQuestionPathParamSchema = z.object({
	themeId: pathParamIdSchema("Theme ID"),
});
