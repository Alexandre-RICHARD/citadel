import { IconButton } from "@citadel/design-system/src/atoms/IconButton";
import { RangeInput } from "@citadel/design-system/src/atoms/RangeInput";
import { Timer } from "lucide-react";
import { useState } from "react";

import { REFRESH_DELAY_LIMITS } from "../../helper/exploration/refreshDelayLimits";
import type { RefreshDelays } from "../../helper/exploration/refreshDelays.type";
import styles from "./exploration.module.scss";

const MS_PER_SECOND = 1000;

type Props = {
	delays: RefreshDelays;
	onChange: (delays: RefreshDelays) => void;
};

export function RefreshSettings({ delays, onChange }: Props) {
	const [isOpen, setIsOpen] = useState(false);
	const { player, collectibles } = REFRESH_DELAY_LIMITS;

	return (
		<div className={styles.refreshSettings}>
			<IconButton
				icon={Timer}
				label="Délais de mise à jour"
				pressed={isOpen}
				onClick={() => {
					setIsOpen(!isOpen);
				}}
			/>
			{isOpen ? (
				<div className={styles.refreshPanel}>
					<RangeInput
						label="Position du joueur"
						unit="s"
						value={delays.player / MS_PER_SECOND}
						min={player.min / MS_PER_SECOND}
						max={player.max / MS_PER_SECOND}
						step={player.step / MS_PER_SECOND}
						onChange={(seconds) => {
							onChange({
								...delays,
								player: Math.round(seconds * MS_PER_SECOND),
							});
						}}
					/>
					<RangeInput
						label="Objets et ennemis"
						unit="s"
						value={delays.collectibles / MS_PER_SECOND}
						min={collectibles.min / MS_PER_SECOND}
						max={collectibles.max / MS_PER_SECOND}
						step={collectibles.step / MS_PER_SECOND}
						onChange={(seconds) => {
							onChange({
								...delays,
								collectibles: Math.round(seconds * MS_PER_SECOND),
							});
						}}
					/>
				</div>
			) : null}
		</div>
	);
}
