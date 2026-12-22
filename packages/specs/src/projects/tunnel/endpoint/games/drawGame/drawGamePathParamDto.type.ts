import type { z } from "zod";

import type { drawGamePathParamSchema } from "./drawGamePathParamSchema.ts";

export type DrawGamePathParamDto = z.infer<typeof drawGamePathParamSchema>;
