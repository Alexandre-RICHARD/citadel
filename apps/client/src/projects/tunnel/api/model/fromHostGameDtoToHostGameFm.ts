import type { HostGameDto } from "@citadel/specs/src/projects/tunnel/dto/host/hostGameDto.type";

import type { HostGameFm } from "./hostGameFm.type";
import { toLocalTime } from "./toLocalTime";
import { toLocalTimer } from "./toLocalTimer";

export function fromHostGameDtoToHostGameFm(
	game: HostGameDto,
	receivedAtMs = Date.now(),
): HostGameFm {
	const { serverNow, play, undoable, startedAt, ...rest } = game;
	return {
		...rest,
		startedAtMs:
			startedAt === null
				? null
				: toLocalTime(startedAt, serverNow, receivedAtMs),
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
						timer:
							play.timer === null
								? null
								: toLocalTimer(play.timer, serverNow, receivedAtMs),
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
