import { z } from "zod";

import { ValidationIssueCodeEnum } from "../../../../../specUtils/error/validationIssueCode.enum.ts";
import { bodyIdSchema } from "../../../../../specUtils/schemaValidator/id/bodyIdSchema.ts";
import { nullableStringSchema } from "../../../../../specUtils/schemaValidator/string/nullableStringSchema.ts";
import { requiredStringSchema } from "../../../../../specUtils/schemaValidator/string/requiredStringSchema.ts";
import { SqlColumnMaxLengthEnum } from "../../../../../specUtils/schemaValidator/string/sqlColumnMaxLength.enum.ts";
import { difficultySchema } from "../../../schema/difficultySchema.ts";

const MAX_QUESTIONS_PER_IMPORT = 2000;

/**
 * Le fichier d'import, tel qu'une IA le produit (docs/tunnel/tunnel.md) : les questions sont rattachées à un thème
 * existant par son identifiant, jamais par son nom. Les champs que l'export ajoute (nom du thème, id et `used` des
 * questions) sont ignorés : l'import ne modifie jamais une question existante
 */
export const importQuestionsBodySchema = z
	.object({
		format: z.literal("le-tunnel", {
			message: 'Format should be "le-tunnel"',
		}),
		version: z.literal(1, { message: "Version should be 1" }),
		themes: z
			.array(
				z.object({
					theme_id: bodyIdSchema("Theme ID"),
					questions: z
						.array(
							z.object({
								difficulty: difficultySchema("Difficulty"),
								statement: requiredStringSchema(
									"Statement",
									SqlColumnMaxLengthEnum.VARCHAR_1000,
								),
								answer: requiredStringSchema(
									"Answer",
									SqlColumnMaxLengthEnum.VARCHAR_255,
								),
								explanation: nullableStringSchema(
									"Explanation",
									SqlColumnMaxLengthEnum.TEXT,
								)
									.optional()
									.transform((value) => value ?? null),
							}),
							{ message: "Questions should be a list" },
						)
						.min(1, { message: "Questions should contain at least 1 item" }),
				}),
				{ message: "Themes should be a list" },
			)
			.min(1, { message: "Themes should contain at least 1 item" }),
	})
	.refine(
		(file) =>
			file.themes.reduce((total, theme) => total + theme.questions.length, 0) <=
			MAX_QUESTIONS_PER_IMPORT,
		{
			message: `An import should contain at most ${MAX_QUESTIONS_PER_IMPORT} questions`,
			params: {
				code: ValidationIssueCodeEnum.TOO_BIG,
				limit: MAX_QUESTIONS_PER_IMPORT,
			},
		},
	);
