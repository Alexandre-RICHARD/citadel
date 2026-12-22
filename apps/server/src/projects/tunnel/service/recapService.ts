import type { RecapDto } from "@citadel/specs/src/projects/tunnel/dto/recap/recapDto.type.ts";
import { TunnelErrorCodeEnum } from "@citadel/specs/src/projects/tunnel/error/tunnelErrorCode.enum.ts";

import { NotFoundError } from "../../../error/NotFoundError.ts";
import { replayGame } from "../engine/replayGame.ts";
import { fromGameRowToGameBean } from "../mapper/beanEntity/game/fromGameRowToGameBean.ts";
import { buildRecapDto } from "../projection/buildRecapDto.ts";
import { getGameByIdQuery } from "../query/game/getGameByIdQuery.ts";
import { getGameIdByRecapTokenQuery } from "../query/game/getGameIdByRecapTokenQuery.ts";
import { loadGameAggregate } from "./game/loadGameAggregate.ts";

class RecapService {
	// Par le lien permanent, sans compte : le jeton, long et tiré au hasard, suffit à protéger ce résumé
	async getRecap(token: string): Promise<RecapDto> {
		const gameId = await getGameIdByRecapTokenQuery(token);
		const row = gameId === null ? null : await getGameByIdQuery(gameId);
		if (row === null)
			throw new NotFoundError(
				TunnelErrorCodeEnum.GAME_NOT_FOUND,
				"No such recap",
			);

		const aggregate = await loadGameAggregate(fromGameRowToGameBean(row));
		return buildRecapDto(aggregate, replayGame(aggregate));
	}
}

export const recapService = new RecapService();
