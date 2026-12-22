import type { z } from "zod";

import type { updateQuestionBodySchema } from "./updateQuestionBodySchema.ts";

export type UpdateQuestionBodyDto = z.infer<typeof updateQuestionBodySchema>;
