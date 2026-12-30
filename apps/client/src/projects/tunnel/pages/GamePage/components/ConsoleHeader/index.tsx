import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum";
import {
	ArrowLeft,
	BookOpen,
	Coffee,
	LayoutGrid,
	MonitorPlay,
	Trophy,
	Undo2,
} from "lucide-react";
import { Link } from "react-router";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import { buildPlayPath } from "../../../../routing/buildPlayPath";
import { TunnelPathEnum } from "../../../../routing/tunnelPath.enum";
import { useHostIntent } from "../../intent/useHostIntent";
import { InfoPanel } from "../InfoPanel";
import { UndoButton } from "../UndoButton";
import styles from "./consoleHeader.module.scss";

type Props = { game: HostGameFm };

type ShowableScene = SceneEnum.BOARD | SceneEnum.RANKING | SceneEnum.RULES;

const SCENE_BUTTONS: {
	scene: ShowableScene;
	label: string;
	icon: typeof LayoutGrid;
}[] = [
	{ scene: SceneEnum.BOARD, label: "Plateau", icon: LayoutGrid },
	{ scene: SceneEnum.RANKING, label: "Classement", icon: Trophy },
	{ scene: SceneEnum.RULES, label: "Règles", icon: BookOpen },
];

// Le haut de la console : retour, scènes affichables à la TV, écrans connectés, et le bouton Annuler
export function ConsoleHeader({ game }: Props) {
	const { busy, play } = useHostIntent();
	const canShowScenes =
		game.status === GameStatusEnum.RUNNING ||
		game.status === GameStatusEnum.PAUSED ||
		game.status === GameStatusEnum.FINISHED;
	// Une question affichée se joue jusqu'au bout : c'est alors le chrono qu'on arrête
	const canPause =
		game.status === GameStatusEnum.RUNNING &&
		game.play?.phase !== TurnPhaseEnum.QUESTION_SHOWN;

	return (
		<header className={styles.header}>
			<div className={styles.left}>
				<Link
					to={TunnelPathEnum.GAMES}
					className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
					aria-label="Retour à mes parties"
				>
					<ArrowLeft
						size={20}
						aria-hidden
					/>
				</Link>
				<div className={styles.title}>
					<span className={styles.name}>{game.name}</span>
					<a
						className={styles.code}
						href={buildPlayPath(game.code)}
						target="_blank"
						rel="noreferrer"
					>
						<MonitorPlay
							size={14}
							aria-hidden
						/>
						{game.code} · {game.viewerCount} écran
						{game.viewerCount > 1 ? "s" : ""}
					</a>
				</div>
			</div>
			<div className={styles.right}>
				<UndoButton game={game} />
				{canPause && (
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
						disabled={busy}
						onClick={() => play({ type: GameActionEnum.PAUSE_GAME })}
					>
						<Coffee
							size={18}
							aria-hidden
						/>
						Pause
					</button>
				)}
				{canShowScenes && (
					<div
						className={styles.scenes}
						role="group"
						aria-label="Scène affichée à la TV"
					>
						{game.isPlaySceneCovered && (
							<button
								type="button"
								className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
								disabled={busy}
								onClick={() =>
									play({ type: GameActionEnum.SHOW_SCENE, scene: null })
								}
							>
								<Undo2
									size={18}
									aria-hidden
								/>
								Revenir au jeu
							</button>
						)}
						{SCENE_BUTTONS.map(({ scene, label, icon: Icon }) => (
							<button
								key={scene}
								type="button"
								className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
								aria-pressed={game.scene === scene}
								disabled={busy}
								onClick={() => play({ type: GameActionEnum.SHOW_SCENE, scene })}
							>
								<Icon
									size={18}
									aria-hidden
								/>
								{label}
							</button>
						))}
					</div>
				)}
				<InfoPanel game={game} />
			</div>
		</header>
	);
}
