import type { z } from "zod";

import type { startGamePathParamSchema } from "./startGamePathParamSchema.ts";

export type StartGamePathParamDto = z.infer<typeof startGamePathParamSchema>;
