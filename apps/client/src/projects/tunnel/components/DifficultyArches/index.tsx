import { ColorSchemeEnum } from "@citadel/design-system/src/theme/colorScheme/colorScheme.enum";
import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";

import { ProjectsEnum } from "../../../../react/appNavigation/projects.enum";
import { useProjectColorScheme } from "../../../../react/projectTheme/useProjectColorScheme";
import { difficultyColors } from "../../helper/difficulty/difficultyColors";
import { Arches } from "../Arches";

type Props = {
	difficulty: DifficultyEnum;
	size?: number;
	unit?: "rem" | "em";
	label?: string;
};

// Les arches d'une question : leur nombre et leur couleur disent le niveau
export function DifficultyArches({ difficulty, size, unit, label }: Props) {
	const { colorScheme } = useProjectColorScheme(ProjectsEnum.Tunnel);
	const { light, dark } = difficultyColors[difficulty];
	return (
		<Arches
			lit={difficulty}
			color={colorScheme === ColorSchemeEnum.Dark ? dark : light}
			size={size}
			unit={unit}
			label={label}
		/>
	);
}
