import type { z } from "zod";

import type { createQuestionBodySchema } from "./createQuestionBodySchema.ts";

export type CreateQuestionBodyDto = z.infer<typeof createQuestionBodySchema>;
