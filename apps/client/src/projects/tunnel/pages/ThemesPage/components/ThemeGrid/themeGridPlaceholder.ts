import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";

import type { ThemeFm } from "../../../../api/model/themeFm.type";

// Données factices du squelette : la silhouette de trois cartes
export const themeGridPlaceholder: ThemeFm[] = [1, 2, 3].map((id) => ({
	id,
	name: "Thème en chargement",
	icon: "",
	color: TunnelColorEnum.SLATE,
	isPublic: false,
	questionCountByDifficulty: [3, 3, 2, 2],
	questionCount: 10,
	usedQuestionCount: 0,
	isTemporary: false,
}));
