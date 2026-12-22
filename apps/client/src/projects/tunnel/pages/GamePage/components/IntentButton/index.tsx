import type { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";
import type { ReactNode } from "react";

import type { GameActionFm } from "../../../../api/model/gameActionFm.type";
import { useHostIntent } from "../../intent/useHostIntent";
import styles from "./intentButton.module.scss";

type Props = {
	intent: HostIntentEnum;
	action: GameActionFm;
	className: string;
	children: ReactNode;
	disabled?: boolean;
};

/**
 * Un bouton de jeu « à vue » : touché, il s'illumine une seconde (à la TV aussi) avant que l'action parte. Le retoucher
 * pendant cette seconde annule ; tout autre bouton est alors inactif
 */
export function IntentButton({
	intent,
	action,
	className,
	children,
	disabled = false,
}: Props) {
	const { pendingIntent, busy, trigger } = useHostIntent();
	const isPending = pendingIntent === intent;

	return (
		<button
			type="button"
			className={`${className} ${styles.intent}`}
			data-pending={isPending || undefined}
			aria-pressed={isPending}
			disabled={disabled || (busy && !isPending)}
			onClick={() => trigger(intent, action)}
		>
			{children}
			{isPending && (
				<span className={styles.cancelHint}>Toucher pour annuler</span>
			)}
		</button>
	);
}
