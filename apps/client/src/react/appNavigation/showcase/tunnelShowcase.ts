import { TransitionEffectEnum } from "../projectTransition/transitionEffect.enum";
import { BackgroundEffectEnum } from "./backgroundEffect.enum";
import type { ProjectShowcase } from "./projectShowcase.type";

export const tunnelShowcase: ProjectShowcase = {
	kicker: "Soirée · Quiz par équipes",
	lead: "Un quiz de plateau télé pour le salon : la TV pour les joueurs, une tablette pour le présentateur, et des points qu’il faut oser encaisser.",
	facts: [
		{
			title: "À quoi ça sert",
			text: "Animer une soirée quiz entre amis sans fiches ni tableur : les questions, le chrono, les scores et les écrans suivent tout seuls.",
		},
		{
			title: "Pour qui",
			text: "Le présentateur prépare ses thèmes et ses questions avec un compte. Les joueurs, eux, rejoignent la partie avec un simple code, sans rien installer.",
		},
		{
			title: "Comment ça marche",
			text: "Chaque bonne réponse fait avancer dans le tunnel d’un thème et grossir la cagnotte. Continuer ou s’arrêter : une erreur, et l’équipe suivante peut tout rafler.",
		},
	],
	tip: "plus on avance dans le tunnel, plus les questions rapportent… et plus la chute fait mal.",
	progress: 25,
	requiresAuth: true,
	backgroundEffect: BackgroundEffectEnum.Arches,
	transitionEffect: TransitionEffectEnum.Arches,
};
