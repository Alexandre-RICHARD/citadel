import type { z } from "zod";

import type { setTeamOrderPathParamSchema } from "./setTeamOrderPathParamSchema.ts";

export type SetTeamOrderPathParamDto = z.infer<
	typeof setTeamOrderPathParamSchema
>;
