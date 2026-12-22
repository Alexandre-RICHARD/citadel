import type { z } from "zod";

import type { getThemeQuestionsPathParamSchema } from "./getThemeQuestionsPathParamSchema.ts";

export type GetThemeQuestionsPathParamDto = z.infer<
	typeof getThemeQuestionsPathParamSchema
>;
