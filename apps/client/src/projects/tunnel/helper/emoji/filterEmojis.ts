import type { Emoji } from "./emoji.type";

function toSearchable(text: string): string {
	return text
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.toLowerCase();
}

// Sans recherche, la catégorie ouverte ; avec, toutes les catégories, sans tenir compte des accents
export function filterEmojis(
	emojis: readonly Emoji[],
	search: string,
	group: number,
): Emoji[] {
	const wanted = toSearchable(search.trim());
	if (wanted === "") return emojis.filter((emoji) => emoji.group === group);
	return emojis.filter(({ annotation, tags = [] }) =>
		toSearchable([annotation, ...tags].join(" ")).includes(wanted),
	);
}
