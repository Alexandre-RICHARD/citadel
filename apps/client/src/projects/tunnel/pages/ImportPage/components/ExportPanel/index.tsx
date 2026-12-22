import { FileDown } from "lucide-react";
import { useId, useState } from "react";

import type { ThemeFm } from "../../../../api/model/themeFm.type";
import { useLoadQuestionsOfThemes } from "../../../../api/question/useLoadQuestionsOfThemes";
import globalStyles from "../../../../globalStyles.module.scss";
import { buildExportCsv } from "../../../../helper/export/buildExportCsv";
import { buildExportJson } from "../../../../helper/export/buildExportJson";
import { downloadBlob } from "../../../../helper/recap/downloadBlob";
import { toFileName } from "../../../../helper/recap/toFileName";
import styles from "./exportPanel.module.scss";

type Props = { themes: readonly ThemeFm[] };

type Format = "json" | "csv";

const ALL_THEMES = "all";

/**
 * Exporter toute ma banque ou un seul thème, en JSON (pour une IA, ou pour réimporter) ou en CSV (pour un tableur).
 * Seuls les thèmes où j'ai des questions sont proposés
 */
export function ExportPanel({ themes }: Props) {
	const selectId = useId();
	const loadQuestions = useLoadQuestionsOfThemes();
	const [choice, setChoice] = useState(ALL_THEMES);
	const [isExporting, setIsExporting] = useState(false);
	const withQuestions = themes.filter(
		({ questionCount, isTemporary }) => questionCount > 0 && !isTemporary,
	);

	async function exportAs(format: Format): Promise<void> {
		const selected =
			choice === ALL_THEMES
				? withQuestions
				: withQuestions.filter(({ id }) => String(id) === choice);
		const questions = await loadQuestions(selected.map(({ id }) => id));
		const exported = selected.map(({ id, name }) => ({
			id,
			name,
			questions: questions.get(id) ?? [],
		}));
		const title =
			selected.length === 1 && choice !== ALL_THEMES
				? `le-tunnel-${selected[0]?.name ?? ""}`
				: "le-tunnel-banque";
		downloadBlob(
			format === "json"
				? new Blob([buildExportJson(exported)], { type: "application/json" })
				: new Blob([buildExportCsv(exported)], {
						type: "text/csv;charset=utf-8",
					}),
			toFileName(title, format),
		);
	}

	function start(format: Format): void {
		setIsExporting(true);
		void exportAs(format).finally(() => setIsExporting(false));
	}

	return (
		<section className={styles.panel}>
			<h2 className={styles.title}>Exporter</h2>
			{withQuestions.length === 0 ? (
				<p className={globalStyles.emptyState}>
					Aucune question à exporter pour l’instant.
				</p>
			) : (
				<div className={styles.row}>
					<label
						className={globalStyles.field}
						htmlFor={selectId}
					>
						Questions à exporter
						<select
							id={selectId}
							className={globalStyles.input}
							value={choice}
							onChange={(event) => setChoice(event.target.value)}
						>
							<option value={ALL_THEMES}>Toute ma banque</option>
							{withQuestions.map((theme) => (
								<option
									key={theme.id}
									value={String(theme.id)}
								>
									{theme.name} ({theme.questionCount})
								</option>
							))}
						</select>
					</label>
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
						disabled={isExporting}
						onClick={() => start("json")}
					>
						<FileDown
							size={18}
							aria-hidden
						/>
						Exporter en JSON
					</button>
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
						disabled={isExporting}
						onClick={() => start("csv")}
					>
						<FileDown
							size={18}
							aria-hidden
						/>
						Exporter en CSV
					</button>
				</div>
			)}
		</section>
	);
}
