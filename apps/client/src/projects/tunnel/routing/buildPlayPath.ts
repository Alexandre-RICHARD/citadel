import { TunnelPathEnum } from "./tunnelPath.enum";

export function buildPlayPath(code: string): string {
	return `${TunnelPathEnum.PLAY}/${code}`;
}
