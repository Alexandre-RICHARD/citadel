import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { Undo2 } from "lucide-react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import { undoLabels } from "../../../../helper/game/undoLabels";
import { computeRemainingSeconds } from "../../../../helper/timer/computeRemainingSeconds";
import { useNow } from "../../../../hooks/useNow";
import { useHostIntent } from "../../intent/useHostIntent";
import styles from "./undoButton.module.scss";

type Props = { game: HostGameFm };

/**
 * Le repentir : la dernière action importante s'annule pendant 10 secondes, décompte à l'appui. Le serveur garde le
 * dernier mot : passé le délai, il refuse, et la console se met à jour
 */
export function UndoButton({ game }: Props) {
	const { busy, play } = useHostIntent();
	const expiresAtMs = game.undoable?.expiresAtMs ?? 0;
	const now = useNow(250, expiresAtMs);
	const remaining = computeRemainingSeconds(expiresAtMs, now);
	if (game.undoable === null || remaining === 0) return null;

	return (
		<button
			type="button"
			className={`${globalStyles.button} ${styles.undo}`}
			disabled={busy}
			onClick={() => play({ type: GameActionEnum.UNDO })}
		>
			<Undo2
				size={20}
				aria-hidden
			/>
			{undoLabels[game.undoable.type] ?? "Annuler"}
			<span className={styles.countdown}>{remaining} s</span>
		</button>
	);
}
