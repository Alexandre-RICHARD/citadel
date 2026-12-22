import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { DrawSection } from "../DrawSection";
import { InvitationSection } from "../InvitationSection";
import { SettingsSection } from "../SettingsSection";
import { StartSection } from "../StartSection";
import { TeamsSection } from "../TeamsSection";
import { ThemesSection } from "../ThemesSection";
import styles from "./gameSetup.module.scss";

type Props = { game: HostGameFm };

// La préparation d'une partie en brouillon, étape par étape ; chaque modification se voit aussitôt à la TV
export function GameSetup({ game }: Props) {
	return (
		<div className={styles.setup}>
			<InvitationSection game={game} />
			<SettingsSection game={game} />
			<ThemesSection game={game} />
			<DrawSection game={game} />
			<TeamsSection game={game} />
			<StartSection game={game} />
		</div>
	);
}
