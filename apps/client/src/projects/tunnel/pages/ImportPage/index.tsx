import { pluralize } from "@citadel/common/src/universal/string/pluralize";
import { Skeleton } from "@citadel/design-system/src/atoms/Skeleton";
import { FileUp } from "lucide-react";
import { Suspense, useId, useMemo, useRef, useState } from "react";
import { Link } from "react-router";

import { buildFailureMessage } from "../../../../common/api/error/buildFailureMessage";
import { getErrorReason } from "../../../../common/api/error/getErrorReason";
import { QueryErrorBoundary } from "../../../../react/QueryErrorBoundary";
import { useImportQuestions } from "../../api/import/useImportQuestions";
import { useThemeList } from "../../api/theme/useThemeList";
import { tunnelErrorReasons } from "../../api/tunnelErrorReasons";
import { tunnelFieldLabels } from "../../api/tunnelFieldLabels";
import { TopBar } from "../../components/TopBar";
import globalStyles from "../../globalStyles.module.scss";
import { buildImportPreview } from "../../helper/import/buildImportPreview";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { ExportPanel } from "./components/ExportPanel";
import { FormatGuide } from "./components/FormatGuide";
import { ImportPreviewPanel } from "./components/ImportPreviewPanel";
import styles from "./importPage.module.scss";

function ImportZone() {
	const themes = useThemeList();
	const fileInputId = useId();
	const textId = useId();
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [text, setText] = useState("");
	const [importedCount, setImportedCount] = useState<number | null>(null);
	const importQuestions = useImportQuestions();
	const preview = useMemo(
		() => (text.trim() === "" ? null : buildImportPreview(text, themes)),
		[text, themes],
	);

	async function readFile(file: File | undefined): Promise<void> {
		if (!file) return;
		setText(await file.text());
		setImportedCount(null);
		// Le même fichier, corrigé puis rechoisi, doit se relire
		if (fileInputRef.current) fileInputRef.current.value = "";
	}

	function submit(): void {
		if (!preview?.body) return;
		importQuestions.mutate(preview.body, {
			onSuccess: ({ importedQuestionCount }) => {
				setImportedCount(importedQuestionCount);
				setText("");
			},
		});
	}

	return (
		<>
			<FormatGuide themes={themes} />

			<section className={styles.source}>
				<div className={styles.sourceHeader}>
					<label
						className={globalStyles.field}
						htmlFor={textId}
					>
						<span className={styles.sourceTitle}>Le fichier</span>
					</label>
					<label
						className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
						htmlFor={fileInputId}
					>
						<FileUp
							size={18}
							aria-hidden
						/>
						Choisir un fichier .json ou .csv
					</label>
					<input
						ref={fileInputRef}
						id={fileInputId}
						type="file"
						accept=".json,.csv,application/json,text/csv"
						className={styles.fileInput}
						onChange={(event) => {
							void readFile(event.target.files?.[0]);
						}}
					/>
				</div>
				<textarea
					id={textId}
					className={`${globalStyles.input} ${globalStyles.textarea} ${styles.text}`}
					value={text}
					onChange={(event) => {
						setText(event.target.value);
						setImportedCount(null);
					}}
					placeholder="Ou coller le JSON ou le CSV ici"
					spellCheck={false}
					rows={12}
				/>
			</section>

			{importedCount !== null && (
				<p
					className={styles.success}
					role="status"
				>
					{importedCount > 1
						? `${pluralize(importedCount, "question")} importées.`
						: `${pluralize(importedCount, "question")} importée.`}{" "}
					<Link to={TunnelPathEnum.THEMES}>Voir les thèmes</Link>
				</p>
			)}

			{importQuestions.isError && (
				<p
					className={globalStyles.inputError}
					role="alert"
				>
					{buildFailureMessage(
						"importer les questions",
						getErrorReason(importQuestions.error, {
							projectReasons: tunnelErrorReasons,
							fieldLabels: tunnelFieldLabels,
						}),
					)}
				</p>
			)}

			{preview && (
				<ImportPreviewPanel
					preview={preview}
					isPending={importQuestions.isPending}
					onImport={submit}
				/>
			)}

			<ExportPanel themes={themes} />
		</>
	);
}

// Importer des questions d'un coup depuis un fichier JSON ou CSV, avec un aperçu complet avant l'envoi ; exporter sa
// banque dans les mêmes formats
export function ImportPage() {
	return (
		<>
			<TopBar back={{ to: TunnelPathEnum.MENU, label: "Retour au menu" }} />
			<main className={globalStyles.page}>
				<div className={styles.header}>
					<h1 className={globalStyles.pageTitle}>Importer et exporter</h1>
					<p className={globalStyles.pageLead}>
						Un fichier JSON ou CSV, et des dizaines de questions rangées d’un
						coup dans leurs thèmes. Rien ne part avant l’aperçu : erreurs ligne
						par ligne, et le compte de questions par thème et par niveau.
					</p>
				</div>
				<QueryErrorBoundary
					actionLabel="préparer l’import"
					errorReasons={tunnelErrorReasons}
				>
					<Suspense
						fallback={
							<Skeleton label="Chargement des thèmes…">
								<FormatGuide themes={[]} />
							</Skeleton>
						}
					>
						<ImportZone />
					</Suspense>
				</QueryErrorBoundary>
			</main>
		</>
	);
}
