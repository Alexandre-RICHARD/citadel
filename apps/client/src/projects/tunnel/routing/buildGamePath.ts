import { TunnelPathEnum } from "./tunnelPath.enum";

export function buildGamePath(gameId: number): string {
	return `${TunnelPathEnum.GAMES}/${gameId}`;
}
