import { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum";

// Le libellé du bouton « Annuler » selon la dernière action importante ; les autres types ne s'annulent pas
export const undoLabels: Partial<Record<GameEventTypeEnum, string>> = {
	[GameEventTypeEnum.THEME_CHOSEN]: "Annuler le choix du thème",
	[GameEventTypeEnum.ANSWER_JUDGED]: "Annuler le jugement",
	[GameEventTypeEnum.STREAK_CONTINUED]: "Annuler « Continuer »",
	[GameEventTypeEnum.STREAK_BANKED]: "Annuler l’encaissement",
	[GameEventTypeEnum.SCORE_ADJUSTED]: "Annuler l’ajustement",
	[GameEventTypeEnum.GAME_FINISHED]: "Annuler la fin de partie",
};
