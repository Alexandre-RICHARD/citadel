import type { QuestionTimerDto } from "@citadel/specs/src/projects/tunnel/dto/game/questionTimerDto.type.ts";

import type { QuestionTimer } from "../engine/type/questionTimer.type.ts";

/**
 * Le chrono tel que l'affichent les écrans : son heure de fin, repoussée par le temps ajouté et par les pauses déjà
 * finies. En pause, pausedRemainingMs fige le temps restant, l'heure de fin n'a alors plus de sens
 */
export function buildQuestionTimerDto(timer: QuestionTimer): QuestionTimerDto {
	const totalMs = (timer.durationSeconds + timer.extraSeconds) * 1000;
	const endsAtMs = timer.shownAt.getTime() + totalMs + timer.pausedMs;
	return {
		endsAt: new Date(endsAtMs).toISOString(),
		durationSeconds: timer.durationSeconds + timer.extraSeconds,
		pausedRemainingMs:
			timer.pausedAt === null
				? null
				: Math.max(0, endsAtMs - timer.pausedAt.getTime()),
	};
}
