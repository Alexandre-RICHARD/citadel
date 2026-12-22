// Un exemple de fichier, rattaché à un vrai thème du compte quand il en a un : à copier pour le compléter
export function buildImportExample(themeId: number): string {
	return JSON.stringify(
		{
			format: "le-tunnel",
			version: 1,
			themes: [
				{
					theme_id: themeId,
					questions: [
						{
							difficulty: 1,
							statement:
								"Quel film de 1997 raconte le naufrage d'un paquebot ?",
							answer: "Titanic",
							explanation: "Réalisé par **James Cameron**.",
						},
						{
							difficulty: 3,
							statement: "Quel réalisateur a tourné « Le Voyage de Chihiro » ?",
							answer: "Hayao Miyazaki",
						},
					],
				},
			],
		},
		null,
		2,
	);
}
