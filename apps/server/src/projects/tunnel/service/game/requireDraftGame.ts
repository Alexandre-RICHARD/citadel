import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";

import { ConflictError } from "../../../../error/ConflictError.ts";
import type { GameBean } from "../../bean/game/gameBean.type.ts";
import { requireOwnedGame } from "./requireOwnedGame.ts";

// La configuration ne se modifie qu'en brouillon : une fois lancée, la partie ne change plus que par son journal
export async function requireDraftGame(
	userId: number,
	gameId: number,
): Promise<GameBean> {
	const game = await requireOwnedGame(userId, gameId);
	if (game.status !== GameStatusEnum.DRAFT)
		throw new ConflictError(
			TunnelErrorCodeEnum.GAME_NOT_DRAFT,
			`Game ${gameId} is ${game.status}, not a draft`,
		);
	return game;
}
