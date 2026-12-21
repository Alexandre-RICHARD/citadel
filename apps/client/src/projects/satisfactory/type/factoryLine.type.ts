import type { GameItemResource } from "./gameItems/gameItemResource.type";
import type { InitialRawResource } from "./initialRawResource.type";
import type { Recipe } from "./recipe.type";

// Une étape de la chaîne : les machines d'une recette, et les étapes qui leur fournissent leurs entrées
export type FactoryLine = {
	id: string;
	item: GameItemResource;
	recipe: Recipe;
	quantityPerMinute: number;
	buildingNumber: number;
	overclocking: number;
	// En MW, pour toutes les machines de l'étape
	powerRequired: number;
	// En MJ par objet produit
	energyRequired: number;
	parents: FactoryLine[];
	// Les entrées que la chaîne ne produit pas : ressources brutes, ou objet déjà produit plus loin dans la chaîne
	rawResources: InitialRawResource[];
};
