import type { QuestionTimerDto } from "@citadel/specs/src/projects/tunnel/dto/game/questionTimerDto.type";

import type { LocalTimerFm } from "./localTimerFm.type";
import { toLocalTime } from "./toLocalTime";

export function toLocalTimer(
	timer: QuestionTimerDto,
	serverNow: string,
	receivedAtMs: number,
): LocalTimerFm {
	return {
		endsAtMs: toLocalTime(timer.endsAt, serverNow, receivedAtMs),
		durationSeconds: timer.durationSeconds,
		pausedRemainingMs: timer.pausedRemainingMs,
	};
}
