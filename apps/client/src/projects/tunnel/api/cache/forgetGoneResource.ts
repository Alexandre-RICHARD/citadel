import { removeById } from "@citadel/common/src/universal/array/removeById";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum";
import type { QueryClient } from "@tanstack/react-query";

import type { ApiError } from "../../../../common/api/error/ApiError";
import { forgetTheme } from "./forgetTheme";
import { updateCachedQuestions } from "./updateCachedQuestions";

// Éléments visés par la mutation : le code du 404 dit lequel a disparu
type Ids = { themeId: number; questionId?: number };

/**
 * 404 métier : la ressource a été supprimée ailleurs (autre onglet, autre appareil). On la retire au lieu d'annuler la
 * mise à jour optimiste. Les compteurs du thème se corrigent à la resynchronisation qui suit la mutation
 */
export function forgetGoneResource(
	queryClient: QueryClient,
	error: ApiError,
	{ themeId, questionId }: Ids,
): void {
	switch (error.code) {
		case TunnelErrorCodeEnum.THEME_NOT_FOUND:
			forgetTheme(queryClient, themeId);
			break;
		case TunnelErrorCodeEnum.QUESTION_NOT_FOUND:
			if (questionId !== undefined)
				updateCachedQuestions(queryClient, themeId, (questions) =>
					removeById(questions, questionId),
				);
			break;
		default:
	}
}
