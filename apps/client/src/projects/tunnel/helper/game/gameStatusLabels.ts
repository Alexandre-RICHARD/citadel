import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";

export const gameStatusLabels: Record<GameStatusEnum, string> = {
	[GameStatusEnum.DRAFT]: "En préparation",
	[GameStatusEnum.RUNNING]: "En cours",
	[GameStatusEnum.PAUSED]: "En pause",
	[GameStatusEnum.FINISHED]: "Terminée",
	[GameStatusEnum.LOCKED]: "Résultat verrouillé",
	[GameStatusEnum.CLOSED]: "Clôturée",
};
