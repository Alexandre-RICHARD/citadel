import { Skeleton } from "@citadel/design-system/src/atoms/Skeleton";
import { Plus } from "lucide-react";
import { Suspense, useState } from "react";
import { useNavigate } from "react-router";

import { QueryErrorBoundary } from "../../../../react/QueryErrorBoundary";
import { useCreateGame } from "../../api/game/useCreateGame";
import { tunnelErrorReasons } from "../../api/tunnelErrorReasons";
import { TopBar } from "../../components/TopBar";
import globalStyles from "../../globalStyles.module.scss";
import { buildGamePath } from "../../routing/buildGamePath";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { GameList } from "./components/GameList";
import styles from "./gamesPage.module.scss";

// Les parties du présentateur : en préparation, en cours ou finies ; une nouvelle s'ouvre aussitôt créée
export function GamesPage() {
	const navigate = useNavigate();
	const [name, setName] = useState("");
	const createGame = useCreateGame((gameId) => {
		void navigate(buildGamePath(gameId));
	});
	const trimmedName = name.trim();

	return (
		<>
			<TopBar back={{ to: TunnelPathEnum.MENU, label: "Retour au menu" }} />
			<main className={globalStyles.page}>
				<div>
					<h1 className={globalStyles.pageTitle}>Mes parties</h1>
					<p className={globalStyles.pageLead}>
						Une partie se prépare à l’avance : options, thèmes, tirage et
						équipes. Les joueurs suivent la préparation en direct avec le code,
						sans jamais voir les questions.
					</p>
				</div>

				<form
					className={styles.create}
					onSubmit={(event) => {
						event.preventDefault();
						if (trimmedName !== "") createGame.mutate(trimmedName);
					}}
				>
					<label className={globalStyles.field}>
						Nom de la nouvelle partie
						<input
							className={globalStyles.input}
							value={name}
							maxLength={100}
							placeholder="Nouvel an 2026"
							onChange={(event) => setName(event.target.value)}
						/>
					</label>
					<button
						type="submit"
						className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
						disabled={trimmedName === "" || createGame.isPending}
					>
						<Plus
							size={18}
							strokeWidth={2.6}
							aria-hidden
						/>
						Créer la partie
					</button>
				</form>

				<QueryErrorBoundary
					actionLabel="afficher les parties"
					errorReasons={tunnelErrorReasons}
				>
					<Suspense
						fallback={
							<Skeleton label="Chargement des parties…">
								<div className={styles.placeholder} />
							</Skeleton>
						}
					>
						<GameList />
					</Suspense>
				</QueryErrorBoundary>
			</main>
		</>
	);
}
