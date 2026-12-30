import type { PublicGameFm } from "../../../../api/model/publicGameFm.type";
import { GameQrCode } from "../../../../components/GameQrCode";
import { TeamChip } from "../../../../components/TeamChip";
import { ThemeTile } from "../../../../components/ThemeTile";
import { sortByPlayOrder } from "../../../../helper/game/sortByPlayOrder";
import { buildPlayPath } from "../../../../routing/buildPlayPath";
import styles from "./lobbyScene.module.scss";

type Props = { game: PublicGameFm };

// L'attente, puis la préparation en direct : thèmes, équipes, membres et ordre de passage, à mesure qu'ils arrivent
export function LobbyScene({ game }: Props) {
	const teams = sortByPlayOrder(game.teams);

	return (
		<div className={styles.lobby}>
			<div className={styles.hero}>
				<h1 className={styles.name}>{game.name}</h1>
				<div className={styles.join}>
					<div className={styles.qr}>
						<GameQrCode
							url={`${window.location.origin}${buildPlayPath(game.code)}`}
						/>
					</div>
					<div>
						<p className={styles.joinLabel}>Rejoindre avec le code</p>
						<p className={styles.code}>{game.code}</p>
					</div>
				</div>
			</div>

			{(game.themes.length > 0 || teams.length > 0) && (
				<div className={styles.preparation}>
					{game.themes.length > 0 && (
						<section className={styles.block}>
							<h2 className={styles.blockTitle}>
								{game.themes.length} thème{game.themes.length > 1 ? "s" : ""}
							</h2>
							<ul className={styles.themes}>
								{game.themes.map((theme) => (
									<li
										key={theme.id}
										className={styles.theme}
									>
										<ThemeTile
											icon={theme.icon}
											color={theme.color}
											size={1.4}
											unit="em"
										/>
										<span className={styles.themeName}>{theme.name}</span>
										<span className={styles.count}>
											{theme.questionCount} question
											{theme.questionCount > 1 ? "s" : ""}
										</span>
									</li>
								))}
							</ul>
						</section>
					)}
					{teams.length > 0 && (
						<section className={styles.block}>
							<h2 className={styles.blockTitle}>Ordre de passage</h2>
							<ol className={styles.teams}>
								{teams.map((team) => (
									<li
										key={team.id}
										className={styles.team}
									>
										<TeamChip
											name={team.name}
											color={team.color}
										/>
										{team.members.length > 0 && (
											<span className={styles.members}>
												{team.members.join(", ")}
											</span>
										)}
									</li>
								))}
							</ol>
						</section>
					)}
				</div>
			)}
		</div>
	);
}
