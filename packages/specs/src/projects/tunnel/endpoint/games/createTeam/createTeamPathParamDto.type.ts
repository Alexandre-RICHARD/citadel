import type { z } from "zod";

import type { createTeamPathParamSchema } from "./createTeamPathParamSchema.ts";

export type CreateTeamPathParamDto = z.infer<typeof createTeamPathParamSchema>;
