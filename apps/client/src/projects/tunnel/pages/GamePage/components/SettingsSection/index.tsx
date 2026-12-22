import { computeTierTarget } from "@citadel/specs/src/projects/tunnel/helper/game/computeTierTarget";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits";
import { useId } from "react";

import { useUpdateGameSettings } from "../../../../api/host/useUpdateGameSettings";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { CommitOnBlurInput } from "../../../../components/CommitOnBlurInput";
import globalStyles from "../../../../globalStyles.module.scss";
import { computePossiblePoints } from "../../../../helper/game/computePossiblePoints";
import { readBoundedNumber } from "../../../../helper/game/readBoundedNumber";
import { SetupSection } from "../SetupSection";
import styles from "./settingsSection.module.scss";

type Props = { game: HostGameFm };

type SettingsFields = { name: string } & HostGameFm["settings"];

/**
 * Le nom et les options. Une case s'enregistre au clic, un champ texte à sa sortie (la TV suit sans afficher chaque
 * lettre)
 */
export function SettingsSection({ game }: Props) {
	const updateSettings = useUpdateGameSettings(game.id);
	const fieldId = useId();
	const current: SettingsFields = { name: game.name, ...game.settings };
	const possiblePoints = computePossiblePoints(game.themes);
	const target = computeTierTarget(
		possiblePoints,
		game.teams.length,
		game.settings.firstTierPercent,
	);

	function save(patch: Partial<SettingsFields>) {
		const fields = { ...current, ...patch };
		const changed = Object.keys(patch).some(
			(key) =>
				fields[key as keyof SettingsFields] !==
				current[key as keyof SettingsFields],
		);
		if (changed) updateSettings.mutate(fields);
	}

	// Un champ numérique : la saisie, bornée, est enregistrée ; une saisie illisible est refusée
	function commitNumber(
		key: "maxQuestionsPerTheme" | "firstTierPercent",
		min: number,
		max: number,
	) {
		return (draft: string) => {
			const value = readBoundedNumber(draft, min, max);
			if (value === null) return false;
			save({ [key]: value });
			return true;
		};
	}

	return (
		<SetupSection
			step={2}
			title="Options"
			lead="Changer le nombre de questions par thème ou l’exclusion des questions déjà jouées efface le tirage."
		>
			<div className={styles.grid}>
				<label
					className={`${globalStyles.field} ${styles.wide}`}
					htmlFor={`${fieldId}-name`}
				>
					Nom de la partie
					<CommitOnBlurInput
						id={`${fieldId}-name`}
						key={game.name}
						className={globalStyles.input}
						value={game.name}
						maxLength={100}
						onCommit={(draft) => {
							if (draft.trim() === "") return false;
							save({ name: draft.trim() });
							return true;
						}}
					/>
				</label>
				<label
					className={globalStyles.field}
					htmlFor={`${fieldId}-max`}
				>
					Questions par thème, au plus
					<CommitOnBlurInput
						id={`${fieldId}-max`}
						key={game.settings.maxQuestionsPerTheme}
						className={globalStyles.input}
						type="number"
						min={1}
						max={gameLimits.maxQuestionsPerTheme}
						value={String(game.settings.maxQuestionsPerTheme)}
						onCommit={commitNumber(
							"maxQuestionsPerTheme",
							1,
							gameLimits.maxQuestionsPerTheme,
						)}
					/>
				</label>
				<label
					className={globalStyles.field}
					htmlFor={`${fieldId}-tier`}
				>
					Premier palier, en %
					<CommitOnBlurInput
						id={`${fieldId}-tier`}
						key={game.settings.firstTierPercent}
						className={globalStyles.input}
						type="number"
						min={gameLimits.minFirstTierPercent}
						max={gameLimits.maxFirstTierPercent}
						value={String(game.settings.firstTierPercent)}
						onCommit={commitNumber(
							"firstTierPercent",
							gameLimits.minFirstTierPercent,
							gameLimits.maxFirstTierPercent,
						)}
					/>
					<span className={globalStyles.hint}>
						{game.drawnAt === null || game.teams.length === 0
							? "La cible en points s’affiche une fois le tirage fait et les équipes créées."
							: `Cible : ${target} points (${possiblePoints} points possibles × ${game.settings.firstTierPercent} % ÷ ${game.teams.length} équipes, arrondi au-dessus).`}
					</span>
				</label>
			</div>
			<div className={styles.toggles}>
				<label className={styles.toggle}>
					<input
						type="checkbox"
						checked={game.settings.timerEnabled}
						onChange={(event) => save({ timerEnabled: event.target.checked })}
					/>
					Chrono sur chaque question
				</label>
				<label className={styles.toggle}>
					<input
						type="checkbox"
						checked={game.settings.excludeUsedQuestions}
						onChange={(event) =>
							save({ excludeUsedQuestions: event.target.checked })
						}
					/>
					Exclure les questions déjà jouées dans une autre partie
				</label>
				<label className={styles.toggle}>
					<input
						type="checkbox"
						checked={game.settings.isTest}
						onChange={(event) => save({ isTest: event.target.checked })}
					/>
					Partie de test (ses questions ne comptent pas comme jouées)
				</label>
			</div>
		</SetupSection>
	);
}
