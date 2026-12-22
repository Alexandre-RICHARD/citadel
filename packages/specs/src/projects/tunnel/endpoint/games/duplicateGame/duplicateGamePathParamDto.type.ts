import type { z } from "zod";

import type { duplicateGamePathParamSchema } from "./duplicateGamePathParamSchema.ts";

export type DuplicateGamePathParamDto = z.infer<
	typeof duplicateGamePathParamSchema
>;
