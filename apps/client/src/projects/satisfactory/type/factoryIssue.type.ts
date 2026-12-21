import type { FactoryIssueKindEnum } from "../enums/factoryIssueKind.enum";
import type { Location } from "./location.type";

export type FactoryIssue = {
	id: string;
	kind: FactoryIssueKindEnum;
	// La machine ou le convoyeur
	name: string;
	// Ce que la machine produit, undefined sans recette
	itemName: string | undefined;
	explanation: string;
	// En pourcentage, seulement si changer le réglage est la solution
	advice: { currentSpeed: number; advisedSpeed: number } | undefined;
	// En centimètres, comme dans le jeu
	location: Location;
};
