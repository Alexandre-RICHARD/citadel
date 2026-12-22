import type { GameEventBean } from "../../../bean/game/gameEventBean.type.ts";
import type { GameEventRow } from "../../../dbType/game/gameEventRow.type.ts";

// Le contenu a été écrit par le serveur lui-même, déjà validé : il se relit tel quel
export function fromGameEventRowToGameEventBean(
	row: GameEventRow,
): GameEventBean {
	const payload: unknown =
		typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload;
	return {
		type: row.type,
		payload,
		seq: row.seq,
		createdAt: row.createdAt,
		undoneAt: row.undoneAt,
	} as GameEventBean;
}
