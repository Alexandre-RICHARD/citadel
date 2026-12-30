// Une question réussie. number : sa place dans le thème, à partir de 1. teamId : l'équipe qui l'a encaissée, vide si
// ses points sont restés dans la cagnotte
export type StatsThemeSegmentDto = {
	number: number;
	points: number;
	teamId: number | null;
};
