import type { DropPodDto } from "@citadel/specs/src/projects/satisfactory/dto/dropPodDto.type";

import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";
import { toMeters } from "../../helper/exploration/toMeters";
import type { Collectible } from "../../type/collectible.type";

function getRequirement({
	Opened,
	RequiredItem,
	RequiredPower,
}: DropPodDto): string | undefined {
	if (Opened) return undefined;
	const requirements = [
		RequiredPower > 0 ? `${RequiredPower} MW` : undefined,
		RequiredItem.Amount > 0
			? `${RequiredItem.Amount} × ${RequiredItem.Name}`
			: undefined,
	].filter((requirement) => requirement !== undefined);
	return requirements.length > 0 ? requirements.join(" + ") : undefined;
}

export function dropPodsDtoToFmMapper(dto: DropPodDto[]): Collectible[] {
	return dto
		.filter(({ Looted }) => !Looted)
		.map((dropPod) => ({
			id: dropPod.ID,
			category: CollectibleCategoryEnum.HardDrive,
			name: "Disque dur",
			itemClassName: undefined,
			amount: 1,
			detail: getRequirement(dropPod),
			location: toMeters(dropPod.location),
		}));
}
