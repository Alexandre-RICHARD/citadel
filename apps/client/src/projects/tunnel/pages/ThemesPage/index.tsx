import { Skeleton } from "@citadel/design-system/src/atoms/Skeleton";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { Plus } from "lucide-react";
import { Suspense, useState } from "react";

import { QueryErrorBoundary } from "../../../../react/QueryErrorBoundary";
import { useCreateTheme } from "../../api/theme/useCreateTheme";
import { useThemeList } from "../../api/theme/useThemeList";
import { tunnelErrorReasons } from "../../api/tunnelErrorReasons";
import { TopBar } from "../../components/TopBar";
import globalStyles from "../../globalStyles.module.scss";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { ThemeForm } from "./components/ThemeForm";
import { ThemeGrid } from "./components/ThemeGrid";
import { themeGridPlaceholder } from "./components/ThemeGrid/themeGridPlaceholder";
import styles from "./themesPage.module.scss";

const NEW_THEME = { name: "", icon: "", color: TunnelColorEnum.TEAL };

function ThemeListZone() {
	return <ThemeGrid themes={useThemeList()} />;
}

// Mes thèmes et les thèmes publics, avec mes questions de chacun
export function ThemesPage() {
	const [isCreating, setIsCreating] = useState(false);
	const createTheme = useCreateTheme();

	return (
		<>
			<TopBar back={{ to: TunnelPathEnum.MENU, label: "Retour au menu" }} />
			<main className={globalStyles.page}>
				<div className={styles.header}>
					<div className={styles.headerText}>
						<h1 className={globalStyles.pageTitle}>Thèmes</h1>
						<p className={globalStyles.pageLead}>
							Ses propres thèmes, et les thèmes publics ouverts à tous : chacun
							y range ses propres questions, que personne d’autre ne voit.
						</p>
					</div>
					{!isCreating && (
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
							onClick={() => setIsCreating(true)}
						>
							<Plus
								size={18}
								strokeWidth={2.6}
								aria-hidden
							/>
							Créer un thème
						</button>
					)}
				</div>

				{isCreating && (
					<ThemeForm
						initialValues={NEW_THEME}
						submitLabel="Créer le thème"
						isPending={createTheme.isPending}
						onSubmit={(body) => {
							createTheme.mutate(body);
							setIsCreating(false);
						}}
						onCancel={() => setIsCreating(false)}
					/>
				)}

				<QueryErrorBoundary
					actionLabel="afficher les thèmes"
					errorReasons={tunnelErrorReasons}
				>
					<Suspense
						fallback={
							<Skeleton label="Chargement des thèmes…">
								<ThemeGrid themes={themeGridPlaceholder} />
							</Skeleton>
						}
					>
						<ThemeListZone />
					</Suspense>
				</QueryErrorBoundary>
			</main>
		</>
	);
}
