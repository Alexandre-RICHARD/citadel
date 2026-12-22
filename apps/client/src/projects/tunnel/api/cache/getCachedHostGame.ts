import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";
import type { QueryClient } from "@tanstack/react-query";

import { tunnelQueryKeys } from "../tunnelQueryKeys";

export function getCachedHostGame(
	queryClient: QueryClient,
	gameId: number,
): HostGameDto | undefined {
	return queryClient.getQueryData<HostGameDto>(
		tunnelQueryKeys.hostGame(gameId),
	);
}
