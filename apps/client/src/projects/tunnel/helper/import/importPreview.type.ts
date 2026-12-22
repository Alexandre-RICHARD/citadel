import type { importQuestionsBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/imports/importQuestions/importQuestionsBodySchema";
import type { z } from "zod";

import type { ImportPreviewTheme } from "./importPreviewTheme.type";

// Ce que l'aperçu montre avant l'envoi. body : le corps à envoyer, null tant qu'il reste une erreur
export type ImportPreview = {
	body: z.output<typeof importQuestionsBodySchema> | null;
	themes: ImportPreviewTheme[];
	questionCount: number;
	// Une phrase par erreur, située dans le fichier : « Bloc 1 (thème 12), question 3 : la réponse manque. »
	errors: string[];
};
