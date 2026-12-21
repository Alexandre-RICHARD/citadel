// Morceaux des noms de classe du jeu : chaque famille a plusieurs variantes (alpha, nucléaire, bébé…)
const ENEMY_FAMILIES = [
	{ classNamePart: "Hog", name: "Sanglier extraterrestre" },
	{ classNamePart: "Spitter", name: "Cracheur" },
	{ classNamePart: "Stinger", name: "Dardeuse" },
	{ classNamePart: "Hatcher", name: "Écloseur" },
	{ classNamePart: "Crab", name: "Crabe volant" },
];

// undefined pour une créature inoffensive : oiseau, girafe, lézard…
export function getEnemyName(className: string): string | undefined {
	return ENEMY_FAMILIES.find(({ classNamePart }) =>
		className.includes(classNamePart),
	)?.name;
}
