import { z } from "zod";

import { booleanSchema } from "../../../specUtils/schemaValidator/boolean/booleanSchema.ts";
import { boundedIntegerSchema } from "../../../specUtils/schemaValidator/number/boundedIntegerSchema.ts";
import { requiredStringSchema } from "../../../specUtils/schemaValidator/string/requiredStringSchema.ts";
import { SqlColumnMaxLengthEnum } from "../../../specUtils/schemaValidator/string/sqlColumnMaxLength.enum.ts";
import { gameLimits } from "../helper/game/gameLimits.ts";

// Le nom et les options d'une partie, modifiables tant qu'elle est en brouillon
export const gameSettingsSchema = z.object({
	name: requiredStringSchema("Name", SqlColumnMaxLengthEnum.VARCHAR_100),
	timerEnabled: booleanSchema("Timer enabled"),
	maxQuestionsPerTheme: boundedIntegerSchema(
		"Max questions per theme",
		1,
		gameLimits.maxQuestionsPerTheme,
	),
	excludeUsedQuestions: booleanSchema("Exclude used questions"),
	isTest: booleanSchema("Is test"),
	firstTierPercent: boundedIntegerSchema(
		"First tier percent",
		gameLimits.minFirstTierPercent,
		gameLimits.maxFirstTierPercent,
	),
});
