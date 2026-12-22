// Ce qu'une équipe vient d'encaisser. stolen : la part de la cagnotte gagnée par d'autres équipes (« vol de points »)
export type BankResult = {
	points: number;
	stolen: { teamId: number; points: number }[];
};
