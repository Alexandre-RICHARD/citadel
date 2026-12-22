// Un nom de fichier lisible tiré d'un titre : sans accent ni caractère spécial, mots reliés par des tirets
export function toFileName(title: string, extension: string): string {
	const slug = title
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/gu, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/gu, "-")
		.replace(/^-+|-+$/gu, "");
	return `${slug === "" ? "le-tunnel" : slug}.${extension}`;
}
