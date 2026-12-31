import { difficultyRules } from "@citadel/specs/src/projects/tunnel/helper/difficulty/difficultyRules";

import { difficulties } from "../../helper/difficulty/difficulties";
import { difficultyLabels } from "../../helper/difficulty/difficultyLabels";
import { DifficultyArches } from "../DifficultyArches";
import styles from "./rulesDetails.module.scss";

type RuleSection = { title: string; rules: string[] };

// Avec le résumé, l'ensemble se lit en 1 minute 30 environ : raccourcir ailleurs avant d'ajouter une règle
const SECTIONS: RuleSection[] = [
	{
		title: "La cagnotte",
		rules: [
			"Une bonne réponse remplit la cagnotte du thème, pas encore le score de l’équipe.",
			"S’arrêter et encaisser la transforme en points acquis : une erreur ne les reprend jamais.",
			"Finir un thème encaisse d’office.",
			"Chaque thème a sa propre cagnotte, visible sur le plateau.",
		],
	},
	{
		title: "Après une erreur",
		rules: [
			"Le tour passe, sans rien encaisser. Les points déjà acquis restent à l’équipe.",
			"La cagnotte attend dans le thème, prête à être volée.",
			"La réponse reste secrète et l’énoncé disparaît : à retenir !",
			"La même question attend la prochaine équipe qui choisit ce thème.",
		],
	},
	{
		title: "Le vol de points",
		rules: [
			"Réussir la question ratée par une autre équipe, puis s’arrêter : toute la cagnotte change de mains.",
			"Exemple : les Bleus laissent 8 points dans « Cinéma ». Les Verts y réussissent la question à 3 points et s’arrêtent : 11 points pour eux.",
		],
	},
	{
		title: "La fin de la partie",
		rules: [
			"Au score cible, les joueurs choisissent d’arrêter ou de continuer.",
			"Une cagnotte pas encaissée est perdue.",
			"Le plus de points gagne. À égalité, un jeu bonus départage.",
		],
	},
];

function RuleCard({ section: { title, rules } }: { section: RuleSection }) {
	return (
		<section className={styles.card}>
			<h2 className={styles.title}>{title}</h2>
			<ul className={styles.rules}>
				{rules.map((rule) => (
					<li key={rule}>{rule}</li>
				))}
			</ul>
		</section>
	);
}

// Les points viennent des règles du moteur : le tableau ne peut pas les contredire
function DifficultyCard() {
	return (
		<section className={styles.card}>
			<h2 className={styles.title}>Les questions</h2>
			<table className={styles.table}>
				<thead>
					<tr>
						<th scope="col">Niveau</th>
						<th scope="col">Points</th>
						<th scope="col">Avec bonus</th>
					</tr>
				</thead>
				<tbody>
					{difficulties.map((difficulty) => {
						const { points } = difficultyRules[difficulty];
						return (
							<tr key={difficulty}>
								<th scope="row">
									<span className={styles.level}>
										<DifficultyArches
											difficulty={difficulty}
											size={2.4}
										/>
										{difficultyLabels[difficulty]}
									</span>
								</th>
								<td>{points}</td>
								<td>{points + 1}</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</section>
	);
}

// Les précisions, sous le résumé en quatre étapes : sur la page des règles et les téléphones, pas à la TV
export function RulesDetails() {
	return (
		<div className={styles.container}>
			<div className={styles.details}>
				<DifficultyCard />
				{SECTIONS.map((section) => (
					<RuleCard
						key={section.title}
						section={section}
					/>
				))}
			</div>
		</div>
	);
}
