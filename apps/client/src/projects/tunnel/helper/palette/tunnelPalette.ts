import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

import type { TunnelPaletteColor } from "./tunnelPaletteColor.type";

/**
 * Une teinte par mode pour chaque clé de couleur, celles du cahier des charges (§6). Contrastes vérifiés : texte blanc
 * sur les teintes claires, texte bleu nuit sur les teintes sombres, au moins 4,5 pour 1. Rouge et rose restent un peu
 * proches : le nom de l'équipe ou du thème accompagne toujours sa couleur
 */
export const tunnelPalette: Record<TunnelColorEnum, TunnelPaletteColor> = {
	[TunnelColorEnum.RED]: { label: "Rouge", light: "#c62828", dark: "#ff6b62" },
	[TunnelColorEnum.ORANGE]: {
		label: "Orange",
		light: "#b4500b",
		dark: "#ff9a4d",
	},
	[TunnelColorEnum.GOLD]: { label: "Or", light: "#7a6200", dark: "#f2ce3e" },
	[TunnelColorEnum.GREEN]: { label: "Vert", light: "#2b7a2f", dark: "#74d66b" },
	[TunnelColorEnum.TEAL]: {
		label: "Turquoise",
		light: "#00766c",
		dark: "#35d3c0",
	},
	[TunnelColorEnum.BLUE]: { label: "Bleu", light: "#1565c0", dark: "#62aeff" },
	[TunnelColorEnum.INDIGO]: {
		label: "Indigo",
		light: "#4338b8",
		dark: "#9c93ff",
	},
	[TunnelColorEnum.VIOLET]: {
		label: "Violet",
		light: "#8424a8",
		dark: "#d183f2",
	},
	[TunnelColorEnum.PINK]: { label: "Rose", light: "#c2185b", dark: "#ff86b5" },
	[TunnelColorEnum.SLATE]: {
		label: "Ardoise",
		light: "#4e5d6c",
		dark: "#b4c2d0",
	},
};
