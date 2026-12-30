import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { useEffect, useState } from "react";

import { useSendSignal } from "../../../api/host/useSendSignal";
import type { HostGameFm } from "../../../api/model/hostGameFm.type";
import { buildPresentationSteps } from "../../../helper/presentation/buildPresentationSteps";
import type { PresentationStep } from "../../../helper/presentation/presentationStep.type";
import type { TeamPresentation } from "./teamPresentation.type";

/**
 * L'étape en cours vit ici, dans la tablette ; le serveur ne fait que relayer. Elle est renvoyée à chaque nouvel état de
 * la partie : une TV rechargée en pleine présentation la reprend
 */
export function useTeamPresentation(game: HostGameFm): TeamPresentation {
	const sendSignal = useSendSignal(game.id);
	const [requested, setRequested] = useState<PresentationStep | null>(null);
	const steps = buildPresentationSteps(game.teams);
	// L'équipe présentée a pu être supprimée entre-temps : la présentation s'arrête
	const index = steps.findIndex(
		({ teamId }) => requested !== null && teamId === requested.teamId,
	);
	const step = steps[index] ?? null;
	const isPresenting = step !== null;
	const teamId = step?.teamId ?? null;
	const presentedGame = isPresenting ? game : null;

	// Sans présentation, CLEAR dès l'ouverture de la page : une tablette rechargée a oublié la sienne, pas la TV
	useEffect(() => {
		sendSignal(
			isPresenting
				? { type: GameSignalEnum.TEAM_PRESENTATION, teamId }
				: { type: GameSignalEnum.CLEAR },
		);
	}, [sendSignal, isPresenting, teamId, presentedGame]);

	useEffect(
		() => () => sendSignal({ type: GameSignalEnum.CLEAR }),
		[sendSignal],
	);

	return {
		step,
		previous: steps[index - 1] ?? null,
		next: isPresenting ? (steps[index + 1] ?? null) : null,
		start: () => setRequested(steps[0] ?? null),
		goTo: setRequested,
		stop: () => setRequested(null),
	};
}
