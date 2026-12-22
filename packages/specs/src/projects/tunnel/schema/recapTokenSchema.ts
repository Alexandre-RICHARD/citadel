import { z } from "zod";

const RECAP_TOKEN_PATTERN = /^[0-9A-Za-z]{24}$/u;

// Le jeton du lien de récapitulatif : 24 lettres et chiffres, jamais tapé à la main
export function recapTokenSchema(label: string) {
	return z
		.string({ message: `${label} should be a string` })
		.regex(RECAP_TOKEN_PATTERN, {
			message: `${label} should be 24 letters or digits`,
		});
}
