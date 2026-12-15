import { createUserGameBodySchema } from "@citadel/specs/src/projects/backlog/endpoint/userGames/createUserGame/createUserGameBodySchema";
import { createUserVersionBodySchema } from "@citadel/specs/src/projects/backlog/endpoint/userVersions/createUserVersion/createUserVersionBodySchema";
import { SeriesChoiceKindEnum } from "@citadel/specs/src/projects/backlog/enum/seriesChoiceKind.enum";
import { StatusEnum } from "@citadel/specs/src/projects/backlog/enum/status.enum";
import { isFinishedStatus } from "@citadel/specs/src/projects/backlog/helper/status/isFinishedStatus";
import { isStatusAllowed } from "@citadel/specs/src/projects/backlog/helper/status/isStatusAllowed";
import { CopyPlus, LibraryBig } from "lucide-react";
import { useState } from "react";

import { checkInput } from "../../../../../../common/validation/checkInput";
import { backlogFieldLabels } from "../../../../api/backlogFieldLabels";
import type { StoredGameFm } from "../../../../api/model/storedGameFm.type";
import { useCreateUserGame } from "../../../../api/userGame/useCreateUserGame";
import { useTakenVersionPlatforms } from "../../../../api/userGame/useTakenVersionPlatforms";
import { useCreateUserVersion } from "../../../../api/userVersion/useCreateUserVersion";
import styles from "../../../../backlog.module.scss";
import { Callout } from "../../../../components/Callout";
import { Modal } from "../../../../components/Modal";
import { completeVersionPlatform } from "../../../../helper/platform/completeVersionPlatform";
import type { CustomizationDraft } from "../../../../helper/series/customizationDraft.type";
import { DEFAULT_USER_VERSION_DRAFT } from "../../defaultUserVersionDraft";
import type { UserVersionDraft } from "../../userVersionDraft.type";
import { FinishDateModal } from "../FinishDateModal";
import { GameReleaseLine } from "../GameReleaseLine";
import { ModalActions } from "../ModalActions";
import { SectionTitle } from "../SectionTitle";
import { UserGameFields } from "../UserGameFields";
import { UserVersionDraftFields } from "../UserVersionDraftFields";
import { VersionPlatformFields } from "../VersionPlatformFields";

type Props = {
	storedGame: StoredGameFm;
	versionId: number | null;
	imageIds: string[] | null;
	// Recommence avec une nouvelle version jouée du même jeu, sans fermer la fenêtre
	onAddAnother: () => void;
	onClose: () => void;
};

/**
 * Ajout au backlog : la personnalisation si le jeu n'y est pas encore, puis version, plateforme
 * et données du joueur. Pour un jeu déjà dans le backlog, « Ajouter une version jouée ». Avec un statut de fin sans date de
 * fin, la date est demandée avant l'envoi
 */
export function AddUserVersionForm({
	storedGame,
	versionId,
	imageIds,
	onAddAnother,
	onClose,
}: Props) {
	const isNewToBacklog = storedGame.customization === null;
	const originalVersion = storedGame.versions.find(
		({ isOriginal }) => isOriginal,
	);
	const [customization, setCustomization] = useState<CustomizationDraft>(
		() => ({
			imageId: imageIds?.at(0) ?? originalVersion?.coverImageId ?? null,
			// Facultatif : sans type de fin tant que le joueur n'en choisit pas
			endingType: null,
			series: { kind: SeriesChoiceKindEnum.PROPOSED },
			seriesNumber: null,
		}),
	);
	const [draft, setDraft] = useState<UserVersionDraft>(() => ({
		...DEFAULT_USER_VERSION_DRAFT,
		versionId: storedGame.versions.some(({ id }) => id === versionId)
			? versionId
			: null,
	}));
	// La date de fin demandée avant l'envoi, et ce qui suit : fermer, ou ajouter une autre version jouée
	const [askingFinishDateFor, setAskingFinishDateFor] = useState<
		"close" | "addAnother" | null
	>(null);
	const takenVersionPlatforms = useTakenVersionPlatforms(storedGame.id);
	const createUserGame = useCreateUserGame(storedGame.id);
	const createUserVersion = useCreateUserVersion(storedGame.id);

	const endingType =
		storedGame.customization?.endingType ?? customization.endingType;
	const gameName = storedGame.frenchName ?? storedGame.name;
	const { versionId: chosenVersionId, platformId: chosenPlatformId } =
		completeVersionPlatform(storedGame.versions, takenVersionPlatforms, draft);
	const isTaken = takenVersionPlatforms.some(
		(taken) =>
			taken.versionId === chosenVersionId &&
			taken.platformId === chosenPlatformId,
	);
	const userVersion =
		chosenVersionId === null || chosenPlatformId === null
			? null
			: { ...draft, versionId: chosenVersionId, platformId: chosenPlatformId };
	const userGameCheck =
		userVersion === null
			? null
			: checkInput(
					createUserGameBodySchema,
					{ gameId: storedGame.id, customization, userVersion },
					backlogFieldLabels,
				);
	const userVersionCheck =
		userVersion === null
			? null
			: checkInput(
					createUserVersionBodySchema,
					userVersion,
					backlogFieldLabels,
				);
	const check = isNewToBacklog ? userGameCheck : userVersionCheck;

	function submit(finishDate: string | null, next: "close" | "addAnother") {
		if (isNewToBacklog && userGameCheck?.isValid === true)
			createUserGame.mutate({
				...userGameCheck.data,
				userVersion: { ...userGameCheck.data.userVersion, finishDate },
			});
		else if (!isNewToBacklog && userVersionCheck?.isValid === true)
			createUserVersion.mutate({ ...userVersionCheck.data, finishDate });
		if (next === "addAnother") onAddAnother();
		else onClose();
	}

	// Avec un statut de fin sans date de fin, la date est demandée avant l'envoi
	function validate(next: "close" | "addAnother") {
		if (isFinishedStatus(draft.status) && draft.finishDate === null)
			setAskingFinishDateFor(next);
		else submit(draft.finishDate, next);
	}

	if (askingFinishDateFor !== null)
		return (
			<FinishDateModal
				subtitle={gameName}
				onCancel={() => submit(null, askingFinishDateFor)}
				onValidate={(finishDate) => submit(finishDate, askingFinishDateFor)}
			/>
		);

	return (
		<Modal
			title={
				isNewToBacklog ? "Ajouter au backlog" : "Ajouter une version jouée"
			}
			subtitle={gameName}
			icon={isNewToBacklog ? LibraryBig : CopyPlus}
			size="lg"
			canMinimize
			actions={
				<ModalActions
					canValidate={check?.isValid === true && !isTaken}
					chainLabel="Valider et en ajouter une autre"
					onCancel={onClose}
					onValidate={() => validate("close")}
					onValidateAndChain={() => validate("addAnother")}
				/>
			}
			onClose={onClose}
		>
			<section className={styles.modalSection}>
				<GameReleaseLine
					firstReleaseDate={storedGame.firstReleaseDate}
					isCancelled={storedGame.isCancelled}
					igdbUrl={storedGame.igdbUrl}
				/>
			</section>
			{isNewToBacklog && (
				<section className={styles.modalSection}>
					<SectionTitle>Personnalisation</SectionTitle>
					<UserGameFields
						gameId={storedGame.id}
						draft={customization}
						proposedSeries={storedGame.proposedSeries}
						currentSeriesId={null}
						currentSeriesNumber={null}
						onChange={(nextCustomization) => {
							setCustomization(nextCustomization);
							// Sans type de fin, un statut de fin choisi retombe à « Pas commencé »
							setDraft({
								...draft,
								status: isStatusAllowed(
									draft.status,
									nextCustomization.endingType,
								)
									? draft.status
									: StatusEnum.NOT_STARTED,
							});
						}}
					/>
				</section>
			)}
			<section className={styles.modalSection}>
				<SectionTitle>Version jouée</SectionTitle>
				<div className={styles.formStack}>
					<Callout>
						Choisissez la version jouée, puis la plateforme.
						{isNewToBacklog &&
							" Annuler laisse le jeu en base, hors du backlog."}
					</Callout>
					<VersionPlatformFields
						gameName={storedGame.name}
						versions={storedGame.versions}
						takenVersionPlatforms={takenVersionPlatforms}
						versionId={chosenVersionId}
						platformId={chosenPlatformId}
						onChange={(nextVersionId, platformId) =>
							setDraft({ ...draft, versionId: nextVersionId, platformId })
						}
					/>
				</div>
			</section>
			<section className={styles.modalSection}>
				<SectionTitle>
					Mes données <span className={styles.optionalTag}>optionnel</span>
				</SectionTitle>
				<UserVersionDraftFields
					draft={draft}
					endingType={endingType}
					dlcs={storedGame.dlcs}
					onChange={setDraft}
				/>
				{check?.isValid === false && (
					<Callout tone="danger">{check.message}</Callout>
				)}
			</section>
		</Modal>
	);
}
