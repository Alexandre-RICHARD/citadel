import { Globe } from "lucide-react";

import type { ThemeFm } from "../../../../api/model/themeFm.type";
import { ThemeCounts } from "../../../../components/ThemeCounts";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import styles from "./themeHeader.module.scss";

type Props = {
	theme: ThemeFm;
};

export function ThemeHeader({ theme }: Props) {
	return (
		<div className={styles.themeHeader}>
			<ThemeTile
				icon={theme.icon}
				color={theme.color}
				size={7.2}
			/>
			<div className={styles.text}>
				<h1 className={globalStyles.pageTitle}>{theme.name}</h1>
				<div className={styles.meta}>
					{theme.isPublic && (
						<span className={globalStyles.badge}>
							<Globe
								size={12}
								aria-hidden
							/>
							Public : chacun n’y voit que ses questions
						</span>
					)}
					<span
						className={`${globalStyles.badge} ${globalStyles.mono}`}
						title="Identifiant du thème, pour l'import"
					>
						id {theme.id}
					</span>
					<ThemeCounts countByDifficulty={theme.questionCountByDifficulty} />
				</div>
			</div>
		</div>
	);
}
