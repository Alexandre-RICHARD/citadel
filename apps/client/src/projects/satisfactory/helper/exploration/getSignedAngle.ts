const FULL_TURN = 360;
const HALF_TURN = 180;

// L'écart le plus court entre deux caps, de -180 (exclu) à 180 : négatif à gauche, positif à droite
export function getSignedAngle(from: number, to: number): number {
	const turn = (((to - from) % FULL_TURN) + FULL_TURN) % FULL_TURN;
	return turn > HALF_TURN ? turn - FULL_TURN : turn;
}
