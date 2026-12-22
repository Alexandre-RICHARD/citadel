import { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";

// Ce que la TV annonce pendant la seconde où le présentateur peut encore se raviser
export const hostIntentLabels: Record<HostIntentEnum, string> = {
	[HostIntentEnum.SHOW_QUESTION]: "Afficher la question",
	[HostIntentEnum.JUDGE_CORRECT]: "Juste",
	[HostIntentEnum.JUDGE_BONUS]: "Bonus",
	[HostIntentEnum.JUDGE_WRONG]: "Faux",
	[HostIntentEnum.CONTINUE_STREAK]: "Continuer",
	[HostIntentEnum.BANK_STREAK]: "S’arrêter et encaisser",
	[HostIntentEnum.PLAY_REPLACEMENT]: "Jouer la remplaçante",
	[HostIntentEnum.WITHDRAW]: "Se retirer",
	[HostIntentEnum.CONTINUE_TIER]: "Continuer le quiz",
	[HostIntentEnum.ACCEPT_END]: "Accepter la fin",
};
