import type { gameActionSchema } from "@citadel/specs/src/projects/tunnel/schema/gameActionSchema.ts";
import type { z } from "zod";

// Une action de jeu du présentateur, déjà validée
export type GameActionBean = z.output<typeof gameActionSchema>;
