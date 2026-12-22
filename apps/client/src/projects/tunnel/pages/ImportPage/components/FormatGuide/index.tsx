import { Check, Copy } from "lucide-react";
import { useState } from "react";

import type { ThemeFm } from "../../../../api/model/themeFm.type";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import { buildImportExample } from "../../../../helper/import/buildImportExample";
import styles from "./formatGuide.module.scss";

const EXAMPLE_THEME_ID = 12;

type Props = {
	themes: ThemeFm[];
};

// Le format du fichier, un exemple à copier, et l'identifiant de chaque thème : les questions s'y rattachent par lui
export function FormatGuide({ themes }: Props) {
	const [isCopied, setIsCopied] = useState(false);
	const usableThemes = themes.filter(({ isTemporary }) => !isTemporary);
	const example = buildImportExample(usableThemes[0]?.id ?? EXAMPLE_THEME_ID);

	async function copyExample(): Promise<void> {
		await navigator.clipboard.writeText(example);
		setIsCopied(true);
	}

	return (
		<section className={styles.formatGuide}>
			<div className={styles.column}>
				<h2 className={styles.title}>Le format</h2>
				<ul className={styles.rules}>
					<li>
						<code>difficulty</code> : 1 facile, 2 intermédiaire, 3 difficile, 4
						extrême.
					</li>
					<li>
						<code>statement</code> et <code>answer</code> sont obligatoires ;{" "}
						<code>explanation</code> est facultative, en Markdown.
					</li>
					<li>
						Chaque bloc vise un thème par son identifiant, jamais par son nom :
						créer le thème avant d’importer.
					</li>
					<li>2000 questions au plus par fichier. Rien n’est dédoublonné.</li>
					<li>
						En CSV : une ligne par question, séparée par des points-virgules,
						avec en première ligne{" "}
						<code>theme_id;difficulty;statement;answer;explanation</code>. Un
						export se réimporte tel quel : ses colonnes en plus sont ignorées.
					</li>
				</ul>
				<div className={styles.exampleHeader}>
					<h3 className={styles.subtitle}>Exemple</h3>
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
						onClick={() => {
							void copyExample();
						}}
					>
						{isCopied ? (
							<Check
								size={16}
								aria-hidden
							/>
						) : (
							<Copy
								size={16}
								aria-hidden
							/>
						)}
						{isCopied ? "Copié" : "Copier l’exemple"}
					</button>
				</div>
				<pre className={styles.example}>{example}</pre>
			</div>
			<div className={styles.column}>
				<h2 className={styles.title}>Identifiants des thèmes</h2>
				{usableThemes.length === 0 ? (
					<p className={globalStyles.hint}>
						Aucun thème pour l’instant : en créer un d’abord.
					</p>
				) : (
					<ul className={styles.themeIds}>
						{usableThemes.map((theme) => (
							<li
								key={theme.id}
								className={styles.themeId}
							>
								<ThemeTile
									icon={theme.icon}
									color={theme.color}
									size={2.8}
								/>
								<span className={styles.themeName}>{theme.name}</span>
								<code className={styles.idValue}>{theme.id}</code>
							</li>
						))}
					</ul>
				)}
			</div>
		</section>
	);
}
