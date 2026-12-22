import { describe, expect, it } from "vitest";

import { buildQuestionTimerDto } from "./buildQuestionTimerDto.ts";

const SHOWN_AT = new Date("2026-12-31T22:00:00.000Z");

describe("buildQuestionTimerDto.ts", () => {
	describe("end of the timer", () => {
		it("SHOULD push the end back by the added time and the finished pauses WHEN the timer runs", () => {
			const dto = buildQuestionTimerDto({
				shownAt: SHOWN_AT,
				durationSeconds: 60,
				pausedAt: null,
				pausedMs: 10_000,
				extraSeconds: 30,
			});

			expect(dto).toEqual({
				endsAt: "2026-12-31T22:01:40.000Z",
				durationSeconds: 90,
				pausedRemainingMs: null,
			});
		});

		it("SHOULD freeze the remaining time WHEN the timer is paused", () => {
			const dto = buildQuestionTimerDto({
				shownAt: SHOWN_AT,
				durationSeconds: 60,
				pausedAt: new Date("2026-12-31T22:00:20.000Z"),
				pausedMs: 0,
				extraSeconds: 0,
			});

			expect(dto.pausedRemainingMs).toBe(40_000);
		});
	});
});
