import type { z } from "zod";

import type { setGameThemesBodySchema } from "./setGameThemesBodySchema.ts";

export type SetGameThemesBodyDto = z.infer<typeof setGameThemesBodySchema>;
