import type { ConveyorDto } from "@citadel/specs/src/projects/satisfactory/dto/conveyorDto.type";

import type { Conveyor } from "../../type/conveyor.type";

export function toConveyor({
	ID,
	Name,
	ConnectedTo0,
	ConnectedTo1,
	ItemsPerMinute,
	location0,
}: ConveyorDto): Conveyor {
	return {
		id: ID,
		name: Name,
		fromId: ConnectedTo0 === "" ? undefined : ConnectedTo0,
		toId: ConnectedTo1 === "" ? undefined : ConnectedTo1,
		itemsPerMinute: ItemsPerMinute,
		location: location0,
	};
}
