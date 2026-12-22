import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

// Un thème du fichier d'import, tel que l'aperçu le montre. theme : null si le thème n'existe pas ou n'est pas visible
export type ImportPreviewTheme = {
	themeId: number;
	theme: { name: string; icon: string; color: TunnelColorEnum } | null;
	// [faciles, intermédiaires, difficiles, extrêmes], questions au niveau valide seulement
	countByDifficulty: [number, number, number, number];
};
