import type { z } from "zod";

import type { playActionBodySchema } from "./playActionBodySchema.ts";

export type PlayActionBodyDto = z.infer<typeof playActionBodySchema>;
