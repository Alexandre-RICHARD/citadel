import { Navigate, Route, Routes } from "react-router";

import { AppContainer } from "../../react/AppContainer";
import { ProjectAccessGuard } from "../../react/ProjectAccessGuard";
import { Layout } from "./components/Layout/Layout";
import { GamePage } from "./pages/GamePage";
import { GamesPage } from "./pages/GamesPage";
import { ImportPage } from "./pages/ImportPage";
import { JoinPage } from "./pages/JoinPage";
import { MenuPage } from "./pages/MenuPage";
import { PlayerPage } from "./pages/PlayerPage";
import { SheetPage } from "./pages/SheetPage";
import { ThemePage } from "./pages/ThemePage";
import { ThemesPage } from "./pages/ThemesPage";
import { TunnelPathEnum } from "./routing/tunnelPath.enum";

// Projet mixte : les pages du présentateur demandent un compte ; l'écran joueurs, lui, s'ouvre avec un code seul.
// Présentateur : /tunnel (menu), /tunnel/themes[/<id>], /tunnel/import, /tunnel/games[/<id>[/sheet]].
// Joueurs : /tunnel/play (saisie du code), /tunnel/play/<code>. Toute autre adresse mène au menu
export function Tunnel() {
	return (
		<AppContainer>
			<Routes>
				<Route element={<Layout />}>
					<Route element={<ProjectAccessGuard />}>
						<Route
							index
							element={<MenuPage />}
						/>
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
					<Route
						path="play"
						element={<JoinPage />}
					/>
					<Route
						path="play/:code"
						element={<PlayerPage />}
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
