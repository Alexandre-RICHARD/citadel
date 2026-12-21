import type { CollectibleCategoryEnum } from "../enums/collectibleCategory.enum";
import type { Location } from "./location.type";

export type Collectible = {
	id: string;
	category: CollectibleCategoryEnum;
	name: string;
	// Classe de l'objet dans le jeu, undefined pour une capsule ou une cassette
	itemClassName: string | undefined;
	amount: number;
	// Ce qu'il faut apporter pour ouvrir une capsule, ou l'état d'un ennemi
	detail: string | undefined;
	// En mètres
	location: Location;
};
