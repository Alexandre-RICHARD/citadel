import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import type { CSSProperties } from "react";

import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { useTunnelColor } from "../../../../hooks/useTunnelColor";
import { BankedScene } from "../BankedScene";
import { BoardScene } from "../BoardScene";
import { CornerCode } from "../CornerCode";
import { CorrectAnswerScene } from "../CorrectAnswerScene";
import { LobbyScene } from "../LobbyScene";
import { QuestionScene } from "../QuestionScene";
import { RankingScene } from "../RankingScene";
import { RulesScene } from "../RulesScene";
import { SoundButton } from "../SoundButton";
import { ThemeChosenScene } from "../ThemeChosenScene";
import { VictoryScene } from "../VictoryScene";
import { WrongAnswerScene } from "../WrongAnswerScene";
import styles from "./playerScreen.module.scss";

type Props = { game: PublicGameFm };

function Scene({ game }: Props) {
	const { scene } = game;
	switch (scene.type) {
		case SceneEnum.LOBBY:
			return <LobbyScene game={game} />;
		case SceneEnum.RULES:
			return <RulesScene />;
		case SceneEnum.BOARD:
			return <BoardScene game={game} />;
		case SceneEnum.THEME_CHOSEN:
			return (
				<ThemeChosenScene
					game={game}
					scene={scene}
				/>
			);
		case SceneEnum.QUESTION:
			return (
				<QuestionScene
					game={game}
					scene={scene}
				/>
			);
		case SceneEnum.CORRECT_ANSWER:
			return (
				<CorrectAnswerScene
					game={game}
					scene={scene}
				/>
			);
		case SceneEnum.WRONG_ANSWER:
			return (
				<WrongAnswerScene
					game={game}
					scene={scene}
				/>
			);
		case SceneEnum.BANKED:
			return (
				<BankedScene
					game={game}
					scene={scene}
				/>
			);
		case SceneEnum.RANKING:
			return <RankingScene game={game} />;
		case SceneEnum.VICTORY:
			return (
				<VictoryScene
					game={game}
					scene={scene}
				/>
			);
		default:
			return null;
	}
}

/**
 * L'écran joueurs en mode « suivre » : la scène imposée par le présentateur, le code dans un coin, le son à activer.
 * La couleur de l'équipe active est une seule variable CSS, reprise par le bandeau, le chrono et la barre de points.
 * Toutes les tailles sont en em, calées sur la largeur de l'écran : une TV de salon et un téléphone lisent la même page
 */
export function PlayerScreen({ game }: Props) {
	const activeTeam = game.teams.find(({ id }) => id === game.activeTeamId);
	const { hue } = useTunnelColor(activeTeam?.color ?? TunnelColorEnum.TEAL);

	return (
		<div
			className={styles.screen}
			style={{ "--active-team": hue } as CSSProperties}
		>
			{game.isTest && <p className={styles.test}>Partie de test</p>}
			<div
				className={styles.stage}
				aria-live="polite"
			>
				<Scene game={game} />
			</div>
			<CornerCode code={game.code} />
			<SoundButton />
		</div>
	);
}
