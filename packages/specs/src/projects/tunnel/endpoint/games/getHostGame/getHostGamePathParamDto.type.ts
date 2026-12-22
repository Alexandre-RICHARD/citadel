import type { z } from "zod";

import type { getHostGamePathParamSchema } from "./getHostGamePathParamSchema.ts";

export type GetHostGamePathParamDto = z.infer<
	typeof getHostGamePathParamSchema
>;
