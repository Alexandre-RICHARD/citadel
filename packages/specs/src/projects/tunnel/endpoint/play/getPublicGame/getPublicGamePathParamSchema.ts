import { z } from "zod";

import { gameCodeSchema } from "../../../schema/gameCodeSchema.ts";

export const getPublicGamePathParamSchema = z.object({
	code: gameCodeSchema("Code"),
});
