// Les espaces et tirets d'un code recopié à la main ne comptent pas ; les minuscules non plus
export function normalizeGameCode(raw: string): string {
	return raw.replace(/[\s-]/g, "").toUpperCase();
}
