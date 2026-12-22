import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { Check } from "lucide-react";
import { useId } from "react";

import { tunnelPalette } from "../../helper/palette/tunnelPalette";
import { useTunnelColor } from "../../hooks/useTunnelColor";
import styles from "./colorPicker.module.scss";

type SwatchProps = {
	name: string;
	color: TunnelColorEnum;
	isSelected: boolean;
	isTaken: boolean;
	onSelect: () => void;
};

function Swatch({ name, color, isSelected, isTaken, onSelect }: SwatchProps) {
	const { hue, content } = useTunnelColor(color);
	return (
		<label
			className={styles.swatch}
			style={{ background: hue, color: content }}
			title={tunnelPalette[color].label}
			data-taken={isTaken || undefined}
		>
			<input
				type="radio"
				name={name}
				className={styles.radio}
				checked={isSelected}
				disabled={isTaken}
				onChange={onSelect}
				aria-label={tunnelPalette[color].label}
			/>
			{isSelected && (
				<Check
					size={20}
					strokeWidth={3}
					aria-hidden
				/>
			)}
		</label>
	);
}

type Props = {
	label: string;
	value: TunnelColorEnum;
	onChange: (color: TunnelColorEnum) => void;
	// Déjà prises (par une autre équipe de la partie) : visibles mais pas sélectionnables
	takenColors?: readonly TunnelColorEnum[];
};

// Les dix couleurs de la palette du Tunnel, en pastilles
export function ColorPicker({
	label,
	value,
	onChange,
	takenColors = [],
}: Props) {
	const name = useId();
	return (
		<fieldset className={styles.colorPicker}>
			<legend className={styles.legend}>
				{label} : {tunnelPalette[value].label}
			</legend>
			<div className={styles.swatches}>
				{Object.values(TunnelColorEnum).map((color) => (
					<Swatch
						key={color}
						name={name}
						color={color}
						isSelected={color === value}
						isTaken={color !== value && takenColors.includes(color)}
						onSelect={() => onChange(color)}
					/>
				))}
			</div>
		</fieldset>
	);
}
