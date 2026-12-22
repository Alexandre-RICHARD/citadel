import type { z } from "zod";

import type { updateThemePathParamSchema } from "./updateThemePathParamSchema.ts";

export type UpdateThemePathParamDto = z.infer<
	typeof updateThemePathParamSchema
>;
