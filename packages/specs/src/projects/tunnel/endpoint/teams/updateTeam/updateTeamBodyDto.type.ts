import type { z } from "zod";

import type { updateTeamBodySchema } from "./updateTeamBodySchema.ts";

export type UpdateTeamBodyDto = z.infer<typeof updateTeamBodySchema>;
