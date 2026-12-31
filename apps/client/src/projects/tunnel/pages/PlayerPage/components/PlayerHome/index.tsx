import { ArrowLeft, MonitorPlay } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { ColorSchemeButton } from "../../../../components/ColorSchemeButton";
import { RankingList } from "../../../../components/RankingList";
import { RulesDetails } from "../../../../components/RulesDetails";
import { RulesScene } from "../../../../components/RulesScene";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import { PlayerViewEnum } from "../../playerView.enum";
import { HomeThemeQuestions } from "../HomeThemeQuestions";
import styles from "./playerHome.module.scss";

type Props = { game: PublicGameFm; onFollow: () => void };

type Tab = "themes" | "ranking" | "rules";

// Le thème ouvert est dans l'adresse : le bouton retour du téléphone ramène à la liste des thèmes
const THEME_PARAM = "theme";
const OPENED_FROM_LIST = "opened-from-list";

const TABS: { tab: Tab; label: string }[] = [
	{ tab: "themes", label: "Thèmes" },
	{ tab: "ranking", label: "Classement" },
	{ tab: "rules", label: "Règles" },
];

/**
 * L'accueil de la partie, pour les téléphones en navigation libre : les thèmes et leur avancement, le classement et
 * les règles. Un bouton repasse en mode « suivre le présentateur »
 */
export function PlayerHome({ game, onFollow }: Props) {
	const [tab, setTab] = useState<Tab>("themes");
	const navigate = useNavigate();
	const location = useLocation();
	const [searchParams, setSearchParams] = useSearchParams();
	const openedTheme = game.themes.find(
		({ id }) => String(id) === searchParams.get(THEME_PARAM),
	);

	function openTheme(themeId: number) {
		setSearchParams(
			{ vue: PlayerViewEnum.HOME, [THEME_PARAM]: String(themeId) },
			{ state: OPENED_FROM_LIST },
		);
	}

	// Venu de la liste, on y retourne ; sinon (lien direct), la liste remplace le thème dans l'historique
	function closeTheme() {
		if (location.state === OPENED_FROM_LIST) void navigate(-1);
		else setSearchParams({ vue: PlayerViewEnum.HOME }, { replace: true });
	}

	return (
		<main className={styles.home}>
			<header className={styles.header}>
				<h1 className={styles.title}>{game.name}</h1>
				<div className={styles.actions}>
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
						onClick={onFollow}
					>
						<MonitorPlay
							size={18}
							aria-hidden
						/>
						Suivre le présentateur
					</button>
					<ColorSchemeButton />
				</div>
			</header>
			<div
				className={styles.tabs}
				role="tablist"
			>
				{TABS.map(({ tab: value, label }) => (
					<button
						key={value}
						type="button"
						role="tab"
						aria-selected={tab === value}
						className={styles.tab}
						onClick={() => {
							setTab(value);
							if (openedTheme !== undefined) closeTheme();
						}}
					>
						{label}
					</button>
				))}
			</div>

			{tab === "themes" && openedTheme !== undefined && (
				<section className={styles.section}>
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonGhost} ${styles.back}`}
						onClick={closeTheme}
					>
						<ArrowLeft
							size={18}
							aria-hidden
						/>
						Tous les thèmes
					</button>
					<h2 className={styles.themeTitle}>
						<ThemeTile
							icon={openedTheme.icon}
							color={openedTheme.color}
							size={3.6}
						/>
						{openedTheme.name}
					</h2>
					<HomeThemeQuestions
						game={game}
						theme={openedTheme}
					/>
				</section>
			)}

			{tab === "themes" && openedTheme === undefined && (
				<ul className={styles.themes}>
					{game.themes.map((theme) => (
						<li key={theme.id}>
							<button
								type="button"
								className={styles.theme}
								data-completed={theme.isCompleted || undefined}
								onClick={() => openTheme(theme.id)}
							>
								<ThemeTile
									icon={theme.icon}
									color={theme.color}
									size={3.6}
								/>
								<span className={styles.themeText}>
									<span className={styles.themeName}>{theme.name}</span>
									<span className={styles.themeMeta}>
										{theme.isCompleted
											? "Terminé"
											: `${theme.remainingCount} question${theme.remainingCount > 1 ? "s" : ""} restante${theme.remainingCount > 1 ? "s" : ""}`}
										{theme.pot > 0 && ` · cagnotte ${theme.pot}`}
									</span>
								</span>
							</button>
						</li>
					))}
				</ul>
			)}

			{tab === "ranking" && (
				<section className={styles.section}>
					<RankingList
						teams={game.teams}
						activeTeamId={game.activeTeamId}
					/>
				</section>
			)}

			{tab === "rules" && (
				<section className={`${styles.section} ${styles.rules}`}>
					<RulesScene />
					<RulesDetails />
				</section>
			)}
		</main>
	);
}
