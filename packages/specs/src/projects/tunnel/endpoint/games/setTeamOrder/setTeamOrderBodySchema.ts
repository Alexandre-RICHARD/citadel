import { z } from "zod";

import { bodyIdListSchema } from "../../../../../specUtils/schemaValidator/id/bodyIdListSchema.ts";

// Toutes les équipes de la partie, dans leur ordre de passage
export const setTeamOrderBodySchema = z.object({
	teamIds: bodyIdListSchema("Team IDs"),
});
