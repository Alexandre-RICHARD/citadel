import type { z } from "zod";

import type { reportCheatAttemptPathParamSchema } from "./reportCheatAttemptPathParamSchema.ts";

export type ReportCheatAttemptPathParamDto = z.infer<
	typeof reportCheatAttemptPathParamSchema
>;
