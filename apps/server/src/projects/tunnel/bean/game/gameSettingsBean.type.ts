import type { gameSettingsSchema } from "@citadel/specs/src/projects/tunnel/schema/gameSettingsSchema.ts";
import type { z } from "zod";

// Le nom et les options d'une partie, tels que les saisit le présentateur
export type GameSettingsBean = z.output<typeof gameSettingsSchema>;
