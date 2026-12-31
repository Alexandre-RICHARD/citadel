import { RulesDetails } from "../../components/RulesDetails";
import { RulesScene } from "../../components/RulesScene";
import { TopBar } from "../../components/TopBar";
import globalStyles from "../../globalStyles.module.scss";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import styles from "./rulesPage.module.scss";

// Les règles du jeu hors d'une partie, sans compte : les mêmes qu'à la TV et sur les téléphones
export function RulesPage() {
	return (
		<>
			<TopBar back={{ to: TunnelPathEnum.MENU, label: "Retour au menu" }} />
			<main className={`${globalStyles.page} ${styles.rules}`}>
				<RulesScene />
				<RulesDetails />
			</main>
		</>
	);
}
