import { ChevronRight, FileUp, Layers } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { Arches } from "../../components/Arches";
import { TopBar } from "../../components/TopBar";
import globalStyles from "../../globalStyles.module.scss";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import styles from "./menuPage.module.scss";

type EntryProps = {
	to: string;
	icon: ReactNode;
	title: string;
	text: string;
};

function MenuEntry({ to, icon, title, text }: EntryProps) {
	return (
		<Link
			to={to}
			className={styles.entry}
		>
			<span className={styles.entryIcon}>{icon}</span>
			<span className={styles.entryText}>
				<span className={styles.entryTitle}>{title}</span>
				<span className={styles.entryDescription}>{text}</span>
			</span>
			<ChevronRight
				className={styles.entryChevron}
				size={22}
				aria-hidden
			/>
		</Link>
	);
}

// Le menu principal du présentateur : sa banque de questions, et bientôt ses parties
export function MenuPage() {
	return (
		<>
			<TopBar />
			<main className={globalStyles.page}>
				<section className={styles.hero}>
					<div className={styles.heroArches}>
						<Arches
							lit={4}
							size={14}
						/>
					</div>
					<div className={styles.heroText}>
						<h1 className={styles.heroTitle}>Le Tunnel</h1>
						<p className={globalStyles.pageLead}>
							Avancer dans le tunnel d’un thème, question après question, et
							savoir s’arrêter à temps. Tout se prépare ici : les thèmes, les
							questions, puis les parties.
						</p>
					</div>
				</section>

				<nav
					className={styles.entries}
					aria-label="Menu du Tunnel"
				>
					<MenuEntry
						to={TunnelPathEnum.THEMES}
						icon={<Layers size={26} />}
						title="Thèmes et questions"
						text="Créer ses thèmes, ranger ses questions dans les siens ou dans les thèmes publics."
					/>
					<MenuEntry
						to={TunnelPathEnum.IMPORT}
						icon={<FileUp size={26} />}
						title="Importer des questions"
						text="Ajouter des dizaines de questions d’un coup avec un fichier JSON, aperçu compris."
					/>
				</nav>
			</main>
		</>
	);
}
