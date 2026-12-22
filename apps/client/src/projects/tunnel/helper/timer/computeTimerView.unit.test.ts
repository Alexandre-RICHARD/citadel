import { describe, expect, it } from "vitest";

import { computeTimerView } from "./computeTimerView";

describe("computeTimerView.ts", () => {
	describe("running and paused", () => {
		it("SHOULD count down from the end time WHEN the timer runs", () => {
			const view = computeTimerView(
				{ endsAtMs: 30_000, durationSeconds: 30, pausedRemainingMs: null },
				15_000,
			);

			expect(view).toEqual({ remainingSeconds: 15, progress: 0.5 });
		});

		it("SHOULD freeze the remaining time WHEN the timer is paused", () => {
			const view = computeTimerView(
				{ endsAtMs: 30_000, durationSeconds: 30, pausedRemainingMs: 6000 },
				29_000,
			);

			expect(view).toEqual({ remainingSeconds: 6, progress: 0.2 });
		});

		it("SHOULD stop at zero WHEN the time is over", () => {
			const view = computeTimerView(
				{ endsAtMs: 30_000, durationSeconds: 30, pausedRemainingMs: null },
				40_000,
			);

			expect(view).toEqual({ remainingSeconds: 0, progress: 0 });
		});
	});
});
