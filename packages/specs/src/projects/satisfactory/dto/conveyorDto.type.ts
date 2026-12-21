// Un convoyeur ou un ascenseur de convoyeur : les objets vont du bout 0 au bout 1
export type ConveyorDto = {
	ID: string;
	Name: string;
	location0: { x: number; y: number; z: number };
	// Identifiant de ce qui est au bout (machine, répartiteur, autre convoyeur…), vide si rien
	ConnectedTo0: string;
	ConnectedTo1: string;
	ItemsPerMinute: number;
};
