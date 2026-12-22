import type { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";

import type { PublicGameFm } from "../../api/model/publicGameFm.type";

// Une scène précise de l'écran joueurs, avec ce qu'elle seule porte
export type SceneOf<Type extends SceneEnum> = Extract<
	PublicGameFm["scene"],
	{ type: Type }
>;
