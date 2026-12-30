import { ToastVariantEnum } from "@citadel/design-system/src/organisms/Toaster/toastVariant.enum";
import { GameActionEnum } from "@citadel/specs/src/projects/tunnel/enum/gameAction.enum";
import { SceneEnum } from "@citadel/specs/src/projects/tunnel/enum/scene.enum";
import { BookOpen, Copy, Home, MonitorPlay } from "lucide-react";

import { toastStore } from "../../../../../../common/toast/toastStore";
import { usePlayAction } from "../../../../api/host/usePlayAction";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { GameQrCode } from "../../../../components/GameQrCode";
import globalStyles from "../../../../globalStyles.module.scss";
import { buildPlayPath } from "../../../../routing/buildPlayPath";
import { SetupSection } from "../SetupSection";
import styles from "./invitationSection.module.scss";

type Props = {
	game: HostGameFm;
	// Choisir la scène de la TV met fin à la présentation des équipes, qui la recouvrirait
	onShowScene: () => void;
};

// Le code, le lien et le QR code de l'écran joueurs, et ce que la TV affiche pendant la préparation
export function InvitationSection({ game, onShowScene }: Props) {
	const playAction = usePlayAction(game.id);
	const playUrl = `${window.location.origin}${buildPlayPath(game.code)}`;

	function showScene(scene: SceneEnum.LOBBY | SceneEnum.RULES) {
		onShowScene();
		playAction.mutate({ type: GameActionEnum.SHOW_SCENE, scene });
	}

	return (
		<SetupSection
			step={1}
			title="Inviter les joueurs"
			lead="Ouvrir l’écran joueurs sur la TV, ou scanner le QR code avec un téléphone. Les joueurs voient la préparation en direct, jamais les questions."
		>
			<div className={styles.invitation}>
				<div className={styles.qr}>
					<GameQrCode url={playUrl} />
				</div>
				<div className={styles.details}>
					<p className={styles.codeLabel}>Code de la partie</p>
					<p className={styles.code}>{game.code}</p>
					<div className={styles.actions}>
						<a
							className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
							href={buildPlayPath(game.code)}
							target="_blank"
							rel="noreferrer"
						>
							<MonitorPlay
								size={18}
								aria-hidden
							/>
							Ouvrir l’écran joueurs
						</a>
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
							onClick={() => {
								void navigator.clipboard.writeText(playUrl).then(() =>
									toastStore.push({
										variant: ToastVariantEnum.SUCCESS,
										message: "Lien copié",
									}),
								);
							}}
						>
							<Copy
								size={18}
								aria-hidden
							/>
							Copier le lien
						</button>
					</div>
					<p className={styles.viewers}>
						{game.viewerCount === 0
							? "Aucun écran joueurs connecté"
							: `${game.viewerCount} écran${game.viewerCount > 1 ? "s" : ""} joueurs connecté${game.viewerCount > 1 ? "s" : ""}`}
					</p>
					<div
						className={styles.scenes}
						role="group"
						aria-label="Scène affichée à la TV"
					>
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
							aria-pressed={game.scene === SceneEnum.LOBBY}
							onClick={() => showScene(SceneEnum.LOBBY)}
							disabled={playAction.isPending}
						>
							<Home
								size={18}
								aria-hidden
							/>
							Afficher la préparation
						</button>
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
							aria-pressed={game.scene === SceneEnum.RULES}
							onClick={() => showScene(SceneEnum.RULES)}
							disabled={playAction.isPending}
						>
							<BookOpen
								size={18}
								aria-hidden
							/>
							Afficher les règles
						</button>
					</div>
				</div>
			</div>
		</SetupSection>
	);
}
