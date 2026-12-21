// Un point vu du joueur, en mètres : devant lui, à sa droite, au-dessus de l'axe de son regard
export type CameraPoint = {
	depth: number;
	right: number;
	up: number;
};
