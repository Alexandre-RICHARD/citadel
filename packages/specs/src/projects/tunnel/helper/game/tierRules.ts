// Les paliers (cahier, §4) : quatre cibles successives, du premier palier choisi à 120 % de la moyenne par équipe.
// Les libellés ne changent pas avec le pourcentage : le premier menu est toujours le plus calme
export const tierRules = {
	count: 4,
	maxPercent: 120,
	labels: [
		{ continue: "Continuer le quiz", stop: "Accepter la fin" },
		{ continue: "Dévorer le quiz", stop: "On n’en peut plus" },
		{
			continue: "Nous sommes ACCROS au quiz",
			stop: "Pitié, qu’on nous sorte de là",
		},
		{ continue: "LA VICTOIRE SERA ÉCRASANTE", stop: "… ☠️" },
	],
} as const;
