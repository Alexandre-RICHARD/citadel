import type { GameItemResource } from "./gameItems/gameItemResource.type";

export type InitialRawResource = {
	item: GameItemResource;
	quantityPerMinute: number;
};
