import type { ConveyorNetwork } from "./conveyorNetwork.type";
import type { ItemFlowEnd } from "./itemFlowEnd.type";

// Le trajet d'un objet dans un réseau de convoyeurs, des machines qui le font à celles qui l'utilisent
export type ItemFlow = {
	network: ConveyorNetwork;
	itemClassName: string;
	producers: ItemFlowEnd[];
	consumers: ItemFlowEnd[];
	// Un débit inconnu s'y mêle : aucun conseil ne peut en être tiré
	isUncertain: boolean;
};
