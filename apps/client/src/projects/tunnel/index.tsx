import { Navigate, Route, Routes } from "react-router";

import { AppContainer } from "../../react/AppContainer";
import { ProjectAccessGuard } from "../../react/ProjectAccessGuard";
import { Layout } from "./components/Layout/Layout";
import { PlayerTrap } from "./components/PlayerTrap";
import { GamePage } from "./pages/GamePage";
import { GamesPage } from "./pages/GamesPage";
import { ImportPage } from "./pages/ImportPage";
import { JoinPage } from "./pages/JoinPage";
import { MenuPage } from "./pages/MenuPage";
import { PlayerPage } from "./pages/PlayerPage";
import { PlayerQuestionPage } from "./pages/PlayerQuestionPage";
import { RecapPage } from "./pages/RecapPage";
import { RulesPage } from "./pages/RulesPage";
import { SheetPage } from "./pages/SheetPage";
import { ThemePage } from "./pages/ThemePage";
import { ThemesPage } from "./pages/ThemesPage";
import { TunnelPathEnum } from "./routing/tunnelPath.enum";

// Projet mixte : les pages du présentateur demandent un compte ; le menu, les règles et l'écran joueurs s'ouvrent sans.
// Présentateur : /tunnel (menu), /tunnel/themes[/<id>], /tunnel/import, /tunnel/games[/<id>[/sheet]].
// Règles : /tunnel/rules. Récapitulatif : /tunnel/recap/<jeton>, sans compte. Joueurs : /tunnel/play (saisie du code), /tunnel/play/<code>[?vue=accueil|suivre], et la relecture d'une question
// validée. Un appareil joueur qui ouvre une page du présentateur voit « Bien essayé ». Toute autre adresse mène au menu
export function Tunnel() {
	return (
		<AppContainer>
			<Routes>
				<Route element={<Layout />}>
					<Route
						index
						element={<MenuPage />}
					/>
					<Route
						path="rules"
						element={<RulesPage />}
					/>
					<Route element={<PlayerTrap />}>
						<Route element={<ProjectAccessGuard />}>
							<Route
								path="themes"
								element={<ThemesPage />}
							/>
							<Route
								path="themes/:themeId"
								element={<ThemePage />}
							/>
							<Route
								path="import"
								element={<ImportPage />}
							/>
							<Route
								path="games"
								element={<GamesPage />}
							/>
							<Route
								path="games/:gameId"
								element={<GamePage />}
							/>
							<Route
								path="games/:gameId/sheet"
								element={<SheetPage />}
							/>
						</Route>
					</Route>
					<Route
						path="play"
						element={<JoinPage />}
					/>
					<Route
						path="play/:code"
						element={<PlayerPage />}
					/>
					<Route
						path="play/:code/themes/:themeId/questions/:number"
						element={<PlayerQuestionPage />}
					/>
					<Route
						path="recap/:token"
						element={<RecapPage />}
					/>
					<Route
						path="*"
						element={
							<Navigate
								to={TunnelPathEnum.MENU}
								replace
							/>
						}
					/>
				</Route>
			</Routes>
		</AppContainer>
	);
}
