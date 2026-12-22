import type { z } from "zod";

import type { updateThemeBodySchema } from "./updateThemeBodySchema.ts";

export type UpdateThemeBodyDto = z.infer<typeof updateThemeBodySchema>;
