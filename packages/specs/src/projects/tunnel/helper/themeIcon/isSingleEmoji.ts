const PICTOGRAPHIC = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u;

const graphemeSegmenter = new Intl.Segmenter("fr", { granularity: "grapheme" });

/**
 * L'icône d'un thème est un seul emoji, tel qu'il s'affiche : un emoji composé (famille, drapeau, teinte de peau)
 * compte pour un. Un caractère ordinaire ou deux emojis sont refusés
 */
export function isSingleEmoji(value: string): boolean {
	const graphemes = [...graphemeSegmenter.segment(value)];
	if (graphemes.length !== 1) return false;

	return PICTOGRAPHIC.test(value);
}
