import { ColorSchemeEnum } from "@citadel/design-system/src/theme/colorScheme/colorScheme.enum";
import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

import { ProjectsEnum } from "../../../react/appNavigation/projects.enum";
import { useProjectColorScheme } from "../../../react/projectTheme/useProjectColorScheme";
import { tunnelPalette } from "../helper/palette/tunnelPalette";

// La teinte d'une clé de couleur dans le mode affiché, et la couleur du texte posé dessus
export function useTunnelColor(color: TunnelColorEnum): {
	hue: string;
	content: string;
} {
	const { colorScheme } = useProjectColorScheme(ProjectsEnum.Tunnel);
	const isDark = colorScheme === ColorSchemeEnum.Dark;
	return {
		hue: isDark ? tunnelPalette[color].dark : tunnelPalette[color].light,
		content: isDark ? "#14172b" : "#ffffff",
	};
}
