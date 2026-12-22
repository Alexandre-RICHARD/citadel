// Les paliers de la partie. percents et targets : les quatre paliers et leur cible en points. nextIndex : le palier
// à atteindre (4 : tous passés, plus aucun menu). reachedIndex : le palier dont le menu est ouvert, partie en pause
export type TierStatusDto = {
	percents: number[];
	targets: number[];
	nextIndex: number;
	reachedIndex: number | null;
};
