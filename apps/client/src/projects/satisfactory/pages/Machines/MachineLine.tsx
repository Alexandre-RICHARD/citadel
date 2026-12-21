import { roundNumber } from "@citadel/common/src/universal/number/roundNumber";

import { createPing } from "../../api/createPing";
import type { DisplayableMachines } from "./displayableMachines.type";
import styles from "./machines.module.scss";

type Props = {
	machines: DisplayableMachines[];
};

export function MachineLine({ machines }: Props) {
	return machines.map((oneMachine) => {
		return (
			<tr key={oneMachine.id}>
				<td>{oneMachine.name}</td>
				<td>{roundNumber(oneMachine.overclocking, 2)} %</td>
				<td>{roundNumber(oneMachine.efficiency, 2)} %</td>
				<td>
					{oneMachine.powerConsumption
						? roundNumber(oneMachine.powerConsumption, 2)
						: "N/A"}{" "}
					Mw
				</td>
				<td>
					{oneMachine.powerProduction
						? roundNumber(oneMachine.powerProduction, 2)
						: "N/A"}{" "}
					Mw
				</td>
				<td
					className={styles.locationPingButton}
					onClick={() => {
						createPing(oneMachine.location);
					}}
				>{`${roundNumber(oneMachine.location.x / 100, 2)}, ${roundNumber(oneMachine.location.y / 100, 2)}`}</td>
			</tr>
		);
	});
}
