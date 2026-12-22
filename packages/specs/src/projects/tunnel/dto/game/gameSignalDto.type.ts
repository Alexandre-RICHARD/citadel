import type { z } from "zod";

import type { gameSignalSchema } from "../../schema/gameSignalSchema.ts";

// Le message éphémère tel que le relaie le flux SSE (message « signal »), sans rien y ajouter
export type GameSignalDto = z.infer<typeof gameSignalSchema>;
