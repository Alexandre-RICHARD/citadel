import type { z } from "zod";

import type { updateGameSettingsPathParamSchema } from "./updateGameSettingsPathParamSchema.ts";

export type UpdateGameSettingsPathParamDto = z.infer<
	typeof updateGameSettingsPathParamSchema
>;
