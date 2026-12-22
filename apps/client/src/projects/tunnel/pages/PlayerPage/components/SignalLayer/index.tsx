import { DialogChoiceEnum } from "@citadel/specs/src/projects/tunnel/enum/dialogChoice.enum";
import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";

import type { GameSignalFm } from "../../../../api/model/gameSignalFm.type";
import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { hostDialogTexts } from "../../../../helper/game/hostDialogTexts";
import { hostIntentLabels } from "../../../../helper/game/hostIntentLabels";
import { useNow } from "../../../../hooks/useNow";
import styles from "./signalLayer.module.scss";

type Props = { game: PublicGameFm; received: GameSignalFm | null };

// Un bouton touché s'efface de lui-même si l'action n'arrive pas (réseau coupé, action refusée)
const INTENT_VISIBLE_MS = 3000;
// Le choix touché dans une fenêtre reste illuminé une seconde, puis la fenêtre se ferme
const CHOICE_VISIBLE_MS = 1200;
const REFRESH_MS = 200;

// Les intentions déjà montrées par la scène elle-même (les boutons du menu de palier)
const SHOWN_BY_SCENE = new Set([
	HostIntentEnum.CONTINUE_TIER,
	HostIntentEnum.ACCEPT_END,
]);

/**
 * Ce que la salle voit des gestes du présentateur, par-dessus la scène : le bouton touché pendant sa seconde
 * d'intention, et les fenêtres de confirmation avec leurs deux boutons
 */
export function SignalLayer({ game, received }: Props) {
	const now = useNow(
		REFRESH_MS,
		received === null ? 0 : received.receivedAtMs + INTENT_VISIBLE_MS,
	);
	if (received === null) return null;
	const { signal, receivedAtMs } = received;
	const age = now - receivedAtMs;

	if (signal.type === GameSignalEnum.INTENT) {
		if (age > INTENT_VISIBLE_MS || SHOWN_BY_SCENE.has(signal.intent))
			return null;
		return (
			<div
				className={styles.intent}
				role="status"
			>
				{hostIntentLabels[signal.intent]}…
			</div>
		);
	}

	if (signal.type !== GameSignalEnum.DIALOG) return null;
	if (signal.choice !== null && age > CHOICE_VISIBLE_MS) return null;
	const text = hostDialogTexts[signal.dialog];
	const teamName =
		game.teams.find(({ id }) => id === signal.teamId)?.name ?? null;

	return (
		<div className={styles.backdrop}>
			<div
				className={styles.dialog}
				role="alertdialog"
				aria-label={text.title(teamName)}
			>
				<p className={styles.title}>{text.title(teamName)}</p>
				<div className={styles.buttons}>
					<span
						className={styles.button}
						data-touched={
							signal.choice === DialogChoiceEnum.CANCEL || undefined
						}
					>
						Annuler
					</span>
					<span
						className={`${styles.button} ${styles.confirm}`}
						data-destructive={text.destructive || undefined}
						data-touched={
							signal.choice === DialogChoiceEnum.CONFIRM || undefined
						}
					>
						{text.confirmLabel}
					</span>
				</div>
			</div>
		</div>
	);
}
