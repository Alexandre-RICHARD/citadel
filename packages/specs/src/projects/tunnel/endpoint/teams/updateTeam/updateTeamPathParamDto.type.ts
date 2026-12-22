import type { z } from "zod";

import type { updateTeamPathParamSchema } from "./updateTeamPathParamSchema.ts";

export type UpdateTeamPathParamDto = z.infer<typeof updateTeamPathParamSchema>;
