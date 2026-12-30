import { isSingleEmoji } from "@citadel/specs/src/projects/tunnel/helper/themeIcon/isSingleEmoji.ts";

import type { Emoji } from "./emoji.type";

// Au-delà, des appareils encore courants n'ont pas le dessin
const LAST_EMOJI_VERSION = 15;

// Les noms français des emojis, chargés à la première ouverture du sélecteur seulement
export async function loadEmojis(): Promise<Emoji[]> {
	const { default: emojis } =
		await import("emoji-picker-element-data/fr/cldr/data.json");
	// Le serveur refuse les touches numérotées (1, #…), qu'Unicode ne range pas parmi les pictogrammes
	return emojis.filter(
		({ emoji, version }) =>
			version <= LAST_EMOJI_VERSION && isSingleEmoji(emoji),
	);
}
