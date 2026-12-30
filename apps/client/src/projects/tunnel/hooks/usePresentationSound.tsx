import { useEffect } from "react";

import type { PresentationStep } from "../helper/presentation/presentationStep.type";
import { SceneSoundEnum } from "../helper/sound/sceneSound.enum";
import { playSceneSounds } from "../helper/sound/sceneSounds";

// Une fanfare à l'entrée de chaque équipe, une plus longue quand elles sont toutes réunies
export function usePresentationSound(step: PresentationStep | null): void {
	const isPresenting = step !== null;
	const teamId = step?.teamId ?? null;
	useEffect(() => {
		if (!isPresenting) return;
		playSceneSounds([
			teamId === null ? SceneSoundEnum.ALL_TEAMS : SceneSoundEnum.TEAM_ENTRANCE,
		]);
	}, [isPresenting, teamId]);
}
