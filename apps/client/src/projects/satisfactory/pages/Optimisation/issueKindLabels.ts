import { FactoryIssueKindEnum } from "../../enums/factoryIssueKind.enum";

export const ISSUE_KIND_LABELS: Record<
	FactoryIssueKindEnum,
	{ label: string; severity: "blocking" | "warning" | "info" }
> = {
	[FactoryIssueKindEnum.MissingRecipe]: {
		label: "Sans recette",
		severity: "blocking",
	},
	[FactoryIssueKindEnum.MissingOutput]: {
		label: "Sortie bloquée",
		severity: "blocking",
	},
	[FactoryIssueKindEnum.MissingInput]: {
		label: "Non alimentée",
		severity: "blocking",
	},
	[FactoryIssueKindEnum.SlowConveyor]: {
		label: "Convoyeur trop lent",
		severity: "warning",
	},
	[FactoryIssueKindEnum.Shortage]: {
		label: "Manque de matière",
		severity: "warning",
	},
	[FactoryIssueKindEnum.TooSlow]: {
		label: "Trop lente",
		severity: "warning",
	},
	[FactoryIssueKindEnum.TooFast]: {
		label: "Trop rapide",
		severity: "warning",
	},
	[FactoryIssueKindEnum.Paused]: { label: "En pause", severity: "info" },
	[FactoryIssueKindEnum.Fluid]: { label: "Fluide", severity: "info" },
	[FactoryIssueKindEnum.UnknownFlow]: {
		label: "Débit inconnu",
		severity: "info",
	},
};
