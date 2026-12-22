import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import type { PublicGameDto } from "@citadel/specs/src/projects/tunnel/dto/public/publicGameDto.type.ts";
import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";

import { runInTransaction } from "../../../common/database/runInTransaction.ts";
import { ConflictError } from "../../../error/ConflictError.ts";
import { NotFoundError } from "../../../error/NotFoundError.ts";
import type { GameActionBean } from "../bean/game/gameActionBean.type.ts";
import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import { decideAction } from "../engine/decideAction.ts";
import { replayGame } from "../engine/replayGame.ts";
import { runExclusivePerGame } from "../live/runExclusivePerGame.ts";
import { fromGameRowToGameBean } from "../mapper/beanEntity/game/fromGameRowToGameBean.ts";
import { buildPublicGameDto } from "../projection/buildPublicGameDto.ts";
import { insertGameEventQuery } from "../query/event/insertGameEventQuery.ts";
import { markGameEventUndoneQuery } from "../query/event/markGameEventUndoneQuery.ts";
import { getGameByIdQuery } from "../query/game/getGameByIdQuery.ts";
import { getGameIdByCodeQuery } from "../query/game/getGameIdByCodeQuery.ts";
import { updateGameStatusQuery } from "../query/game/updateGameStatusQuery.ts";
import { loadGameAggregate } from "./game/loadGameAggregate.ts";
import { presentGame } from "./game/presentGame.ts";
import { requireOwnedGame } from "./game/requireOwnedGame.ts";

// Le journal tel qu'il sera une fois l'événement ajouté, pour connaître le statut qui en découle avant d'écrire
function withEvent(
	aggregate: GameAggregateBean,
	event: ReturnType<typeof decideAction>,
	now: Date,
): GameAggregateBean {
	const events = aggregate.events.map((existing) =>
		event.type === GameEventTypeEnum.ACTION_UNDONE &&
		existing.seq === event.payload.targetSeq
			? { ...existing, undoneAt: now }
			: existing,
	);
	const seq = (aggregate.events.at(-1)?.seq ?? 0) + 1;
	return {
		...aggregate,
		events: [...events, { ...event, seq, createdAt: now, undoneAt: null }],
	};
}

function gameNotFound(): NotFoundError {
	return new NotFoundError(TunnelErrorCodeEnum.GAME_NOT_FOUND, "No such game");
}

class PlayService {
	/**
	 * Une action de jeu du présentateur. Pas d'écriture optimiste ici : le serveur refuse l'action si le journal a
	 * bougé depuis ce que l'écran connaît (lastSeq), puis l'ajoute et diffuse le nouvel état à tous les écrans
	 */
	async playAction(
		userId: number,
		gameId: number,
		lastSeq: number,
		action: GameActionBean,
	): Promise<HostGameDto> {
		await runExclusivePerGame(gameId, async () => {
			const aggregate = await loadGameAggregate(
				await requireOwnedGame(userId, gameId),
			);
			const currentSeq = aggregate.events.at(-1)?.seq ?? 0;
			if (lastSeq !== currentSeq)
				throw new ConflictError(
					TunnelErrorCodeEnum.STALE_GAME_STATE,
					`The screen knows event ${lastSeq}, the game is at ${currentSeq}`,
				);

			const now = new Date();
			const state = replayGame(aggregate);
			const event = decideAction(aggregate, state, action, now);
			const nextStatus = replayGame(withEvent(aggregate, event, now)).status;

			await runInTransaction("Failed to play action", async (transaction) => {
				if (event.type === GameEventTypeEnum.ACTION_UNDONE)
					await markGameEventUndoneQuery(
						gameId,
						event.payload.targetSeq,
						now,
						transaction,
					);
				await insertGameEventQuery(
					gameId,
					currentSeq + 1,
					event,
					now,
					transaction,
				);
				if (nextStatus !== state.status)
					await updateGameStatusQuery(gameId, nextStatus, transaction);
			});
		});
		return presentGame(gameId);
	}

	// Pour l'écran joueurs : par le code seul, sans compte
	async getPublicGame(code: string): Promise<PublicGameDto> {
		const gameId = await this.requireGameIdByCode(code);
		const row = await getGameByIdQuery(gameId);
		if (row === null) throw gameNotFound();

		const aggregate = await loadGameAggregate(fromGameRowToGameBean(row));
		return buildPublicGameDto(aggregate, replayGame(aggregate), new Date());
	}

	async requireGameIdByCode(code: string): Promise<number> {
		const gameId = await getGameIdByCodeQuery(code);
		if (gameId === null) throw gameNotFound();
		return gameId;
	}
}

export const playService = new PlayService();
