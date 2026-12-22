import type { z } from "zod";

import type { randomizeTeamsBodySchema } from "./randomizeTeamsBodySchema.ts";

export type RandomizeTeamsBodyDto = z.infer<typeof randomizeTeamsBodySchema>;
