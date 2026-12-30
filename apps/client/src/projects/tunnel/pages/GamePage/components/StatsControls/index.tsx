import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { X } from "lucide-react";
import { useMemo } from "react";

import { useRepeatedSignal } from "../../../../api/host/useRepeatedSignal";
import type { GameStatsFm } from "../../../../api/model/gameStatsFm.type";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import type { HostSignalFm } from "../../../../api/model/hostSignalFm.type";
import { StatsViewer } from "../../../../components/StatsViewer";
import globalStyles from "../../../../globalStyles.module.scss";
import { buildStatsSlides } from "../../../../helper/stats/buildStatsSlides";

type Props = {
	game: HostGameFm;
	stats: GameStatsFm;
	index: number;
	onChange: (index: number) => void;
	onStop: () => void;
};

// Le défilé des stats, vu de la tablette : la TV montre le même écran, à chaque « Suivant »
export function StatsControls({ game, stats, index, onChange, onStop }: Props) {
	const signal = useMemo<HostSignalFm>(
		() => ({ type: GameSignalEnum.STATS, slideIndex: index }),
		[index],
	);
	useRepeatedSignal(game, signal);

	return (
		<StatsViewer
			slides={buildStatsSlides(stats)}
			index={index}
			onChange={onChange}
			teams={game.teams}
			themes={stats.themes}
			action={
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
					onClick={onStop}
				>
					<X
						size={18}
						aria-hidden
					/>
					Terminer les stats
				</button>
			}
		/>
	);
}
