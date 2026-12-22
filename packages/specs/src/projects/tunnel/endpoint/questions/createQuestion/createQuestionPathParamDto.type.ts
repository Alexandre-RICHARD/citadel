import type { z } from "zod";

import type { createQuestionPathParamSchema } from "./createQuestionPathParamSchema.ts";

export type CreateQuestionPathParamDto = z.infer<
	typeof createQuestionPathParamSchema
>;
