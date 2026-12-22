import { Link } from "react-router";

import { useReportCheatAttempt } from "../../api/play/useReportCheatAttempt";
import { Arches } from "../../components/Arches";
import globalStyles from "../../globalStyles.module.scss";
import { buildPlayPath } from "../../routing/buildPlayPath";
import styles from "./triedPage.module.scss";

type Props = { code: string | null };

/**
 * « Bien essayé » : un joueur a ouvert une page interdite (celles du présentateur, ou une question pas encore
 * validée). Rien ne fuit, la tentative est signalée au présentateur, dont le « i » rougit. L'application est une page
 * unique : c'est l'appel au serveur qui porte le refus, pas le code HTTP de la page
 */
export function TriedPage({ code }: Props) {
	useReportCheatAttempt(code);

	return (
		<main className={styles.page}>
			<Arches
				lit={4}
				size={9}
			/>
			<h1 className={styles.title}>Bien essayé</h1>
			<p className={styles.text}>
				Cette page n’est pas pour vous. Le présentateur vient d’être prévenu.
			</p>
			{code !== null && (
				<Link
					to={buildPlayPath(code)}
					className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
				>
					Revenir à la partie
				</Link>
			)}
		</main>
	);
}
