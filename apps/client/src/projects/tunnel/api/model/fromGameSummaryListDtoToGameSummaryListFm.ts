import type { GameSummaryListDto } from "@citadel/specs/src/projects/tunnel/dto/game/gameSummaryListDto.type";

import { isTemporaryId } from "../../../../common/api/mutation/isTemporaryId";
import type { GameSummaryFm } from "./gameSummaryFm.type";

// La plus récente d'abord ; null (204) : aucune partie
export function fromGameSummaryListDtoToGameSummaryListFm(
	games: GameSummaryListDto | null,
): GameSummaryFm[] {
	return (games ?? [])
		.map((game) => ({
			...game,
			createdAt: new Date(game.createdAt),
			startedAt: game.startedAt === null ? null : new Date(game.startedAt),
			isTemporary: isTemporaryId(game.id),
		}))
		.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}
