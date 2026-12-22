import { z } from "zod";

import { nullableStringSchema } from "../../../specUtils/schemaValidator/string/nullableStringSchema.ts";
import { requiredStringSchema } from "../../../specUtils/schemaValidator/string/requiredStringSchema.ts";
import { SqlColumnMaxLengthEnum } from "../../../specUtils/schemaValidator/string/sqlColumnMaxLength.enum.ts";
import { difficultySchema } from "./difficultySchema.ts";

// Ce qui se saisit d'une question, à sa création comme à sa modification. L'explication est du Markdown
export const questionFieldsSchema = z.object({
	difficulty: difficultySchema("Difficulty"),
	statement: requiredStringSchema(
		"Statement",
		SqlColumnMaxLengthEnum.VARCHAR_1000,
	),
	answer: requiredStringSchema("Answer", SqlColumnMaxLengthEnum.VARCHAR_255),
	explanation: nullableStringSchema("Explanation", SqlColumnMaxLengthEnum.TEXT),
	hostNote: nullableStringSchema(
		"Host note",
		SqlColumnMaxLengthEnum.VARCHAR_1000,
	),
});
