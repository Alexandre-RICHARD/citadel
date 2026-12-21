// Du plus grave au moins grave : c'est l'ordre de la liste
export enum FactoryIssueKindEnum {
	MissingRecipe = "MissingRecipe",
	MissingOutput = "MissingOutput",
	MissingInput = "MissingInput",
	SlowConveyor = "SlowConveyor",
	Shortage = "Shortage",
	TooSlow = "TooSlow",
	TooFast = "TooFast",
	Paused = "Paused",
	Fluid = "Fluid",
	UnknownFlow = "UnknownFlow",
}
