import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { useMemo, useState } from "react";

import { useRepeatedSignal } from "../../../api/host/useRepeatedSignal";
import type { HostGameFm } from "../../../api/model/hostGameFm.type";
import type { HostSignalFm } from "../../../api/model/hostSignalFm.type";
import { buildPresentationSteps } from "../../../helper/presentation/buildPresentationSteps";
import type { PresentationStep } from "../../../helper/presentation/presentationStep.type";
import type { TeamPresentation } from "./teamPresentation.type";

export function useTeamPresentation(game: HostGameFm): TeamPresentation {
	const [requested, setRequested] = useState<PresentationStep | null>(null);
	const steps = buildPresentationSteps(game.teams);
	// L'équipe présentée a pu être supprimée entre-temps : la présentation s'arrête
	const index = steps.findIndex(
		({ teamId }) => requested !== null && teamId === requested.teamId,
	);
	const step = steps[index] ?? null;
	const isPresenting = step !== null;
	const teamId = step?.teamId ?? null;

	const signal = useMemo<HostSignalFm | null>(
		() =>
			isPresenting ? { type: GameSignalEnum.TEAM_PRESENTATION, teamId } : null,
		[isPresenting, teamId],
	);
	useRepeatedSignal(game, signal);

	return {
		step,
		previous: steps[index - 1] ?? null,
		next: isPresenting ? (steps[index + 1] ?? null) : null,
		start: () => setRequested(steps[0] ?? null),
		goTo: setRequested,
		stop: () => setRequested(null),
	};
}
