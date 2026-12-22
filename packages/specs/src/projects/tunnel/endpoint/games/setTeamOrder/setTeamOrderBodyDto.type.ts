import type { z } from "zod";

import type { setTeamOrderBodySchema } from "./setTeamOrderBodySchema.ts";

export type SetTeamOrderBodyDto = z.infer<typeof setTeamOrderBodySchema>;
