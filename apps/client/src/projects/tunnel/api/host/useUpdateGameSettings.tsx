import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";
import type { UpdateGameSettingsBodyDto } from "@citadel/specs/src/projects/tunnel/endpoint/games/updateGameSettings/updateGameSettingsBodyDto.type";
import type { UpdateGameSettings } from "@citadel/specs/src/projects/tunnel/endpoint/games/updateGameSettings/updateGameSettingsEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";

import { useOptimisticMutation } from "../../../../common/api/mutation/useOptimisticMutation";
import { getCachedHostGame } from "../cache/getCachedHostGame";
import { updateCachedHostGame } from "../cache/updateCachedHostGame";
import { tunnelErrorReasons } from "../tunnelErrorReasons";
import { tunnelFieldLabels } from "../tunnelFieldLabels";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

type Rollback = Pick<HostGameDto, "name" | "settings"> | null;

// Changer le nombre de questions par thème ou l'exclusion efface le tirage : le serveur le fait, l'écran l'anticipe
function changesDraw(game: HostGameDto, body: UpdateGameSettingsBodyDto) {
	return (
		body.maxQuestionsPerTheme !== game.settings.maxQuestionsPerTheme ||
		body.excludeUsedQuestions !== game.settings.excludeUsedQuestions
	);
}

export function useUpdateGameSettings(gameId: number) {
	return useOptimisticMutation<
		UpdateGameSettings,
		UpdateGameSettingsBodyDto,
		Rollback
	>({
		mutationKey: tunnelQueryKeys.mutation("updateGameSettings", gameId),
		actionLabel: "modifier la partie",
		buildRequest: (body) => ({
			url: `${ApiPrefixEnum.TUNNEL}/games/:id`,
			method: HttpMethodEnum.PUT,
			protected: true,
			pathParams: { id: gameId },
			body,
		}),
		getAffectedQueryKeys: () => [tunnelQueryKeys.hostGame(gameId)],
		getResyncQueryKeys: () => [],
		applyOptimistic: (queryClient, { name, ...settings }) => {
			const previous = getCachedHostGame(queryClient, gameId);
			updateCachedHostGame(queryClient, gameId, (game) => ({
				...game,
				name,
				settings,
				...(changesDraw(game, { name, ...settings }) && {
					drawnAt: null,
					themes: game.themes.map((theme) => ({
						...theme,
						questions: [],
						reserveCount: 0,
					})),
				}),
			}));
			return previous
				? { name: previous.name, settings: previous.settings }
				: null;
		},
		revertOptimistic: (queryClient, _body, previous) => {
			if (previous)
				updateCachedHostGame(queryClient, gameId, (game) => ({
					...game,
					...previous,
				}));
		},
		applyServerResponse: (queryClient, game) =>
			queryClient.setQueryData(tunnelQueryKeys.hostGame(gameId), game),
		errorReasons: tunnelErrorReasons,
		fieldLabels: tunnelFieldLabels,
	});
}
