import { getOnlyValue } from "@citadel/common/src/universal/array/getOnlyValue";
import { getUniqueValues } from "@citadel/common/src/universal/array/getUniqueValues";

import type { StoredVersionFm } from "../../api/model/storedVersionFm.type";
import type { TakenVersionPlatform } from "./takenVersionPlatform.type";
import type { VersionPlatformChoice } from "./versionPlatformChoice.type";

type Version = Pick<StoredVersionFm, "id" | "platformOptions">;

function getFreePlatforms(version: Version, taken: TakenVersionPlatform[]) {
	return version.platformOptions.filter(
		(platform) =>
			!taken.some(
				({ versionId, platformId }) =>
					versionId === version.id && platformId === platform.id,
			),
	);
}

function completePlatformId(
	version: Version,
	taken: TakenVersionPlatform[],
	platformId: number | null,
): number | null {
	const freePlatforms = getFreePlatforms(version, taken);
	const wantedId =
		platformId ??
		getOnlyValue(
			getUniqueValues(
				freePlatforms.map(({ id, parentPlatformId }) => parentPlatformId ?? id),
			),
		);
	if (wantedId === null || freePlatforms.some(({ id }) => id === wantedId))
		return wantedId;
	// Déjà jouée elle-même : il ne reste que ses sous-plateformes
	const onlySubPlatform = getOnlyValue(
		freePlatforms.filter(
			({ parentPlatformId }) => parentPlatformId === wantedId,
		),
	);
	return onlySubPlatform?.id ?? wantedId;
}

/**
 * Le choix d'une version jouée, complété de ce qui n'a qu'une possibilité : la version, puis la plateforme. Ce qui est
 * déjà joué n'en est plus une
 */
export function completeVersionPlatform(
	versions: Version[],
	taken: TakenVersionPlatform[],
	{ versionId, platformId }: VersionPlatformChoice,
): VersionPlatformChoice {
	const chosenVersionId =
		versionId ??
		getOnlyValue(
			versions.filter((version) => getFreePlatforms(version, taken).length > 0),
		)?.id ??
		null;
	const version = versions.find(({ id }) => id === chosenVersionId);
	return {
		versionId: chosenVersionId,
		platformId:
			version === undefined
				? platformId
				: completePlatformId(version, taken, platformId),
	};
}
