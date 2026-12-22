import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";

import { TooManyRequestsError } from "../../../error/TooManyRequestsError.ts";

type Failures = { count: number; lastAt: number; blockedUntil: number };

const MAX_FAILURES_PER_DEVICE = 15;
// Tous les invités partagent le wifi, donc une seule adresse : ce plafond-là n'arrête que les robots
const MAX_FAILURES_PER_IP = 100;
const BLOCK_MS = 5 * 60_000;

/**
 * Le garde des codes de partie. Après 15 codes erronés depuis un appareil, ou 100 depuis une adresse, la saisie est
 * bloquée 5 minutes ; les erreurs s'oublient 5 minutes après la dernière. Un appareil qui a déjà rejoint une partie
 * n'est jamais bloqué pour elle, même après un rechargement. En mémoire, comme les flux SSE
 */
class JoinGuard {
	private readonly failuresByDevice = new Map<string, Failures>();

	private readonly failuresByIp = new Map<string, Failures>();

	private readonly devicesByGame = new Map<number, Set<string>>();

	hasJoined(deviceKey: string, gameId: number): boolean {
		return this.devicesByGame.get(gameId)?.has(deviceKey) ?? false;
	}

	assertNotBlocked(deviceKey: string, ip: string, now: number): void {
		const blockedUntil = Math.max(
			this.failuresByDevice.get(deviceKey)?.blockedUntil ?? 0,
			this.failuresByIp.get(ip)?.blockedUntil ?? 0,
		);
		if (blockedUntil > now)
			throw new TooManyRequestsError(
				"Too many wrong game codes",
				blockedUntil - now,
				TunnelErrorCodeEnum.JOIN_BLOCKED,
			);
	}

	recordFailure(deviceKey: string, ip: string, now: number): void {
		this.addFailure(
			this.failuresByDevice,
			deviceKey,
			MAX_FAILURES_PER_DEVICE,
			now,
		);
		this.addFailure(this.failuresByIp, ip, MAX_FAILURES_PER_IP, now);
	}

	recordJoin(deviceKey: string, gameId: number): void {
		const devices = this.devicesByGame.get(gameId) ?? new Set<string>();
		devices.add(deviceKey);
		this.devicesByGame.set(gameId, devices);
	}

	// Pour les tests : chaque test repart d'un garde vide
	clear(): void {
		this.failuresByDevice.clear();
		this.failuresByIp.clear();
		this.devicesByGame.clear();
	}

	private addFailure(
		failuresByKey: Map<string, Failures>,
		key: string,
		maxFailures: number,
		now: number,
	): void {
		const previous = failuresByKey.get(key);
		const isForgotten =
			previous === undefined ||
			(previous.blockedUntil <= now && now - previous.lastAt > BLOCK_MS);
		const count = isForgotten ? 1 : previous.count + 1;
		failuresByKey.set(key, {
			count: count >= maxFailures ? 0 : count,
			lastAt: now,
			blockedUntil:
				count >= maxFailures ? now + BLOCK_MS : (previous?.blockedUntil ?? 0),
		});
	}
}

export const joinGuard = new JoinGuard();
