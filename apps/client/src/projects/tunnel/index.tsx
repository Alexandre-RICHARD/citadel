import { Navigate, Route, Routes } from "react-router";

import { AppContainer } from "../../react/AppContainer";
import { ProjectAccessGuard } from "../../react/ProjectAccessGuard";
import { Layout } from "./components/Layout/Layout";
import { ImportPage } from "./pages/ImportPage";
import { MenuPage } from "./pages/MenuPage";
import { ThemePage } from "./pages/ThemePage";
import { ThemesPage } from "./pages/ThemesPage";
import { TunnelPathEnum } from "./routing/tunnelPath.enum";

// Projet mixte : les pages du présentateur demandent un compte, une à une ; l'écran joueurs, lui, s'ouvrira avec un code.
// /tunnel (menu), /tunnel/themes, /tunnel/themes/<id>, /tunnel/import ; toute autre adresse mène au menu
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
					</Route>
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
