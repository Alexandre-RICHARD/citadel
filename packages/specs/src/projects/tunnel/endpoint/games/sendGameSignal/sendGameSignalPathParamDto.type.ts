import type { z } from "zod";

import type { sendGameSignalPathParamSchema } from "./sendGameSignalPathParamSchema.ts";

export type SendGameSignalPathParamDto = z.infer<
	typeof sendGameSignalPathParamSchema
>;
