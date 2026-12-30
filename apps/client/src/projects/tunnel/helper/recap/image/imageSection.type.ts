// Un bloc de l'image : sa hauteur se connaît avant de dessiner, car elle fixe celle du canvas
export type ImageSection = {
	height: number;
	draw: (context: CanvasRenderingContext2D, top: number) => void;
};
