import { GameSignalEnum } from "@citadel/specs/src/projects/tunnel/enum/gameSignal.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { House } from "lucide-react";
import type { CSSProperties } from "react";

import type { GameSignalFm } from "../../../../api/model/gameSignalFm.type";
import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { useGameSignal } from "../../../../api/play/useGameSignal";
import { ColorSchemeButton } from "../../../../components/ColorSchemeButton";
import { StatsSlide } from "../../../../components/StatsSlide";
import { findPresentationStep } from "../../../../helper/presentation/findPresentationStep";
import { buildStatsSlides } from "../../../../helper/stats/buildStatsSlides";
import { findStatsSlideIndex } from "../../../../helper/stats/findStatsSlideIndex";
import type { StatsSlide as Slide } from "../../../../helper/stats/statsSlide.type";
import { usePresentationSound } from "../../../../hooks/usePresentationSound";
import { useSceneSound } from "../../../../hooks/useSceneSound";
import { useStatsSound } from "../../../../hooks/useStatsSound";
import { useTunnelColor } from "../../../../hooks/useTunnelColor";
import { AllTeamsScene } from "../AllTeamsScene";
import { BankedScene } from "../BankedScene";
import { BoardScene } from "../BoardScene";
import { CornerCode } from "../CornerCode";
import { CorrectAnswerScene } from "../CorrectAnswerScene";
import { LobbyScene } from "../LobbyScene";
import { PauseScene } from "../PauseScene";
import { QuestionCancelledScene } from "../QuestionCancelledScene";
import { QuestionScene } from "../QuestionScene";
import { RankingScene } from "../RankingScene";
import { RulesScene } from "../RulesScene";
import { SignalLayer } from "../SignalLayer";
import { SoundButton } from "../SoundButton";
import { TeamPresentationScene } from "../TeamPresentationScene";
import { ThemeChosenScene } from "../ThemeChosenScene";
import { TierReachedScene } from "../TierReachedScene";
import { VictoryScene } from "../VictoryScene";
import { WrongAnswerScene } from "../WrongAnswerScene";
import styles from "./playerScreen.module.scss";

type Props = { game: PublicGameFm };

type SceneProps = Props & {
	received: GameSignalFm | null;
	// L'écran du défilé des stats, quand le présentateur le montre
	statsSlide: Slide | undefined;
};

type ScreenProps = Props & { onShowHome: () => void };

function Scene({ game, received, statsSlide }: SceneProps) {
	const { scene } = game;
	const signal = received?.signal;
	if (statsSlide !== undefined && game.stats !== null)
		return (
			<StatsSlide
				key={signal?.type === GameSignalEnum.STATS ? signal.slideIndex : null}
				slide={statsSlide}
				teams={game.teams}
				themes={game.stats.themes}
			/>
		);
	const presentation = findPresentationStep(game.status, signal);
	if (presentation !== null) {
		if (presentation.teamId === null)
			return <AllTeamsScene teams={game.teams} />;
		const team = game.teams.find(({ id }) => id === presentation.teamId);
		if (team !== undefined)
			return (
				<TeamPresentationScene
					key={team.id}
					team={team}
				/>
			);
	}
	switch (scene.type) {
		case SceneEnum.LOBBY:
			return <LobbyScene game={game} />;
		case SceneEnum.RULES:
			return <RulesScene />;
		case SceneEnum.BOARD:
			return (
				<BoardScene
					game={game}
					hoveredThemeId={
						signal?.type === GameSignalEnum.HOVER ? signal.gameThemeId : null
					}
				/>
			);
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
		case SceneEnum.QUESTION_CANCELLED:
			return (
				<QuestionCancelledScene
					game={game}
					scene={scene}
				/>
			);
		case SceneEnum.TIER_REACHED:
			return (
				<TierReachedScene
					game={game}
					scene={scene}
					touched={
						signal?.type === GameSignalEnum.INTENT ? signal.intent : null
					}
				/>
			);
		case SceneEnum.PAUSE:
			return <PauseScene game={game} />;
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
export function PlayerScreen({ game, onShowHome }: ScreenProps) {
	const activeTeam = game.teams.find(({ id }) => id === game.activeTeamId);
	const { hue } = useTunnelColor(activeTeam?.color ?? TunnelColorEnum.TEAL);
	const received = useGameSignal(game.code);
	useSceneSound(game.scene);
	const slideIndex = findStatsSlideIndex(game.status, received?.signal);
	const statsSlide =
		slideIndex === null || game.stats === null
			? undefined
			: buildStatsSlides(game.stats)[slideIndex];
	useStatsSound(statsSlide, slideIndex);
	usePresentationSound(findPresentationStep(game.status, received?.signal));

	return (
		<div
			className={styles.screen}
			data-free-play={game.freePlay || undefined}
			style={{ "--active-team": hue } as CSSProperties}
		>
			{game.isTest && <p className={styles.test}>Partie de test</p>}
			{game.freePlay && (
				<p className={styles.freePlay}>Hors compétition · pour le plaisir</p>
			)}
			<div
				className={styles.stage}
				aria-live="polite"
			>
				<Scene
					game={game}
					received={received}
					statsSlide={statsSlide}
				/>
			</div>
			<SignalLayer
				key={received?.receivedAtMs}
				game={game}
				received={received}
			/>
			<CornerCode code={game.code} />
			<SoundButton />
			<div className={styles.scheme}>
				<ColorSchemeButton />
			</div>
			<button
				type="button"
				className={styles.home}
				onClick={onShowHome}
			>
				<House aria-hidden />
				Accueil
			</button>
		</div>
	);
}
