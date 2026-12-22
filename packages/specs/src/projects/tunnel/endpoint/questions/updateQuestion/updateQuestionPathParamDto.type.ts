import type { z } from "zod";

import type { updateQuestionPathParamSchema } from "./updateQuestionPathParamSchema.ts";

export type UpdateQuestionPathParamDto = z.infer<
	typeof updateQuestionPathParamSchema
>;
