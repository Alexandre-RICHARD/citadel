import type { z } from "zod";

import type { getRecapPathParamSchema } from "./getRecapPathParamSchema.ts";

export type GetRecapPathParamDto = z.infer<typeof getRecapPathParamSchema>;
