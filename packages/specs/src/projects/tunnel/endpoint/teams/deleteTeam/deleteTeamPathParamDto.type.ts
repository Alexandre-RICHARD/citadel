import type { z } from "zod";

import type { deleteTeamPathParamSchema } from "./deleteTeamPathParamSchema.ts";

export type DeleteTeamPathParamDto = z.infer<typeof deleteTeamPathParamSchema>;
