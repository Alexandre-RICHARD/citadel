import { roundNumber } from "@citadel/common/src/universal/number/roundNumber";
import { MapPin } from "lucide-react";

import { createPing } from "../../api/createPing";
import type { FactoryIssue } from "../../type/factoryIssue.type";
import { ISSUE_KIND_LABELS } from "./issueKindLabels";
import styles from "./optimisation.module.scss";

type Props = {
	issue: FactoryIssue;
};

function formatSpeed(speed: number): string {
	return `${speed.toLocaleString("fr-FR", { maximumFractionDigits: 4 })} %`;
}

export function IssueLine({
	issue: { kind, name, itemName, explanation, advice, location },
}: Props) {
	const { label, severity } = ISSUE_KIND_LABELS[kind];

	return (
		<li
			className={styles.issue}
			data-severity={severity}
		>
			<span className={styles.kind}>{label}</span>
			<div>
				<p className={styles.machine}>
					{name}
					{itemName === undefined ? null : <span> · {itemName}</span>}
				</p>
				<p className={styles.explanation}>{explanation}</p>
			</div>
			<p className={styles.advice}>
				{advice ? (
					<>
						{formatSpeed(advice.currentSpeed)} →{" "}
						<strong>{formatSpeed(advice.advisedSpeed)}</strong>
					</>
				) : null}
			</p>
			<button
				type="button"
				className={styles.ping}
				title="Poser un ping dans le jeu"
				onClick={() => {
					createPing(location);
				}}
			>
				<MapPin size={15} />
				{roundNumber(location.x / 100, 0)}, {roundNumber(location.y / 100, 0)}
			</button>
		</li>
	);
}
