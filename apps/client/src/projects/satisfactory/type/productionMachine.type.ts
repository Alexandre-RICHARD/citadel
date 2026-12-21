import type { ItemRate } from "./itemRate.type";
import type { Location } from "./location.type";

export type ProductionMachine = {
	id: string;
	name: string;
	// Le réglage de la machine dans le jeu, en pourcentage
	speed: number;
	isPaused: boolean;
	// Vides tous les deux si aucune recette n'est choisie
	inputs: ItemRate[];
	outputs: ItemRate[];
	// En centimètres, comme dans le jeu
	location: Location;
};
