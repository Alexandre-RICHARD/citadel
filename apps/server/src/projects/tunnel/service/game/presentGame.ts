import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";

import { replayGame } from "../../engine/replayGame.ts";
import { cheatAttemptRegistry } from "../../live/cheatAttemptRegistry.ts";
import { gameBroadcaster } from "../../live/gameBroadcaster.ts";
import { fromGameRowToGameBean } from "../../mapper/beanEntity/game/fromGameRowToGameBean.ts";
import { buildHostGameDto } from "../../projection/buildHostGameDto.ts";
import { getGameByIdQuery } from "../../query/game/getGameByIdQuery.ts";
import { loadGameAggregate } from "./loadGameAggregate.ts";

/**
 * Après chaque modification : recharge la partie, la diffuse à ses écrans abonnés (TV, téléphones, tablette) et
 * renvoie ce que voit le présentateur. Ainsi, tout se voit en direct, sans logique propre à chaque action
 */
export async function presentGame(gameId: number): Promise<HostGameDto> {
	const row = await getGameByIdQuery(gameId);
	if (row === null) throw new Error(`Game ${gameId} vanished while presented`);

	const aggregate = await loadGameAggregate(fromGameRowToGameBean(row));
	const state = replayGame(aggregate);
	gameBroadcaster.broadcast(aggregate, state);
	return buildHostGameDto(
		aggregate,
		state,
		new Date(),
		gameBroadcaster.countPlayerScreens(gameId),
		cheatAttemptRegistry.count(gameId),
	);
}
