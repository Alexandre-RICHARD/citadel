import type { z } from "zod";

import type { sendGameSignalBodySchema } from "./sendGameSignalBodySchema.ts";

export type SendGameSignalBodyDto = z.infer<typeof sendGameSignalBodySchema>;
