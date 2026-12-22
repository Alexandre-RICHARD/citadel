import type { z } from "zod";

import type { deleteQuestionPathParamSchema } from "./deleteQuestionPathParamSchema.ts";

export type DeleteQuestionPathParamDto = z.infer<
	typeof deleteQuestionPathParamSchema
>;
