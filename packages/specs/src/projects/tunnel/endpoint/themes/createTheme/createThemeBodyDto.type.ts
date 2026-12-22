import type { z } from "zod";

import type { createThemeBodySchema } from "./createThemeBodySchema.ts";

export type CreateThemeBodyDto = z.infer<typeof createThemeBodySchema>;
