import type { z } from "zod";

import type { setGameThemesPathParamSchema } from "./setGameThemesPathParamSchema.ts";

export type SetGameThemesPathParamDto = z.infer<
	typeof setGameThemesPathParamSchema
>;
