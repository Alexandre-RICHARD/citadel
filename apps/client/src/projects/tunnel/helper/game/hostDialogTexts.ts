import { HostDialogEnum } from "@citadel/specs/src/projects/tunnel/enum/hostDialog.enum";

type DialogText = {
	// teamName : l'équipe visée, pour une pause ou un ajustement
	title: (teamName: string | null) => string;
	description: string;
	confirmLabel: string;
	destructive: boolean;
};

// Les fenêtres de confirmation, identiques sur la tablette et à la TV
export const hostDialogTexts: Record<HostDialogEnum, DialogText> = {
	[HostDialogEnum.CANCEL_QUESTION]: {
		title: () => "Annuler la question ?",
		description:
			"Elle est retirée avec ses points, sans pénalité, et une question de réserve prend sa place.",
		confirmLabel: "Annuler la question",
		destructive: true,
	},
	[HostDialogEnum.PASS_TURN]: {
		title: (teamName) =>
			`Passer le tour${teamName === null ? "" : ` de ${teamName}`} ?`,
		description: "L’équipe suivante prend la main, sans rien perdre ni gagner.",
		confirmLabel: "Passer le tour",
		destructive: false,
	},
	[HostDialogEnum.PAUSE_TEAM]: {
		title: (teamName) => `Mettre ${teamName ?? "l’équipe"} en pause ?`,
		description:
			"Elle ne joue plus jusqu’à sa réactivation ; ses points restent acquis.",
		confirmLabel: "Mettre en pause",
		destructive: false,
	},
	[HostDialogEnum.RESUME_TEAM]: {
		title: (teamName) => `Réactiver ${teamName ?? "l’équipe"} ?`,
		description: "Elle reprend sa place dans l’ordre de passage.",
		confirmLabel: "Réactiver",
		destructive: false,
	},
	[HostDialogEnum.ADJUST_SCORE]: {
		title: (teamName) =>
			`Ajuster les points${teamName === null ? "" : ` de ${teamName}`} ?`,
		description: "Le classement est mis à jour aussitôt.",
		confirmLabel: "Ajuster",
		destructive: false,
	},
	[HostDialogEnum.FINISH_GAME]: {
		title: () => "Terminer la partie ?",
		description:
			"Plus aucun tour ne se joue ; les points en suspens restent dans leur thème. La TV affiche le classement.",
		confirmLabel: "Terminer",
		destructive: true,
	},
	[HostDialogEnum.LOCK_RESULT]: {
		title: () => "Verrouiller le résultat ?",
		description:
			"Le classement officiel est figé : plus aucun ajustement ne sera possible.",
		confirmLabel: "Verrouiller",
		destructive: false,
	},
	[HostDialogEnum.START_FREE_PLAY]: {
		title: () => "Finir les questions pour le plaisir ?",
		description:
			"Les tours reprennent avec les mêmes règles, mais plus aucun point ne compte : le classement officiel reste celui du verrouillage.",
		confirmLabel: "Jouer hors compétition",
		destructive: false,
	},
	[HostDialogEnum.CLOSE_GAME]: {
		title: () => "Clôturer la partie ?",
		description:
			"Le code ne fonctionnera plus, les prénoms seront réduits à leur initiale et la partie ne se modifiera plus. Le récapitulatif reste ouvert.",
		confirmLabel: "Clôturer",
		destructive: true,
	},
};
