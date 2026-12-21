import { useEffect, useRef, useState } from "react";

import { smoothPose } from "../../helper/exploration/smoothPose";
import type { Pose } from "../../type/pose.type";

// Plus les lectures sont espacées, plus la vue glisse lentement de l'une à l'autre : elle ne s'arrête pas entre deux
const SMOOTHING_RATIO = 0.6;

// La vue à chaque image de l'écran, entre deux positions lues dans le jeu
export function useSmoothedPose(target: Pose, refreshDelay: number): Pose {
	const smoothingTimeMs = refreshDelay * SMOOTHING_RATIO;
	const [pose, setPose] = useState(target);
	const targetRef = useRef(target);

	useEffect(() => {
		targetRef.current = target;
	}, [target]);

	useEffect(() => {
		let previousTime = performance.now();
		let frameId = 0;

		function update(time: number): void {
			const elapsedMs = Math.max(0, time - previousTime);
			previousTime = time;
			setPose((current) =>
				smoothPose(current, targetRef.current, elapsedMs, smoothingTimeMs),
			);
			frameId = requestAnimationFrame(update);
		}
		frameId = requestAnimationFrame(update);

		return () => {
			cancelAnimationFrame(frameId);
		};
	}, [smoothingTimeMs]);

	return pose;
}
