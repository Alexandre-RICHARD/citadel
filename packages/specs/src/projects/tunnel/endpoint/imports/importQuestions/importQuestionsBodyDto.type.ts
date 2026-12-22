import type { z } from "zod";

import type { importQuestionsBodySchema } from "./importQuestionsBodySchema.ts";

export type ImportQuestionsBodyDto = z.infer<typeof importQuestionsBodySchema>;
