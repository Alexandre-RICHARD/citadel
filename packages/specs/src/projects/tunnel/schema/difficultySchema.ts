import { z } from "zod";

import { DifficultyEnum } from "../enum/difficulty.enum.ts";

export function difficultySchema(label: string) {
	return z.enum(DifficultyEnum, {
		message: `${label} should be 1, 2, 3 or 4`,
	});
}
