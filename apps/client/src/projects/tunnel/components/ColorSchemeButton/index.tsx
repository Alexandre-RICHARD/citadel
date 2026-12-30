import { IconButton } from "@citadel/design-system/src/atoms/IconButton";
import { ColorSchemeEnum } from "@citadel/design-system/src/theme/colorScheme/colorScheme.enum";
import { Moon, Sun } from "lucide-react";

import { ProjectsEnum } from "../../../../react/appNavigation/projects.enum";
import { useProjectColorScheme } from "../../../../react/projectTheme/useProjectColorScheme";

// Bascule entre clair et sombre ; le choix est retenu sur l'appareil
export function ColorSchemeButton() {
	const { colorScheme, toggleColorScheme } = useProjectColorScheme(
		ProjectsEnum.Tunnel,
	);
	const isDark = colorScheme === ColorSchemeEnum.Dark;
	return (
		<IconButton
			icon={isDark ? Moon : Sun}
			label={`Passer au thème ${isDark ? "clair" : "sombre"}`}
			onClick={toggleColorScheme}
		/>
	);
}
