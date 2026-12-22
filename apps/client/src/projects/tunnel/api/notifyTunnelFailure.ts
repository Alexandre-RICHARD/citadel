import { buildFailureMessage } from "../../../common/api/error/buildFailureMessage";
import { getErrorReason } from "../../../common/api/error/getErrorReason";
import { notifyMutationFailure } from "../../../common/api/mutation/notifyMutationFailure";
import { tunnelErrorReasons } from "./tunnelErrorReasons";
import { tunnelFieldLabels } from "./tunnelFieldLabels";

// L'échec d'une action non optimiste (tirage, lancement, action de jeu), annoncé comme les autres : « Impossible de … »
export function notifyTunnelFailure(actionLabel: string, error: unknown): void {
	notifyMutationFailure({
		message: buildFailureMessage(
			actionLabel,
			getErrorReason(error, {
				projectReasons: tunnelErrorReasons,
				fieldLabels: tunnelFieldLabels,
			}),
		),
	});
}
