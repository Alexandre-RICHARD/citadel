export type SlowConveyor = {
	conveyorId: string;
	itemClassName: string;
	// Ce qui passerait en plus, par minute, si le convoyeur était plus rapide
	blockedPerMinute: number;
};
