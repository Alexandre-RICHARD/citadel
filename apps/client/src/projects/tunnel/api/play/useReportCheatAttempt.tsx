import type { ReportCheatAttempt } from "@citadel/specs/src/projects/tunnel/endpoint/play/reportCheatAttempt/reportCheatAttemptEndpoint.interface";
import { ApiPrefixEnum } from "@citadel/specs/src/specUtils/apiPrefix.enum";
import { HttpMethodEnum } from "@citadel/specs/src/specUtils/httpMethod.enum";
import { useEffect, useRef } from "react";

import { fetchHandler } from "../../../../common/api/fetch/fetchHandler";
import { deviceHeaders } from "../../helper/device/deviceHeaders";

/**
 * Signale au serveur, une fois par affichage, qu'un joueur a ouvert une page interdite : le « i » du présentateur
 * rougit. Sans message en cas d'échec : le joueur n'a pas à le savoir
 */
export function useReportCheatAttempt(code: string | null): void {
	const hasReportedRef = useRef(false);
	useEffect(() => {
		if (code === null || hasReportedRef.current) return;
		hasReportedRef.current = true;
		fetchHandler<ReportCheatAttempt>(
			{
				url: `${ApiPrefixEnum.TUNNEL}/play/:code/cheat-attempts`,
				method: HttpMethodEnum.POST,
				protected: false,
				pathParams: { code },
			},
			{ headers: deviceHeaders() },
		).catch(() => {
			// Rien à montrer au joueur
		});
	}, [code]);
}
