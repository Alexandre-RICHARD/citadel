import { z } from "zod";

import { bodyIdListSchema } from "../../../../../specUtils/schemaValidator/id/bodyIdListSchema.ts";
import { gameLimits } from "../../../helper/game/gameLimits.ts";

// La liste complète des thèmes de la partie, dans l'ordre du plateau : elle remplace la précédente et efface le tirage
export const setGameThemesBodySchema = z.object({
	themeIds: bodyIdListSchema("Theme IDs").max(gameLimits.maxThemes, {
		message: `Theme IDs should contain at most ${gameLimits.maxThemes} ids`,
	}),
});
