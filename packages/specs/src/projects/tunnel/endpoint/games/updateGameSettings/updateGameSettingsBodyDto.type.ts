import type { z } from "zod";

import type { updateGameSettingsBodySchema } from "./updateGameSettingsBodySchema.ts";

export type UpdateGameSettingsBodyDto = z.infer<
	typeof updateGameSettingsBodySchema
>;
