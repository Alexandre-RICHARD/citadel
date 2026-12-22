import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";

import { NotFoundError } from "../../../../error/NotFoundError.ts";
import type { GameBean } from "../../bean/game/gameBean.type.ts";
import { fromGameRowToGameBean } from "../../mapper/beanEntity/game/fromGameRowToGameBean.ts";
import { getOwnedGameQuery } from "../../query/game/getOwnedGameQuery.ts";

// La partie d'un compte ; celle d'un autre répond comme une partie qui n'existe pas (404)
export async function requireOwnedGame(
	userId: number,
	gameId: number,
): Promise<GameBean> {
	const row = await getOwnedGameQuery(userId, gameId);
	if (row === null)
		throw new NotFoundError(
			TunnelErrorCodeEnum.GAME_NOT_FOUND,
			`No game with id : ${gameId}`,
		);
	return fromGameRowToGameBean(row);
}
