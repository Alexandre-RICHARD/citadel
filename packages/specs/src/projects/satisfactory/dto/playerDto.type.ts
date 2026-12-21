export type PlayerDto = {
	ID: string;
	Name: string;
	location: {
		x: number;
		y: number;
		z: number;
		// Cap de la boussole : 0 = nord, 90 = est
		rotation: number;
		// Inclinaison du regard : -90 = vers le bas, 90 = vers le haut
		pitch: number;
	};
	Online: boolean;
	Dead: boolean;
};
