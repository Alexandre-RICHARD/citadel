// Le résultat d'un tour fini, encore affiché à la TV. bankedPoints : les points encaissés, vide après une erreur
export type TurnEndDto = {
	teamId: number;
	themeId: number;
	bankedPoints: number | null;
};
