export type UnlockItemDto = {
	ID: string;
	location: { x: number; y: number; z: number };
	// Cassettes, mais aussi casques et personnalisations
	Unlocks: { Name: string; ClassName: string }[];
};
