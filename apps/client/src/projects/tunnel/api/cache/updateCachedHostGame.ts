import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";
import type { QueryClient } from "@tanstack/react-query";

import { updateCachedQueryData } from "../../../../common/api/cache/updateCachedQueryData";
import { tunnelQueryKeys } from "../tunnelQueryKeys";

export function updateCachedHostGame(
	queryClient: QueryClient,
	gameId: number,
	update: (game: HostGameDto) => HostGameDto,
): void {
	updateCachedQueryData(queryClient, tunnelQueryKeys.hostGame(gameId), update);
}
