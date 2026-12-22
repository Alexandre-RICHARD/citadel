import { z } from "zod";

import { recapTokenSchema } from "../../../schema/recapTokenSchema.ts";

export const getRecapPathParamSchema = z.object({
	token: recapTokenSchema("Token"),
});
