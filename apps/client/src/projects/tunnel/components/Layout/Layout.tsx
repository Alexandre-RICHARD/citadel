import { Outlet } from "react-router";

import { ProjectsEnum } from "../../../../react/appNavigation/projects.enum";
import { AppToaster } from "../../../../react/AppToaster";
import { ProjectThemeProvider } from "../../../../react/projectTheme/ProjectThemeProvider";
import { QueryErrorBoundary } from "../../../../react/QueryErrorBoundary";
import { tunnelErrorReasons } from "../../api/tunnelErrorReasons";
import styles from "./layout.module.scss";

export function Layout() {
	return (
		<ProjectThemeProvider project={ProjectsEnum.Tunnel}>
			<div className={styles.tunnelLayout}>
				{/* Dernier filet : une erreur qu'aucune zone n'a attrapée remplace la page, pas toute l'application */}
				<QueryErrorBoundary
					actionLabel="afficher la page"
					errorReasons={tunnelErrorReasons}
				>
					<Outlet />
				</QueryErrorBoundary>
			</div>
			<AppToaster />
		</ProjectThemeProvider>
	);
}
