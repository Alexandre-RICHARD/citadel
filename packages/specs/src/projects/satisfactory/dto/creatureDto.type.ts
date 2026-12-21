// Toutes les créatures chargées autour du joueur, inoffensives comprises
export type CreatureDto = {
	ID: string;
	ClassName: string;
	// CS_Default, CS_Roam, CS_Alert, CS_Fight, CS_Flee, CS_Investigate
	State: string;
	location: { x: number; y: number; z: number };
};
