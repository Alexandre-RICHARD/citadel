import { randomInt } from "node:crypto";

import { gameCodeRules } from "@citadel/specs/src/projects/tunnel/helper/gameCode/gameCodeRules.ts";

const RECAP_TOKEN_ALPHABET =
	"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const RECAP_TOKEN_LENGTH = 24;

function randomString(alphabet: string, length: number): string {
	return Array.from(
		{ length },
		() => alphabet[randomInt(alphabet.length)] ?? "",
	).join("");
}

// Le code de la partie (lisible, à taper) et le jeton de son récapitulatif (long, jamais tapé), tirés au hasard sûr
export function generateGameSecrets(): { code: string; recapToken: string } {
	return {
		code: randomString(gameCodeRules.alphabet, gameCodeRules.length),
		recapToken: randomString(RECAP_TOKEN_ALPHABET, RECAP_TOKEN_LENGTH),
	};
}
