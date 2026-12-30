import { useEffect } from "react";

import { SceneSoundEnum } from "../helper/sound/sceneSound.enum";
import { playSceneSounds } from "../helper/sound/sceneSounds";
import type { StatsSlide } from "../helper/stats/statsSlide.type";
import { StatsSlideTypeEnum } from "../helper/stats/statsSlideType.enum";

// Un roulement et une note à la remise de chaque trophée ; les graphiques et les chiffres restent silencieux
export function useStatsSound(
	slide: StatsSlide | undefined,
	slideIndex: number | null,
): void {
	const isTrophy =
		slide?.type === StatsSlideTypeEnum.TROPHY ||
		slide?.type === StatsSlideTypeEnum.CURSED_QUESTION;
	useEffect(() => {
		if (isTrophy) playSceneSounds([SceneSoundEnum.TROPHY]);
	}, [isTrophy, slideIndex]);
}
