import { TunnelPathEnum } from "./tunnelPath.enum";

export function buildThemePath(themeId: number): string {
	return `${TunnelPathEnum.THEMES}/${themeId}`;
}
