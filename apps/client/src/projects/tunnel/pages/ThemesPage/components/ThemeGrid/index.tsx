import type { ThemeFm } from "../../../../api/model/themeFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import { ThemeCard } from "../ThemeCard";
import styles from "./themeGrid.module.scss";

type Props = {
	themes: ThemeFm[];
};

export function ThemeGrid({ themes }: Props) {
	if (themes.length === 0)
		return (
			<p className={globalStyles.emptyState}>
				Aucun thème pour l’instant. En créer un pour commencer à écrire des
				questions.
			</p>
		);
	return (
		<ul className={styles.themeGrid}>
			{themes.map((theme) => (
				<ThemeCard
					key={theme.id}
					theme={theme}
				/>
			))}
		</ul>
	);
}
