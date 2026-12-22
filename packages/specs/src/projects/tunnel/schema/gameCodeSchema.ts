import { z } from "zod";

import { gameCodeRules } from "../helper/gameCode/gameCodeRules.ts";

const gameCodePattern = new RegExp(
	`^[${gameCodeRules.alphabet}]{${gameCodeRules.length}}$`,
);

// Le code se tape souvent en minuscules sur un téléphone : il est mis en majuscules avant d'être vérifié
export function gameCodeSchema(label: string) {
	return z
		.string({ message: `${label} should be a string` })
		.transform((value) => value.trim().toUpperCase())
		.pipe(
			z.string().regex(gameCodePattern, {
				message: `${label} should be ${gameCodeRules.length} characters among ${gameCodeRules.alphabet}`,
			}),
		);
}
