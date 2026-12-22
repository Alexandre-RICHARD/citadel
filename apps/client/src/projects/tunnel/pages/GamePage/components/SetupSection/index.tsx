import type { ReactNode } from "react";

import styles from "./setupSection.module.scss";

type Props = {
	step: number;
	title: string;
	lead?: ReactNode;
	children: ReactNode;
};

// Une étape de la préparation, numérotée dans l'ordre du cahier des charges
export function SetupSection({ step, title, lead, children }: Props) {
	return (
		<section className={styles.section}>
			<header className={styles.header}>
				<span
					className={styles.step}
					aria-hidden
				>
					{step}
				</span>
				<div className={styles.headerText}>
					<h2 className={styles.title}>{title}</h2>
					{lead !== undefined && <p className={styles.lead}>{lead}</p>}
				</div>
			</header>
			{children}
		</section>
	);
}
