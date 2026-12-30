import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import { findStatsSlideTitle } from "../../helper/stats/findStatsSlideTitle";
import type { StatsSlide as Slide } from "../../helper/stats/statsSlide.type";
import { StatsSlideTypeEnum } from "../../helper/stats/statsSlideType.enum";
import type { StatsTeam } from "../../helper/stats/statsTeam.type";
import { RankingList } from "../RankingList";
import { StatsCursedQuestion } from "../StatsCursedQuestion";
import { StatsFigure } from "../StatsFigure";
import { StatsRace } from "../StatsRace";
import { StatsSteals } from "../StatsSteals";
import { StatsSuccesses } from "../StatsSuccesses";
import { StatsThemes } from "../StatsThemes";
import { StatsTrophy } from "../StatsTrophy";
import styles from "./statsSlide.module.scss";

type Props = {
	slide: Slide;
	teams: readonly StatsTeam[];
	themes: GameStatsFm["themes"];
};

function SlideContent({ slide, teams, themes }: Props) {
	switch (slide.type) {
		case StatsSlideTypeEnum.RANKING:
			return (
				<RankingList
					teams={teams}
					large
				/>
			);
		case StatsSlideTypeEnum.THEMES:
			return (
				<StatsThemes
					themes={slide.themes}
					teams={teams}
				/>
			);
		case StatsSlideTypeEnum.RACE:
			return (
				<StatsRace
					race={slide.race}
					teams={teams}
				/>
			);
		case StatsSlideTypeEnum.STEALS:
			return (
				<StatsSteals
					steals={slide.steals}
					teams={teams}
				/>
			);
		case StatsSlideTypeEnum.SUCCESSES:
			return (
				<StatsSuccesses
					successes={slide.successes}
					teams={teams}
				/>
			);
		case StatsSlideTypeEnum.TROPHY:
			return (
				<StatsTrophy
					trophy={slide.trophy}
					teams={teams}
					themes={themes}
				/>
			);
		case StatsSlideTypeEnum.CURSED_QUESTION:
			return (
				<StatsCursedQuestion
					question={slide.question}
					teams={teams}
					themes={themes}
				/>
			);
		default:
			return <StatsFigure figure={slide.figure} />;
	}
}

/**
 * Un écran du défilé des stats : le même à la TV, sur la tablette et dans le récapitulatif. Ses tailles sont en em :
 * il suit celle de son conteneur
 */
export function StatsSlide({ slide, teams, themes }: Props) {
	return (
		<div className={styles.slide}>
			<h2 className={styles.title}>{findStatsSlideTitle(slide)}</h2>
			<SlideContent
				slide={slide}
				teams={teams}
				themes={themes}
			/>
		</div>
	);
}
