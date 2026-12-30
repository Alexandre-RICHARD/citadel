import { gameCodeRules } from "./gameCodeRules.ts";

export const gameCodePattern = new RegExp(
	`^[${gameCodeRules.alphabet}]{${gameCodeRules.length}}$`,
);
