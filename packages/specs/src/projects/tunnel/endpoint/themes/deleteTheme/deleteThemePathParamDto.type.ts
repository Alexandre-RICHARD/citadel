import type { z } from "zod";

import type { deleteThemePathParamSchema } from "./deleteThemePathParamSchema.ts";

export type DeleteThemePathParamDto = z.infer<
	typeof deleteThemePathParamSchema
>;
