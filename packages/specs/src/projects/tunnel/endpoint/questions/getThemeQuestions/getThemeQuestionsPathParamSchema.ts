import { z } from "zod";

import { pathParamIdSchema } from "../../../../../specUtils/schemaValidator/id/pathParamIdSchema.ts";

export const getThemeQuestionsPathParamSchema = z.object({
	themeId: pathParamIdSchema("Theme ID"),
});
