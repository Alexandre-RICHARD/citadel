import { gameCodePattern } from "./gameCodePattern.ts";

export function isGameCode(value: string): boolean {
	return gameCodePattern.test(value);
}
