import type { z } from "zod";

import type { playActionPathParamSchema } from "./playActionPathParamSchema.ts";

export type PlayActionPathParamDto = z.infer<typeof playActionPathParamSchema>;
