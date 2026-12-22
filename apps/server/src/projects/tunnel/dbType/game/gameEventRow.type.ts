import type { GameEventTypeEnum } from "@citadel/specs/src/projects/tunnel/enum/gameEventType.enum.ts";

// payload : la colonne JSON, rendue en texte par MariaDB
export type GameEventRow = {
	seq: number;
	type: GameEventTypeEnum;
	payload: string | object;
	createdAt: Date;
	undoneAt: Date | null;
};
