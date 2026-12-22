import { z } from "zod";

import { gameCodeSchema } from "../../../schema/gameCodeSchema.ts";

export const reportCheatAttemptPathParamSchema = z.object({
	code: gameCodeSchema("Code"),
});
