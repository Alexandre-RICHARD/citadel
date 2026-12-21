export type DropPodDto = {
	ID: string;
	location: { x: number; y: number; z: number };
	Opened: boolean;
	Looted: boolean;
	// Sans objet demandé, Name vaut « N/A » et Amount 0
	RequiredItem: {
		Name: string;
		ClassName: string;
		Amount: number;
	};
	// En MW, 0 si la capsule n'en demande pas
	RequiredPower: number;
};
