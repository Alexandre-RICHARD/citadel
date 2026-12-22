import { ConfirmDialog } from "@citadel/design-system/src/molecules/ConfirmDialog";
import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum";
import { gameLimits } from "@citadel/specs/src/projects/tunnel/helper/game/gameLimits";
import { ArrowDown, ArrowUp, Trash2, X } from "lucide-react";
import { useId, useState } from "react";

import { isTemporaryId } from "../../../../../../common/api/mutation/isTemporaryId";
import { useDeleteTeam } from "../../../../api/host/useDeleteTeam";
import { useUpdateTeam } from "../../../../api/host/useUpdateTeam";
import type { HostGameFm } from "../../../../api/model/hostGameFm.type";
import { ColorPicker } from "../../../../components/ColorPicker";
import { CommitOnBlurInput } from "../../../../components/CommitOnBlurInput";
import globalStyles from "../../../../globalStyles.module.scss";
import { useTunnelColor } from "../../../../hooks/useTunnelColor";
import styles from "./teamEditor.module.scss";

type Team = HostGameFm["teams"][number];

type Props = {
	gameId: number;
	team: Team;
	takenColors: readonly TunnelColorEnum[];
	isFirst: boolean;
	isLast: boolean;
	// Un nouvel ordre part déjà : les flèches attendent sa réponse, un clic serait ignoré
	isMoving: boolean;
	onMove: (offset: -1 | 1) => void;
};

/**
 * Une équipe en préparation : nom (enregistré à la sortie du champ), couleur, membres, rang de passage. Une équipe
 * pas encore confirmée par le serveur ne se modifie pas : elle n'a pas encore d'id
 */
export function TeamEditor({
	gameId,
	team,
	takenColors,
	isFirst,
	isLast,
	isMoving,
	onMove,
}: Props) {
	const updateTeam = useUpdateTeam(gameId, team.id);
	const nameId = useId();
	const deleteTeam = useDeleteTeam(gameId, team.id);
	const [member, setMember] = useState("");
	const [isConfirming, setIsConfirming] = useState(false);
	const { hue } = useTunnelColor(team.color);
	const isTemporary = isTemporaryId(team.id);

	function save(patch: Partial<Pick<Team, "name" | "color" | "members">>) {
		updateTeam.mutate({
			name: team.name,
			color: team.color,
			members: team.members,
			...patch,
		});
	}

	function addMember() {
		const name = member.trim();
		// Pendant l’envoi du membre précédent, le prénom tapé reste dans le champ au lieu d’être perdu
		if (
			name === "" ||
			team.members.length >= gameLimits.maxMembersPerTeam ||
			updateTeam.isPending
		)
			return;
		save({ members: [...team.members, name] });
		setMember("");
	}

	return (
		<li
			className={styles.team}
			style={{ borderColor: hue }}
			data-temporary={isTemporary || undefined}
		>
			<fieldset
				className={styles.fieldset}
				disabled={isTemporary}
			>
				<legend className={styles.order}>Équipe {team.playOrder}</legend>
				<div className={styles.top}>
					<label
						className={`${globalStyles.field} ${styles.name}`}
						htmlFor={nameId}
					>
						Nom
						<CommitOnBlurInput
							id={nameId}
							key={team.name}
							className={globalStyles.input}
							value={team.name}
							maxLength={50}
							onCommit={(draft) => {
								const name = draft.trim();
								if (name === "") return false;
								if (name !== team.name) save({ name });
								return true;
							}}
						/>
					</label>
					<div className={styles.topActions}>
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
							aria-label={`Faire passer ${team.name} plus tôt`}
							disabled={isFirst || isMoving}
							onClick={() => onMove(-1)}
						>
							<ArrowUp
								size={18}
								aria-hidden
							/>
						</button>
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
							aria-label={`Faire passer ${team.name} plus tard`}
							disabled={isLast || isMoving}
							onClick={() => onMove(1)}
						>
							<ArrowDown
								size={18}
								aria-hidden
							/>
						</button>
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
							aria-label={`Supprimer ${team.name}`}
							onClick={() => setIsConfirming(true)}
						>
							<Trash2
								size={18}
								aria-hidden
							/>
						</button>
					</div>
				</div>

				<ColorPicker
					label="Couleur"
					value={team.color}
					takenColors={takenColors}
					onChange={(color) => save({ color })}
				/>

				<div className={styles.members}>
					<span className={styles.membersLabel}>
						Membres ({team.members.length}/{gameLimits.maxMembersPerTeam})
					</span>
					{team.members.length > 0 && (
						<ul className={styles.memberList}>
							{team.members.map((name, index) => (
								<li
									// Deux membres peuvent porter le même prénom : l'index les distingue
									// eslint-disable-next-line react/no-array-index-key
									key={`${name}-${index}`}
									className={styles.member}
								>
									{name}
									<button
										type="button"
										className={styles.removeMember}
										aria-label={`Retirer ${name}`}
										onClick={() =>
											save({
												members: team.members.filter(
													(_, position) => position !== index,
												),
											})
										}
									>
										<X
											size={14}
											aria-hidden
										/>
									</button>
								</li>
							))}
						</ul>
					)}
					<div className={styles.addMember}>
						<input
							className={globalStyles.input}
							value={member}
							maxLength={50}
							placeholder="Prénom, puis Entrée"
							aria-label={`Ajouter un membre à ${team.name}`}
							disabled={team.members.length >= gameLimits.maxMembersPerTeam}
							onChange={(event) => setMember(event.target.value)}
							onKeyDown={(event) => {
								if (event.key !== "Enter") return;
								event.preventDefault();
								addMember();
							}}
						/>
						<button
							type="button"
							className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
							disabled={member.trim() === ""}
							onClick={addMember}
						>
							Ajouter
						</button>
					</div>
				</div>
			</fieldset>

			<ConfirmDialog
				open={isConfirming}
				title={`Supprimer l’équipe ${team.name} ?`}
				description="Les équipes suivantes avancent d’un rang dans l’ordre de passage."
				confirmLabel="Supprimer"
				destructive
				onConfirm={() => {
					setIsConfirming(false);
					deleteTeam.mutate(undefined);
				}}
				onCancel={() => setIsConfirming(false)}
			/>
		</li>
	);
}
