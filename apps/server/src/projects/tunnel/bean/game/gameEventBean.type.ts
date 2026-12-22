import type { GameEventPayloadBean } from "./gameEventPayloadBean.type.ts";

// Un événement du journal. undoneAt : annulé par le présentateur, ignoré par le calcul de l'état
export type GameEventBean = GameEventPayloadBean & {
	seq: number;
	createdAt: Date;
	undoneAt: Date | null;
};
