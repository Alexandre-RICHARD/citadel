import { pluralize } from "@citadel/common/src/universal/string/pluralize";

import { DifficultyArches } from "../../../../components/DifficultyArches";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import { difficulties } from "../../../../helper/difficulty/difficulties";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import type { ImportPreview } from "../../../../helper/import/importPreview.type";
import styles from "./importPreviewPanel.module.scss";

// Au-delà, la liste deviendrait illisible : le reste se résume en un nombre
const MAX_SHOWN_ERRORS = 30;

type Props = {
	preview: ImportPreview;
	isPending: boolean;
	onImport: () => void;
};

// Ce que le fichier va ajouter, thème par thème et niveau par niveau, et ce qui l'empêche encore
export function ImportPreviewPanel({ preview, isPending, onImport }: Props) {
	const hiddenErrorCount = preview.errors.length - MAX_SHOWN_ERRORS;

	return (
		<section
			className={styles.importPreviewPanel}
			aria-label="Aperçu de l'import"
		>
			{preview.themes.length > 0 && (
				<table className={styles.table}>
					<thead>
						<tr>
							<th scope="col">Thème</th>
							{difficulties.map((difficulty) => (
								<th
									key={difficulty}
									scope="col"
									className={styles.numberCell}
								>
									<span className={styles.levelHeader}>
										<DifficultyArches
											difficulty={difficulty}
											size={2}
											label={difficultyLabels[difficulty]}
										/>
									</span>
								</th>
							))}
							<th
								scope="col"
								className={styles.numberCell}
							>
								Total
							</th>
						</tr>
					</thead>
					<tbody>
						{preview.themes.map(({ themeId, theme, countByDifficulty }) => (
							<tr
								key={themeId}
								data-unknown={theme === null || undefined}
							>
								<th scope="row">
									<span className={styles.themeCell}>
										{theme && (
											<ThemeTile
												icon={theme.icon}
												color={theme.color}
												size={2.8}
											/>
										)}
										{theme ? theme.name : `Thème ${themeId} inconnu`}
									</span>
								</th>
								{countByDifficulty.map((count, index) => (
									<td
										key={difficulties[index]}
										className={styles.numberCell}
									>
										{count}
									</td>
								))}
								<td className={`${styles.numberCell} ${styles.total}`}>
									{countByDifficulty.reduce((sum, count) => sum + count, 0)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			)}

			{preview.errors.length > 0 && (
				<div
					className={styles.errors}
					role="alert"
				>
					<p className={styles.errorsTitle}>
						{pluralize(preview.errors.length, "erreur")} à corriger avant
						d’importer
					</p>
					<ul className={styles.errorList}>
						{preview.errors.slice(0, MAX_SHOWN_ERRORS).map((error) => (
							<li key={error}>{error}</li>
						))}
					</ul>
					{hiddenErrorCount > 0 && (
						<p className={globalStyles.hint}>
							Et {hiddenErrorCount}{" "}
							{hiddenErrorCount > 1 ? "autres erreurs" : "autre erreur"}.
						</p>
					)}
				</div>
			)}

			<div className={styles.actions}>
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
					disabled={preview.body === null || isPending}
					onClick={onImport}
				>
					{isPending
						? "Import en cours…"
						: `Importer ${pluralize(preview.questionCount, "question")}`}
				</button>
			</div>
		</section>
	);
}
