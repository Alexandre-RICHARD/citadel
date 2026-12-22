import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits";
import { ArrowDown, ArrowUp, X } from "lucide-react";

import { useSetGameThemes } from "../../../../api/host/useSetGameThemes";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { useThemeList } from "../../../../api/theme/useThemeList";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import { moveItem } from "../../../../helper/game/moveItem";
import { SetupSection } from "../SetupSection";
import styles from "./themesSection.module.scss";

type Props = { game: HostGameFm };

/**
 * Les thèmes de la partie, dans l'ordre du plateau, puis ceux de la banque qu'on peut ajouter : seuls ceux où le
 * présentateur a des questions, car seules les siennes sont tirées
 */
export function ThemesSection({ game }: Props) {
	const bank = useThemeList();
	const setThemes = useSetGameThemes(game.id);
	const selectedIds = game.themes.flatMap(({ sourceThemeId }) =>
		sourceThemeId === null ? [] : [sourceThemeId],
	);
	const addable = bank.filter(
		(theme) =>
			theme.questionCount > 0 &&
			!theme.isTemporary &&
			!selectedIds.includes(theme.id),
	);
	const isFull = selectedIds.length >= gameLimits.maxThemes;
	// Une seule liste part à la fois : un clic pendant l’envoi serait ignoré, le bouton le montre en se désactivant
	const isSaving = setThemes.isPending;

	return (
		<SetupSection
			step={3}
			title="Thèmes"
			lead={`De 1 à ${gameLimits.maxThemes} thèmes, dans l’ordre où ils apparaîtront sur le plateau. Changer les thèmes efface le tirage.`}
		>
			{game.themes.length === 0 ? (
				<p className={globalStyles.emptyState}>
					Aucun thème choisi pour l’instant.
				</p>
			) : (
				<ol className={styles.selected}>
					{game.themes.map((theme, index) => (
						<li
							key={theme.id}
							className={styles.selectedRow}
						>
							<ThemeTile
								icon={theme.icon}
								color={theme.color}
								size={3.6}
							/>
							<span className={styles.name}>{theme.name}</span>
							<span
								className={styles.count}
								data-short={
									theme.availableCount < game.settings.maxQuestionsPerTheme ||
									undefined
								}
							>
								{theme.availableCount < game.settings.maxQuestionsPerTheme
									? `${theme.availableCount} question${theme.availableCount > 1 ? "s" : ""} disponible${theme.availableCount > 1 ? "s" : ""} sur ${game.settings.maxQuestionsPerTheme}`
									: `${theme.availableCount} disponibles`}
							</span>
							<span className={styles.rowActions}>
								<button
									type="button"
									className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
									aria-label={`Monter ${theme.name}`}
									disabled={index === 0 || isSaving}
									onClick={() =>
										setThemes.mutate(moveItem(selectedIds, index, index - 1))
									}
								>
									<ArrowUp
										size={18}
										aria-hidden
									/>
								</button>
								<button
									type="button"
									className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
									aria-label={`Descendre ${theme.name}`}
									disabled={index === game.themes.length - 1 || isSaving}
									onClick={() =>
										setThemes.mutate(moveItem(selectedIds, index, index + 1))
									}
								>
									<ArrowDown
										size={18}
										aria-hidden
									/>
								</button>
								<button
									type="button"
									className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
									aria-label={`Retirer ${theme.name}`}
									disabled={isSaving}
									onClick={() =>
										setThemes.mutate(
											selectedIds.filter((id) => id !== theme.sourceThemeId),
										)
									}
								>
									<X
										size={18}
										aria-hidden
									/>
								</button>
							</span>
						</li>
					))}
				</ol>
			)}

			{addable.length > 0 && (
				<div className={styles.bank}>
					<h3 className={styles.bankTitle}>Ajouter un thème</h3>
					<ul className={styles.bankList}>
						{addable.map((theme) => (
							<li key={theme.id}>
								<button
									type="button"
									className={styles.bankItem}
									disabled={isFull || isSaving}
									onClick={() => setThemes.mutate([...selectedIds, theme.id])}
								>
									<ThemeTile
										icon={theme.icon}
										color={theme.color}
										size={3}
									/>
									<span className={styles.name}>{theme.name}</span>
									<span className={styles.count}>{theme.questionCount}</span>
								</button>
							</li>
						))}
					</ul>
				</div>
			)}
		</SetupSection>
	);
}
