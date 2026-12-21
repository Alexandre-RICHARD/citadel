export type ItemPickupDto = {
	ID: string;
	ClassName: string;
	// Un buisson déjà cueilli reste dans la liste, avec un ClassName vide et une quantité de 0
	Item: {
		Name: string;
		ClassName: string;
		Amount: number;
	};
	location: { x: number; y: number; z: number };
};
