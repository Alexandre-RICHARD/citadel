import type { GameSignalDto } from "@citadel/specs/src/projects/tunnel/dto/game/gameSignalDto.type.ts";
import type { Response } from "express";

import { logError } from "../../../error/logError.ts";
import type { GameAggregateBean } from "../bean/game/gameAggregateBean.type.ts";
import { replayGame } from "../engine/replayGame.ts";
import type { GameState } from "../engine/type/gameState.type.ts";
import { buildHostGameDto } from "../projection/buildHostGameDto.ts";
import { buildPublicGameDto } from "../projection/buildPublicGameDto.ts";
import { cheatAttemptRegistry } from "./cheatAttemptRegistry.ts";

type ScreenKind = "host" | "player";

// deviceKey : l'appareil derrière l'écran, pour compter les appareils et non les onglets
type Screen = { kind: ScreenKind; deviceKey: string; response: Response };

// Un message toutes les 15 s : un proxy ne coupe pas une connexion silencieuse, et une écriture qui échoue révèle un
// écran parti sans prévenir
const HEARTBEAT_INTERVAL_MS = 15_000;

/**
 * Les écrans abonnés à chaque partie (flux SSE) et l'envoi de son état à chaque changement : la projection entière,
 * quelques kilo-octets. Le présentateur reçoit tout, les écrans joueurs la projection publique seulement.
 * En mémoire : suffisant tant que le serveur tourne en une seule instance
 */
class GameBroadcaster {
	private readonly screensByGame = new Map<number, Set<Screen>>();

	private heartbeat: NodeJS.Timeout | null = null;

	// Renvoie la fonction qui désabonne l'écran
	subscribe(
		gameId: number,
		kind: ScreenKind,
		deviceKey: string,
		response: Response,
	): () => void {
		const screen: Screen = { kind, deviceKey, response };
		const screens = this.screensByGame.get(gameId) ?? new Set<Screen>();
		screens.add(screen);
		this.screensByGame.set(gameId, screens);
		this.startHeartbeat();

		return () => {
			screens.delete(screen);
			if (screens.size === 0) this.screensByGame.delete(gameId);
			if (this.screensByGame.size === 0) this.stopHeartbeat();
		};
	}

	countPlayerScreens(gameId: number): number {
		let count = 0;
		for (const screen of this.screensByGame.get(gameId) ?? [])
			if (screen.kind === "player") count += 1;
		return count;
	}

	// Les appareils joueurs distincts (TV comprise) : deux onglets d'un même téléphone comptent pour un
	countPlayerDevices(gameId: number): number {
		return this.playerDeviceKeys(gameId).size;
	}

	hasPlayerDevice(gameId: number, deviceKey: string): boolean {
		return this.playerDeviceKeys(gameId).has(deviceKey);
	}

	hasScreens(gameId: number): boolean {
		return this.screensByGame.has(gameId);
	}

	// Sans aucun écran abonné, aucune projection n'est calculée
	broadcast(
		aggregate: GameAggregateBean,
		state: GameState = replayGame(aggregate),
	) {
		const screens = this.screensByGame.get(aggregate.game.id);
		if (screens === undefined) return;

		const now = new Date();
		let hostMessage: string | null = null;
		let playerMessage: string | null = null;
		for (const screen of screens) {
			if (screen.kind === "host") {
				hostMessage ??= JSON.stringify(
					buildHostGameDto(
						aggregate,
						state,
						now,
						this.countPlayerScreens(aggregate.game.id),
						cheatAttemptRegistry.count(aggregate.game.id),
					),
				);
				this.write(screen, "state", hostMessage);
			} else {
				playerMessage ??= JSON.stringify(
					buildPublicGameDto(aggregate, state, now),
				);
				this.write(screen, "state", playerMessage);
			}
		}
	}

	// Un message éphémère : relayé tel quel à tous les écrans de la partie, sans rien enregistrer
	relaySignal(gameId: number, signal: GameSignalDto): void {
		const message = JSON.stringify(signal);
		for (const screen of this.screensByGame.get(gameId) ?? [])
			this.write(screen, "signal", message);
	}

	// La partie a été supprimée ou clôturée : chaque écran est prévenu, puis la connexion fermée
	closeGame(gameId: number): void {
		for (const screen of this.screensByGame.get(gameId) ?? []) {
			this.write(screen, "gone", "{}");
			screen.response.end();
		}
		this.screensByGame.delete(gameId);
	}

	// La partie est clôturée : ses écrans joueurs sont prévenus et fermés ; la tablette du présentateur reste abonnée
	closePlayerScreens(gameId: number): void {
		const screens = this.screensByGame.get(gameId);
		if (screens === undefined) return;
		for (const screen of [...screens].filter(({ kind }) => kind === "player")) {
			this.write(screen, "gone", "{}");
			screen.response.end();
			screens.delete(screen);
		}
	}

	// À l'arrêt du serveur : les écrans se reconnecteront d'eux-mêmes à la prochaine instance
	closeAll(): void {
		for (const gameId of [...this.screensByGame.keys()])
			for (const screen of this.screensByGame.get(gameId) ?? [])
				screen.response.end();
		this.screensByGame.clear();
		this.stopHeartbeat();
	}

	private playerDeviceKeys(gameId: number): Set<string> {
		const deviceKeys = new Set<string>();
		for (const screen of this.screensByGame.get(gameId) ?? [])
			if (screen.kind === "player") deviceKeys.add(screen.deviceKey);
		return deviceKeys;
	}

	private write(screen: Screen, event: string, data: string): void {
		try {
			screen.response.write(`event: ${event}\ndata: ${data}\n\n`);
		} catch (error) {
			void logError(error, "Le Tunnel : envoi SSE");
		}
	}

	private startHeartbeat(): void {
		if (this.heartbeat !== null) return;
		this.heartbeat = setInterval(() => {
			for (const screens of this.screensByGame.values())
				for (const screen of screens) screen.response.write(": ping\n\n");
		}, HEARTBEAT_INTERVAL_MS);
		// Le battement ne retient jamais le processus (arrêt, tests)
		this.heartbeat.unref();
	}

	private stopHeartbeat(): void {
		if (this.heartbeat === null) return;
		clearInterval(this.heartbeat);
		this.heartbeat = null;
	}
}

export const gameBroadcaster = new GameBroadcaster();
