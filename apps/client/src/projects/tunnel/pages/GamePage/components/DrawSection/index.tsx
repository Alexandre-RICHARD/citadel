import { ConfirmDialog } from "@citadel/design-system/src/molecules/ConfirmDialog";
import { Dices, Printer } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

import { useDrawGame } from "../../../../api/host/useDrawGame";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import { difficulties } from "../../../../helper/difficulty/difficulties";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import { countByDifficulty } from "../../../../helper/game/countByDifficulty";
import { buildGameSheetPath } from "../../../../routing/buildGameSheetPath";
import { SetupSection } from "../SetupSection";
import styles from "./drawSection.module.scss";

type Props = { game: HostGameFm };

// Le tirage, relançable tant que la partie est en brouillon, et sa répartition par niveau
export function DrawSection({ game }: Props) {
	const draw = useDrawGame(game.id);
	const [isConfirming, setIsConfirming] = useState(false);
	const isDrawn = game.drawnAt !== null;

	return (
		<SetupSection
			step={4}
			title="Tirage"
			lead="Chaque thème reçoit ses questions, réparties au mieux entre les niveaux, de la plus facile à la plus dure. Les autres restent en réserve."
		>
			<div className={styles.actions}>
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
					disabled={game.themes.length === 0 || draw.isPending}
					onClick={() =>
						isDrawn ? setIsConfirming(true) : draw.mutate(undefined)
					}
				>
					<Dices
						size={18}
						aria-hidden
					/>
					{isDrawn ? "Refaire le tirage" : "Tirer les questions"}
				</button>
				{isDrawn && (
					<Link
						className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
						to={buildGameSheetPath(game.id)}
						target="_blank"
					>
						<Printer
							size={18}
							aria-hidden
						/>
						Fiche de secours
					</Link>
				)}
			</div>

			{isDrawn && (
				<div className={styles.tableWrapper}>
					<table className={styles.table}>
						<thead>
							<tr>
								<th scope="col">Thème</th>
								{difficulties.map((difficulty) => (
									<th
										key={difficulty}
										scope="col"
									>
										{difficultyLabels[difficulty]}
									</th>
								))}
								<th scope="col">Total</th>
								<th scope="col">Réserve</th>
							</tr>
						</thead>
						<tbody>
							{game.themes.map((theme) => (
								<tr key={theme.id}>
									<th scope="row">
										<span className={styles.theme}>
											<ThemeTile
												icon={theme.icon}
												color={theme.color}
												size={2.8}
											/>
											{theme.name}
										</span>
									</th>
									{countByDifficulty(theme.questions).map((count, index) => (
										<td
											// L'index est le niveau : la liste a toujours quatre cases, dans le même ordre
											// eslint-disable-next-line react/no-array-index-key
											key={index}
										>
											{count}
										</td>
									))}
									<td className={styles.total}>{theme.questions.length}</td>
									<td>{theme.reserveCount}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}

			<ConfirmDialog
				open={isConfirming}
				title="Refaire le tirage ?"
				description="Les questions tirées repartent dans la banque, et un nouveau tirage les remplace."
				confirmLabel="Refaire le tirage"
				onConfirm={() => {
					setIsConfirming(false);
					draw.mutate(undefined);
				}}
				onCancel={() => setIsConfirming(false)}
			/>
		</SetupSection>
	);
}
