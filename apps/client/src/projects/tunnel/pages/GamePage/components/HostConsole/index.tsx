import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { HostDialogEnum } from "@citadel/specs/src/projects/tunnel/enum/hostDialog.enum";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum";
import { Flag } from "lucide-react";

import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { RankingList } from "../../../../components/RankingList";
import globalStyles from "../../../../globalStyles.module.scss";
import { useHostIntent } from "../../intent/useHostIntent";
import { ActiveTeamBanner } from "../ActiveTeamBanner";
import { AdjustScoreForm } from "../AdjustScoreForm";
import { ChooseThemePanel } from "../ChooseThemePanel";
import { ConsoleHeader } from "../ConsoleHeader";
import { DecidePanel } from "../DecidePanel";
import { EndPanel } from "../EndPanel";
import { HostIntentProvider } from "../HostIntentProvider";
import { PausedPanel } from "../PausedPanel";
import { QuestionPanel } from "../QuestionPanel";
import { ReplacementPanel } from "../ReplacementPanel";
import { TeamPauseList } from "../TeamPauseList";
import { TierPanel } from "../TierPanel";
import { TurnEndPanel } from "../TurnEndPanel";
import styles from "./hostConsole.module.scss";

type Props = { game: HostGameFm };

// Le panneau du moment : un palier atteint ou une pause d'abord, puis le résultat d'un tour fini, sinon la phase du tour
function PhasePanel({ game }: Props) {
	const { play } = game;
	const reachedTier = game.tiers?.reachedIndex ?? null;
	if (game.status === GameStatusEnum.PAUSED)
		return reachedTier === null ? (
			<PausedPanel />
		) : (
			<TierPanel
				game={game}
				tierIndex={reachedTier}
			/>
		);
	if (game.turnEnd !== null)
		return (
			<TurnEndPanel
				game={game}
				turnEnd={game.turnEnd}
			/>
		);
	if (play === null || game.status !== GameStatusEnum.RUNNING)
		return <EndPanel game={game} />;
	switch (play.phase) {
		case TurnPhaseEnum.CHOOSING_THEME:
			return <ChooseThemePanel game={game} />;
		case TurnPhaseEnum.THEME_CHOSEN:
		case TurnPhaseEnum.QUESTION_SHOWN:
			return (
				<QuestionPanel
					game={game}
					play={play}
				/>
			);
		case TurnPhaseEnum.DECIDING:
			return (
				<DecidePanel
					game={game}
					play={play}
				/>
			);
		case TurnPhaseEnum.REPLACEMENT_CHOICE:
			return (
				<ReplacementPanel
					game={game}
					play={play}
				/>
			);
		default:
			return <EndPanel game={game} />;
	}
}

function ConsoleBody({ game }: Props) {
	const { busy, confirm } = useHostIntent();
	const { turnEnd } = game;
	// Le tour suivant est déjà prêt, mais la console reste sur l'équipe dont la salle regarde le résultat
	const activeTeam = game.teams.find(
		({ id }) => id === (turnEnd?.teamId ?? game.play?.activeTeamId),
	);
	const isInProgress =
		game.status === GameStatusEnum.RUNNING ||
		game.status === GameStatusEnum.PAUSED;
	const canAdjust =
		!game.freePlay && (isInProgress || game.status === GameStatusEnum.FINISHED);

	return (
		<div className={styles.console}>
			<ConsoleHeader game={game} />
			{game.freePlay && isInProgress && (
				<p className={styles.freePlay}>
					Hors compétition : plus aucun point ne compte, le classement officiel
					reste celui du verrouillage.
				</p>
			)}
			{isInProgress && activeTeam !== undefined && game.play !== null && (
				<ActiveTeamBanner
					name={activeTeam.name}
					color={activeTeam.color}
					turnNumber={game.play.turnNumber - (turnEnd === null ? 0 : 1)}
					successCount={game.play.successCount}
				/>
			)}
			<div className={styles.body}>
				<main className={styles.main}>
					<PhasePanel game={game} />
				</main>
				<aside className={styles.side}>
					<RankingList
						teams={game.teams}
						activeTeamId={isInProgress ? (activeTeam?.id ?? null) : null}
					/>
					{isInProgress && (
						<details className={globalStyles.card}>
							<summary className={styles.summary}>Équipes en pause</summary>
							<TeamPauseList game={game} />
						</details>
					)}
					{canAdjust && (
						<div className={globalStyles.card}>
							<AdjustScoreForm game={game} />
						</div>
					)}
					{isInProgress && (
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
							disabled={busy}
							onClick={() =>
								confirm({
									dialog: HostDialogEnum.FINISH_GAME,
									action: { type: GameActionEnum.FINISH_GAME },
								})
							}
						>
							<Flag
								size={18}
								aria-hidden
							/>
							Terminer la partie
						</button>
					)}
				</aside>
			</div>
		</div>
	);
}

/**
 * La console du présentateur, pensée pour une tablette à l'horizontale : le tour en cours au centre, le classement
 * et les actions rares sur le côté. Chaque action importante s'annonce une seconde à la TV avant de partir, et le
 * serveur refuse un double appui
 */
export function HostConsole({ game }: Props) {
	return (
		<HostIntentProvider game={game}>
			<ConsoleBody game={game} />
		</HostIntentProvider>
	);
}
