import { z } from "zod";

import { boundedIntegerSchema } from "../../../../../specUtils/schemaValidator/number/boundedIntegerSchema.ts";
import { SqlIntegerBoundEnum } from "../../../../../specUtils/schemaValidator/number/sqlIntegerBound.enum.ts";
import { gameActionSchema } from "../../../schema/gameActionSchema.ts";

// lastSeq : le numéro du dernier événement que connaît l'écran ; s'il a changé depuis, l'action est refusée
export const playActionBodySchema = z.object({
	lastSeq: boundedIntegerSchema("Last seq", 0, SqlIntegerBoundEnum.MAX),
	action: gameActionSchema,
});
