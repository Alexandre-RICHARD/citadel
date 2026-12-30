import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";

import type { HostSignalFm } from "../../api/model/hostSignalFm.type";
import type { PresentationStep } from "./presentationStep.type";

/**
 * L'étape de la présentation des équipes que porte un signal ; null s'il n'en porte pas. Elle n'existe qu'en brouillon :
 * un signal en retard ne recouvre pas une partie lancée
 */
export function findPresentationStep(
	status: GameStatusEnum,
	signal: HostSignalFm | undefined,
): PresentationStep | null {
	return status === GameStatusEnum.DRAFT &&
		signal?.type === GameSignalEnum.TEAM_PRESENTATION
		? { teamId: signal.teamId }
		: null;
}
