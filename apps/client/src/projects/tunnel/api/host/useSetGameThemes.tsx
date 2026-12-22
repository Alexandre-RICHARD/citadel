import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";
import type { SetGameThemes } from "@citadel/specs/src/projects/tunnel/endpoint/games/setGameThemes/setGameThemesEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { createTemporaryId } from "../../../../common/api/mutation/createTemporaryId";
import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { getCachedHostGame } from "../cache/getCachedHostGame";
import { getCachedThemes } from "../cache/getCachedThemes";
import { updateCachedHostGame } from "../cache/updateCachedHostGame";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type Rollback = Pick<HostGameDto, "themes" | "drawnAt"> | null;

/**
 * La liste complète des thèmes de la partie, dans l'ordre du plateau. Changer les thèmes efface le tirage. La copie
 * optimiste reprend le thème de la banque déjà en cache ; la réponse du serveur la remplace
 */
export function useSetGameThemes(gameId: number) {
	return useOptimisticMutation<SetGameThemes, number[], Rollback>({
		mutationKey: tunnelQueryKeys.mutation("setGameThemes", gameId),
		actionLabel: "choisir les thèmes",
		buildRequest: (themeIds) => ({
			url: `${ApiPrefixEnum.TUNNEL}/games/:id/themes`,
			method: HttpMethodEnum.PUT,
			protected: true,
			pathParams: { id: gameId },
			body: { themeIds },
		}),
		getAffectedQueryKeys: () => [tunnelQueryKeys.hostGame(gameId)],
		getResyncQueryKeys: () => [],
		applyOptimistic: (queryClient, themeIds) => {
			const previous = getCachedHostGame(queryClient, gameId);
			const bank = getCachedThemes(queryClient) ?? [];
			updateCachedHostGame(queryClient, gameId, (game) => ({
				...game,
				drawnAt: null,
				themes: themeIds.flatMap((themeId) => {
					const source = bank.find(({ id }) => id === themeId);
					if (source === undefined) return [];
					const existing = game.themes.find(
						({ sourceThemeId }) => sourceThemeId === themeId,
					);
					return [
						{
							id: existing?.id ?? createTemporaryId(),
							sourceThemeId: themeId,
							name: source.name,
							icon: source.icon,
							color: source.color,
							questions: [],
							reserveCount: 0,
							availableCount:
								existing?.availableCount ??
								source.questionCountByDifficulty.reduce(
									(sum, count) => sum + count,
									0,
								),
							pot: 0,
							isCompleted: false,
						},
					];
				}),
			}));
			return previous
				? { themes: previous.themes, drawnAt: previous.drawnAt }
				: null;
		},
		revertOptimistic: (queryClient, _themeIds, previous) => {
			if (previous)
				updateCachedHostGame(queryClient, gameId, (game) => ({
					...game,
					...previous,
				}));
		},
		applyServerResponse: (queryClient, game) =>
			queryClient.setQueryData(tunnelQueryKeys.hostGame(gameId), game),
		errorReasons: tunnelErrorReasons,
	});
}
