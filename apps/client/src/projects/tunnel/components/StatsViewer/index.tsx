import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import type { GameStatsFm } from "../../api/model/gameStatsFm.type";
import globalStyles from "../../globalStyles.module.scss";
import type { StatsSlide as Slide } from "../../helper/stats/statsSlide.type";
import type { StatsTeam } from "../../helper/stats/statsTeam.type";
import { StatsSlide } from "../StatsSlide";
import styles from "./statsViewer.module.scss";

type Props = {
	slides: readonly Slide[];
	index: number;
	onChange: (index: number) => void;
	teams: readonly StatsTeam[];
	themes: GameStatsFm["themes"];
	// Un bouton de plus à côté de la navigation
	action?: ReactNode;
};

// Le défilé des stats, écran par écran, avec ses boutons ; ils restent en haut, à la même place d'un écran à l'autre
export function StatsViewer({
	slides,
	index,
	onChange,
	teams,
	themes,
	action,
}: Props) {
	const slide = slides[index];
	if (slide === undefined) return null;
	const button = `${globalStyles.button} ${globalStyles.buttonGhost}`;
	return (
		<div
			className={styles.viewer}
			role="group"
			aria-label="Stats de la partie"
		>
			<div className={styles.navigation}>
				<button
					type="button"
					className={button}
					disabled={index === 0}
					onClick={() => onChange(index - 1)}
				>
					<ChevronLeft
						size={18}
						aria-hidden
					/>
					Précédent
				</button>
				<span className={styles.position}>
					{index + 1} / {slides.length}
				</span>
				<button
					type="button"
					className={button}
					disabled={index === slides.length - 1}
					onClick={() => onChange(index + 1)}
				>
					Suivant
					<ChevronRight
						size={18}
						aria-hidden
					/>
				</button>
				{action}
			</div>
			<div
				className={styles.slide}
				aria-live="polite"
			>
				<StatsSlide
					key={index}
					slide={slide}
					teams={teams}
					themes={themes}
				/>
			</div>
		</div>
	);
}
