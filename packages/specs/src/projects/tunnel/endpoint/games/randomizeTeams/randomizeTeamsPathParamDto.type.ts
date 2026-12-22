import type { z } from "zod";

import type { randomizeTeamsPathParamSchema } from "./randomizeTeamsPathParamSchema.ts";

export type RandomizeTeamsPathParamDto = z.infer<
	typeof randomizeTeamsPathParamSchema
>;
