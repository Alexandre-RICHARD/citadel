import { useState } from "react";

type Props = {
	id: string;
	value: string;
	className?: string;
	type?: "text" | "number";
	min?: number;
	max?: number;
	maxLength?: number;
	// Reçoit la saisie à la sortie du champ ; false la refuse, et le champ reprend sa valeur
	onCommit: (draft: string) => boolean;
};

/**
 * Un champ enregistré à sa sortie, pas à chaque lettre : la TV suit sans afficher une frappe en cours. L'appelant lui
 * donne value pour key, afin qu'il reparte de la valeur du serveur dès qu'elle change
 */
export function CommitOnBlurInput({
	id,
	value,
	className,
	type = "text",
	min,
	max,
	maxLength,
	onCommit,
}: Props) {
	const [draft, setDraft] = useState(value);
	return (
		<input
			id={id}
			className={className}
			type={type}
			inputMode={type === "number" ? "numeric" : undefined}
			min={min}
			max={max}
			maxLength={maxLength}
			value={draft}
			onChange={(event) => setDraft(event.target.value)}
			onBlur={() => {
				if (!onCommit(draft)) setDraft(value);
			}}
		/>
	);
}
