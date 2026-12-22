import type { z } from "zod";

import type { getPublicGamePathParamSchema } from "./getPublicGamePathParamSchema.ts";

export type GetPublicGamePathParamDto = z.infer<
	typeof getPublicGamePathParamSchema
>;
