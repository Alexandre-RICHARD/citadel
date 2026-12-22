import type { HostDialogEnum } from "@citadel/specs/src/projects/tunnel/enum/hostDialog.enum";

import type { GameActionFm } from "../../../api/model/gameActionFm.type";

// Une fenêtre de confirmation à ouvrir, reflétée à la TV, et l'action qu'elle déclenche
export type DialogRequest = {
	dialog: HostDialogEnum;
	action: GameActionFm;
	// L'équipe visée, nommée dans le titre (pause, ajustement)
	teamId?: number | null;
	// Remplace le texte par défaut (le détail d'un ajustement…)
	description?: string;
};
