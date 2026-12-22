import { ConfirmDialog } from "@citadel/design-system/src/molecules/ConfirmDialog";
import { DialogChoiceEnum } from "@citadel/specs/src/projects/tunnel/enum/dialogChoice.enum";
import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import type { HostIntentEnum } from "@citadel/specs/src/projects/tunnel/enum/hostIntent.enum";
import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

import { usePlayAction } from "../../../../api/host/usePlayAction";
import { useSendSignal } from "../../../../api/host/useSendSignal";
import type { GameActionFm } from "../../../../api/model/gameActionFm.type";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { hostDialogTexts } from "../../../../helper/game/hostDialogTexts";
import type { DialogRequest } from "../../intent/dialogRequest.type";
import type { HostIntent } from "../../intent/hostIntent.type";
import { HostIntentContext } from "../../intent/hostIntentContext";

// La seconde pendant laquelle la salle voit le bouton touché, et où le présentateur peut encore se raviser
const INTENT_MS = 1000;

type Props = { game: HostGameFm; children: ReactNode };

/**
 * Le jeu « à vue » (cahier, §7) : chaque action importante s'annonce à la TV une seconde avant de partir, et chaque
 * fenêtre de confirmation s'y affiche aussi. Rien n'est enregistré pendant cette seconde : un doigt qui glisse ne
 * révèle aucune réponse. Le délai vit ici, dans la tablette ; le serveur ne fait que relayer
 */
export function HostIntentProvider({ game, children }: Props) {
	const playAction = usePlayAction(game.id);
	const sendSignal = useSendSignal(game.id);
	const [pendingIntent, setPendingIntent] = useState<HostIntentEnum | null>(
		null,
	);
	const [isWaiting, setIsWaiting] = useState(false);
	const [dialog, setDialog] = useState<DialogRequest | null>(null);
	const timeoutRef = useRef<number | null>(null);

	useEffect(
		() => () => {
			if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
		},
		[],
	);

	const busy = isWaiting || dialog !== null || playAction.isPending;

	function playAfterIntent(action: GameActionFm): void {
		setIsWaiting(true);
		timeoutRef.current = window.setTimeout(() => {
			timeoutRef.current = null;
			setIsWaiting(false);
			setPendingIntent(null);
			playAction.mutate(action);
		}, INTENT_MS);
	}

	const intent = useMemo<HostIntent>(
		() => ({
			pendingIntent,
			busy,
			trigger: (touched, action) => {
				if (touched === pendingIntent && timeoutRef.current !== null) {
					window.clearTimeout(timeoutRef.current);
					timeoutRef.current = null;
					setIsWaiting(false);
					setPendingIntent(null);
					sendSignal({ type: GameSignalEnum.CLEAR });
					return;
				}
				if (busy) return;
				setPendingIntent(touched);
				sendSignal({ type: GameSignalEnum.INTENT, intent: touched });
				playAfterIntent(action);
			},
			confirm: (request) => {
				if (busy) return;
				setDialog(request);
				sendSignal({
					type: GameSignalEnum.DIALOG,
					dialog: request.dialog,
					teamId: request.teamId ?? null,
					choice: null,
				});
			},
			play: (action) => {
				if (!busy) playAction.mutate(action);
			},
		}),
		// playAfterIntent ne lit que des refs et des setters stables
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[pendingIntent, busy, sendSignal, playAction.mutate],
	);

	function closeDialog(choice: DialogChoiceEnum): void {
		if (dialog === null) return;
		sendSignal({
			type: GameSignalEnum.DIALOG,
			dialog: dialog.dialog,
			teamId: dialog.teamId ?? null,
			choice,
		});
		setDialog(null);
		if (choice === DialogChoiceEnum.CONFIRM) playAfterIntent(dialog.action);
	}

	const text = dialog === null ? null : hostDialogTexts[dialog.dialog];
	const teamName =
		game.teams.find(({ id }) => id === dialog?.teamId)?.name ?? null;

	return (
		<HostIntentContext value={intent}>
			{children}
			<ConfirmDialog
				open={dialog !== null}
				title={text?.title(teamName) ?? ""}
				description={dialog?.description ?? text?.description ?? ""}
				confirmLabel={text?.confirmLabel ?? ""}
				destructive={text?.destructive ?? false}
				onConfirm={() => closeDialog(DialogChoiceEnum.CONFIRM)}
				onCancel={() => closeDialog(DialogChoiceEnum.CANCEL)}
			/>
		</HostIntentContext>
	);
}
