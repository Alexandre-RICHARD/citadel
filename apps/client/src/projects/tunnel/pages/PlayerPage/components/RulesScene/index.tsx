import { Arches } from "../../../../components/Arches";
import styles from "./rulesScene.module.scss";

const STEPS = [
	{
		title: "Choisir un thème",
		text: "Chaque équipe joue à son tour. Elle choisit un thème qui n’est pas terminé.",
	},
	{
		title: "Répondre",
		text: "Les questions vont de la plus facile à la plus dure : 1, 2, 3 puis 5 points. Une réponse remarquable rapporte un point de bonus.",
	},
	{
		title: "Continuer ou s’arrêter",
		text: "Une bonne réponse remplit la cagnotte du thème. S’arrêter, c’est encaisser la cagnotte. Continuer, c’est tenter la question suivante.",
	},
	{
		title: "Se tromper",
		text: "Une erreur ne détruit rien : la cagnotte reste dans le thème, pour la prochaine équipe qui réussira la question.",
	},
];

// Le principe du jeu, en quatre étapes, avec les arches du niveau
export function RulesScene() {
	return (
		<div className={styles.rules}>
			<h1 className={styles.title}>Les règles du Tunnel</h1>
			<ol className={styles.steps}>
				{STEPS.map((step, index) => (
					<li
						key={step.title}
						className={styles.step}
					>
						<Arches
							lit={index + 1}
							size={2.4}
							unit="em"
						/>
						<h2 className={styles.stepTitle}>{step.title}</h2>
						<p className={styles.text}>{step.text}</p>
					</li>
				))}
			</ol>
		</div>
	);
}
