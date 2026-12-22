import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";

import type { HostGameFm } from "./hostGameFm.type";
import { toLocalTime } from "./toLocalTime";

export function fromHostGameDtoToHostGameFm(
	game: HostGameDto,
	receivedAtMs = Date.now(),
): HostGameFm {
	const { serverNow, play, undoable, ...rest } = game;
	return {
		...rest,
		play:
			play === null
				? null
				: {
						phase: play.phase,
						activeTeamId: play.activeTeamId,
						themeId: play.themeId,
						questionId: play.questionId,
						wrongForbidden: play.wrongForbidden,
						successCount: play.successCount,
						turnNumber: play.turnNumber,
						shownAtMs:
							play.shownAt === null
								? null
								: toLocalTime(play.shownAt, serverNow, receivedAtMs),
					},
		undoable:
			undoable === null
				? null
				: {
						type: undoable.type,
						expiresAtMs: toLocalTime(
							undoable.expiresAt,
							serverNow,
							receivedAtMs,
						),
					},
	};
}
