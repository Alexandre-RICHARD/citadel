import { ConfirmDialog } from "@citadel/design-system/src/molecules/ConfirmDialog";
import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum";
import { TurnPhaseEnum } from "@citadel/specs/src/projects/tunnel/enum/turnPhase.enum";
import { Flag } from "lucide-react";
import { useState } from "react";

import { usePlayAction } from "../../../../api/host/usePlayAction";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { RankingList } from "../../../../components/RankingList";
import globalStyles from "../../../../globalStyles.module.scss";
import { ActiveTeamBanner } from "../ActiveTeamBanner";
import { AdjustScoreForm } from "../AdjustScoreForm";
import { ChooseThemePanel } from "../ChooseThemePanel";
import { ConsoleHeader } from "../ConsoleHeader";
import { DecidePanel } from "../DecidePanel";
import { EndPanel } from "../EndPanel";
import { QuestionPanel } from "../QuestionPanel";
import styles from "./hostConsole.module.scss";

type Props = { game: HostGameFm };

// Le panneau du moment, selon la phase du tour
function PhasePanel({ game }: Props) {
	const { play } = game;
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
		default:
			return <EndPanel game={game} />;
	}
}

/**
 * La console du présentateur, pensée pour une tablette à l'horizontale : le tour en cours au centre, le classement
 * et les actions rares sur le côté. Chaque appui attend la réponse du serveur, qui refuse un double appui
 */
export function HostConsole({ game }: Props) {
	const playAction = usePlayAction(game.id);
	const [isConfirmingFinish, setIsConfirmingFinish] = useState(false);
	const activeTeam = game.teams.find(
		({ id }) => id === game.play?.activeTeamId,
	);
	const isRunning = game.status === GameStatusEnum.RUNNING;
	const canAdjust = isRunning || game.status === GameStatusEnum.FINISHED;

	return (
		<div className={styles.console}>
			<ConsoleHeader game={game} />
			{isRunning && activeTeam !== undefined && game.play !== null && (
				<ActiveTeamBanner
					name={activeTeam.name}
					color={activeTeam.color}
					turnNumber={game.play.turnNumber}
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
						activeTeamId={isRunning ? (activeTeam?.id ?? null) : null}
					/>
					{canAdjust && (
						<div className={globalStyles.card}>
							<AdjustScoreForm game={game} />
						</div>
					)}
					{isRunning && (
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
							disabled={playAction.isPending}
							onClick={() => setIsConfirmingFinish(true)}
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
			<ConfirmDialog
				open={isConfirmingFinish}
				title="Terminer la partie ?"
				description="Plus aucun tour ne se joue ; les points en suspens restent dans leur thème. La TV affiche le classement."
				confirmLabel="Terminer"
				destructive
				onConfirm={() => {
					setIsConfirmingFinish(false);
					playAction.mutate({ type: GameActionEnum.FINISH_GAME });
				}}
				onCancel={() => setIsConfirmingFinish(false)}
			/>
		</div>
	);
}
