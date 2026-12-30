import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum.ts";

import type { EngineScene } from "./type/engineScene.type.ts";

type TurnEndScene = Extract<
	EngineScene,
	{
		type: SceneEnum.WRONG_ANSWER | SceneEnum.BANKED | SceneEnum.CORRECT_ANSWER;
	}
>;

// Le résultat d'un tour fini, que la salle regarde encore : une erreur, un encaissement, ou la dernière question d'un
// thème, qui encaisse d'office
export function isTurnEndScene(scene: EngineScene): scene is TurnEndScene {
	return (
		scene.type === SceneEnum.WRONG_ANSWER ||
		scene.type === SceneEnum.BANKED ||
		(scene.type === SceneEnum.CORRECT_ANSWER && scene.bank !== null)
	);
}
