import { sortByPlayOrder } from "../game/sortByPlayOrder";
import type { PresentationStep } from "./presentationStep.type";

type Team = { id: number; playOrder: number };

// Une équipe à la fois, dans l'ordre de passage, puis toutes réunies
export function buildPresentationSteps(
	teams: readonly Team[],
): PresentationStep[] {
	return [
		...sortByPlayOrder(teams).map(({ id }) => ({ teamId: id })),
		{ teamId: null },
	];
}
