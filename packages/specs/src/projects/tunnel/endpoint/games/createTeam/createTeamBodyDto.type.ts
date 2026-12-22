import type { z } from "zod";

import type { createTeamBodySchema } from "./createTeamBodySchema.ts";

export type CreateTeamBodyDto = z.infer<typeof createTeamBodySchema>;
