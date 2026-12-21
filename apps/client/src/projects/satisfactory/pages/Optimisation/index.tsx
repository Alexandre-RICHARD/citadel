import { useAnalyseFactory } from "../../api/useAnalyseFactory/useAnalyseFactory";
import { IssueLine } from "./IssueLine";
import styles from "./optimisation.module.scss";

export function Optimisation() {
	const { analysis, analysedAt, isError, isAnalysing, analyse } =
		useAnalyseFactory();

	return (
		<div className={styles.optimisation}>
			<header className={styles.header}>
				<button
					type="button"
					className={styles.analyse}
					disabled={isAnalysing}
					onClick={() => {
						void analyse();
					}}
				>
					{isAnalysing ? "Analyse en cours…" : "Analyser l’usine"}
				</button>
				{analysis ? (
					<p>
						{analysis.machineCount} machines, {analysis.issues.length} remarques
						· {new Date(analysedAt).toLocaleTimeString("fr-FR")}
					</p>
				) : (
					<p>
						Suit les convoyeurs d’une machine à l’autre, et compare ce que
						chacune produit à ce que la suivante consomme.
					</p>
				)}
			</header>
			{isError ? (
				<p
					className={styles.error}
					role="alert"
				>
					L’analyse a échoué : vérifiez que la partie est lancée, avec le
					serveur web de Ficsit Remote Monitoring.
				</p>
			) : null}
			{analysis?.issues.length === 0 ? (
				<p>Rien à corriger : toutes les machines sont bien réglées.</p>
			) : null}
			{analysis && analysis.issues.length > 0 ? (
				<>
					<ul className={styles.issues}>
						{analysis.issues.map((issue) => (
							<IssueLine
								key={issue.id}
								issue={issue}
							/>
						))}
					</ul>
					<p className={styles.note}>
						Les réglages conseillés supposent les blocages laissés en l’état :
						après avoir branché une machine, relancez l’analyse avant de régler
						les autres.
					</p>
				</>
			) : null}
		</div>
	);
}
