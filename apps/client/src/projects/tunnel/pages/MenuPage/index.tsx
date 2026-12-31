import {
	BookOpen,
	ChevronRight,
	FileUp,
	Layers,
	MonitorPlay,
	Trophy,
	UserRoundPlus,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { SignInStateEnum } from "../../../auth/api/me/signInState.enum";
import { useSignInState } from "../../../auth/api/me/useSignInState";
import { buildRegisterPath } from "../../../auth/routing/buildRegisterPath";
import { Arches } from "../../components/Arches";
import { TopBar } from "../../components/TopBar";
import globalStyles from "../../globalStyles.module.scss";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { AccountActions } from "./components/AccountActions";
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

// Le menu principal : rejoindre une partie et lire les règles ; connecté, aussi ses parties et sa banque ; sans compte,
// l'inscription, qui ramène ici
export function MenuPage() {
	const signInState = useSignInState();
	if (signInState === SignInStateEnum.PENDING) return null;
	const isHost = signInState !== SignInStateEnum.SIGNED_OUT;

	return (
		<>
			<TopBar>
				<AccountActions />
			</TopBar>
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
							savoir s’arrêter à temps.
							{isHost &&
								" Tout se prépare ici : les thèmes, les questions, puis les parties."}
						</p>
					</div>
				</section>

				<nav
					className={styles.entries}
					aria-label="Menu du Tunnel"
				>
					{isHost && (
						<>
							<MenuEntry
								to={TunnelPathEnum.GAMES}
								icon={<Trophy size={26} />}
								title="Mes parties"
								text="Préparer une partie, la lancer, puis la mener depuis la tablette."
							/>
							<MenuEntry
								to={TunnelPathEnum.THEMES}
								icon={<Layers size={26} />}
								title="Thèmes et questions"
								text="Créer ses thèmes, ranger ses questions dans les siens ou dans les thèmes publics."
							/>
							<MenuEntry
								to={TunnelPathEnum.IMPORT}
								icon={<FileUp size={26} />}
								title="Importer et exporter"
								text="Ajouter des dizaines de questions d’un coup avec un fichier JSON ou CSV, aperçu compris ; exporter sa banque."
							/>
						</>
					)}
					<MenuEntry
						to={TunnelPathEnum.PLAY}
						icon={<MonitorPlay size={26} />}
						title="Rejoindre une partie"
						text="Ouvrir l’écran joueurs avec un code, sur la TV ou un téléphone."
					/>
					{!isHost && (
						<MenuEntry
							to={buildRegisterPath(TunnelPathEnum.MENU)}
							icon={<UserRoundPlus size={26} />}
							title="Me créer un compte ou me connecter"
							text="Pour lancer une partie avec ses propres thèmes et questions. Retour ici juste après."
						/>
					)}
					<MenuEntry
						to={TunnelPathEnum.RULES}
						icon={<BookOpen size={26} />}
						title="Règles du jeu"
						text="Le principe du Tunnel, à lire avant la partie."
					/>
				</nav>
			</main>
		</>
	);
}
