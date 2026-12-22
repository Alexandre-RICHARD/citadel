import { describe, expect, it, vi } from "vitest";

import { traceArch } from "./traceArch.ts";

function createRecordingContext() {
	const context = {
		moveTo: vi.fn(),
		lineTo: vi.fn(),
		arc: vi.fn(),
		closePath: vi.fn(),
		beginPath: vi.fn(),
	};
	return {
		context,
		canvasContext: context as unknown as CanvasRenderingContext2D,
	};
}

describe("traceArch.ts", () => {
	describe("path", () => {
		it("SHOULD start at the bottom of the left leg and end at the bottom of the right leg", () => {
			const { context, canvasContext } = createRecordingContext();

			traceArch(canvasContext, { x: 100, y: 50 }, 10, false);

			expect(context.moveTo).toHaveBeenCalledExactlyOnceWith(90, 59);
			expect(context.lineTo).toHaveBeenLastCalledWith(110, 59);
		});

		it("SHOULD top the legs with a half circle that reaches the top of the arch", () => {
			const { context, canvasContext } = createRecordingContext();

			traceArch(canvasContext, { x: 0, y: 0 }, 10, false);

			const [[x, y, radius, startAngle, endAngle]] = context.arc.mock.calls as [
				number,
				number,
				number,
				number,
				number,
			][];
			expect({ x, radius, startAngle, endAngle }).toStrictEqual({
				x: 0,
				radius: 10,
				startAngle: Math.PI,
				endAngle: 0,
			});
			expect(y - radius).toBeCloseTo(-9);
		});

		it("SHOULD close the path WHEN the arch is meant to be filled", () => {
			const { context, canvasContext } = createRecordingContext();

			traceArch(canvasContext, { x: 0, y: 0 }, 10, true);

			expect(context.closePath).toHaveBeenCalledOnce();
		});

		it("SHOULD leave the legs open WHEN the arch is meant to be stroked", () => {
			const { context, canvasContext } = createRecordingContext();

			traceArch(canvasContext, { x: 0, y: 0 }, 10, false);

			expect(context.closePath).not.toHaveBeenCalled();
			expect(context.beginPath).not.toHaveBeenCalled();
		});
	});
});
