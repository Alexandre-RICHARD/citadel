import type { teamFieldsSchema } from "@citadel/specs/src/projects/tunnel/schema/teamFieldsSchema.ts";
import type { z } from "zod";

export type TeamFieldsBean = z.output<typeof teamFieldsSchema>;
