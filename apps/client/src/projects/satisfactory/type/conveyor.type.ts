import type { Location } from "./location.type";

export type Conveyor = {
	id: string;
	name: string;
	// Ce qui est à chaque bout, undefined si rien n'y est relié
	fromId: string | undefined;
	toId: string | undefined;
	itemsPerMinute: number;
	// En centimètres, comme dans le jeu
	location: Location;
};
