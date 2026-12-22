import type { GameSignalDto } from "@citadel/specs/src/projects/tunnel/dto/game/gameSignalDto.type.ts";
import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type.ts";
import type { PublicGameDto } from "@citadel/specs/src/projects/tunnel/dto/public/publicGameDto.type.ts";
import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits.ts";

import { runInTransaction } from "../../../common/database/runInTransaction.ts";
import { ConflictError } from "../../../error/ConflictError.ts";
import { NotFoundError } from "../../../error/NotFoundError.ts";
import { ServiceUnavailableError } from "../../../error/ServiceUnavailableError.ts";
import type { GameActionBean } from "../bean/game/gameActionBean.type.ts";
import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import type { PlayerClientBean } from "../bean/play/playerClientBean.type.ts";
import { decideAction } from "../engine/decideAction.ts";
import { findStoredStatus } from "../engine/findStoredStatus.ts";
import { replayGame } from "../engine/replayGame.ts";
import { cheatAttemptRegistry } from "../live/cheatAttemptRegistry.ts";
import { gameBroadcaster } from "../live/gameBroadcaster.ts";
import { joinGuard } from "../live/joinGuard.ts";
import { runExclusivePerGame } from "../live/runExclusivePerGame.ts";
import { fromGameRowToGameBean } from "../mapper/beanEntity/game/fromGameRowToGameBean.ts";
import { buildPublicGameDto } from "../projection/buildPublicGameDto.ts";
import { insertGameEventQuery } from "../query/event/insertGameEventQuery.ts";
import { markGameEventUndoneQuery } from "../query/event/markGameEventUndoneQuery.ts";
import { getGameByIdQuery } from "../query/game/getGameByIdQuery.ts";
import { getGameIdByCodeQuery } from "../query/game/getGameIdByCodeQuery.ts";
import { updateGameStatusQuery } from "../query/game/updateGameStatusQuery.ts";
import { anonymizeGameMembersQuery } from "../query/team/anonymizeGameMembersQuery.ts";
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

// Une place se libère quand un écran se ferme : l'écran refusé réessaie quelques secondes plus tard
const ROOM_FULL_RETRY_MS = 5000;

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
			const nextStatus = findStoredStatus(
				replayGame(withEvent(aggregate, event, now)),
			);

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
				if (nextStatus !== findStoredStatus(state))
					await updateGameStatusQuery(gameId, nextStatus, transaction);
				if (event.type === GameEventTypeEnum.GAME_CLOSED)
					await anonymizeGameMembersQuery(gameId, transaction);
			});
		});
		const game = await presentGame(gameId);
		// Clôturée, la partie ne se regarde plus avec son code : les écrans joueurs sont prévenus et fermés
		if (game.status === GameStatusEnum.CLOSED)
			gameBroadcaster.closePlayerScreens(gameId);
		return game;
	}

	// Un message éphémère du présentateur (bouton touché, thème survolé, fenêtre ouverte) : relayé, jamais enregistré
	async sendSignal(
		userId: number,
		gameId: number,
		signal: GameSignalDto,
	): Promise<void> {
		await requireOwnedGame(userId, gameId);
		gameBroadcaster.relaySignal(gameId, signal);
	}

	// Pour l'écran joueurs : par le code seul, sans compte
	async getPublicGame(
		code: string,
		client: PlayerClientBean,
	): Promise<PublicGameDto> {
		const gameId = await this.admitPlayer(code, client);
		const row = await getGameByIdQuery(gameId);
		if (row === null) throw gameNotFound();

		const aggregate = await loadGameAggregate(fromGameRowToGameBean(row));
		return buildPublicGameDto(aggregate, replayGame(aggregate), new Date());
	}

	// Une page interdite ouverte par un joueur : le « i » du présentateur rougit
	async reportCheatAttempt(
		code: string,
		client: PlayerClientBean,
	): Promise<void> {
		const gameId = await this.admitPlayer(code, client);
		cheatAttemptRegistry.record(gameId);
		await presentGame(gameId);
	}

	/**
	 * La partie d'un code, pour un appareil joueur. Un appareil qui l'a déjà rejointe passe toujours ; sinon, un
	 * appareil bloqué pour trop de codes erronés est refusé (429), même avec le bon code, et un code erroné compte
	 * contre lui. Enfin, au-delà de vingt appareils, la salle est pleine (503) : l'écran réessaiera
	 */
	async admitPlayer(code: string, client: PlayerClientBean): Promise<number> {
		const gameId = await getGameIdByCodeQuery(code);
		const now = Date.now();
		if (gameId === null || !joinGuard.hasJoined(client.deviceKey, gameId)) {
			joinGuard.assertNotBlocked(client.deviceKey, client.ip, now);
			if (gameId === null) {
				joinGuard.recordFailure(client.deviceKey, client.ip, now);
				throw gameNotFound();
			}
		}
		if (
			!gameBroadcaster.hasPlayerDevice(gameId, client.deviceKey) &&
			gameBroadcaster.countPlayerDevices(gameId) >= gameLimits.maxDevices
		)
			throw new ServiceUnavailableError(
				TunnelErrorCodeEnum.ROOM_FULL,
				`Game ${gameId} already has ${gameLimits.maxDevices} devices`,
				ROOM_FULL_RETRY_MS,
			);
		joinGuard.recordJoin(client.deviceKey, gameId);
		return gameId;
	}
}

export const playService = new PlayService();
