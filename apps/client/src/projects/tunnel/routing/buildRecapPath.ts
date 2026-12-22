import { TunnelPathEnum } from "./tunnelPath.enum";

export function buildRecapPath(token: string): string {
	return `${TunnelPathEnum.RECAP}/${token}`;
}
