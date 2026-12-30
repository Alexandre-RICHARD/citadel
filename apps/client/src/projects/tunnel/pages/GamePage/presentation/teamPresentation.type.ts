import type { PresentationStep } from "../../../helper/presentation/presentationStep.type";

// La présentation des équipes, pilotée par le présentateur avant le lancement. step : vide si elle n'est pas en cours ;
// previous et next : vides au bout de la liste
export type TeamPresentation = {
	step: PresentationStep | null;
	previous: PresentationStep | null;
	next: PresentationStep | null;
	start: () => void;
	goTo: (step: PresentationStep) => void;
	stop: () => void;
};
