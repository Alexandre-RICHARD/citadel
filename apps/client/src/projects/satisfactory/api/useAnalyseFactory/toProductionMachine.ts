import type { ExtractorDto } from "@citadel/specs/src/projects/satisfactory/dto/extractorDto.type";
import type { FactoryDto } from "@citadel/specs/src/projects/satisfactory/dto/factoryDto.type";

import type { ProductionMachine } from "../../type/productionMachine.type";

export function toProductionMachine(
	dto: ExtractorDto | FactoryDto,
): ProductionMachine {
	const { ID, Name, ManuSpeed, IsPaused, IsConfigured, production, location } =
		dto;
	const ingredients = "ingredients" in dto ? (dto.ingredients ?? []) : [];

	// Le jeu donne les débits au réglage actuel
	function toFullSpeed(perMinute: number): number {
		return (perMinute / ManuSpeed) * 100;
	}
	const isRunnable = IsConfigured && ManuSpeed > 0;

	return {
		id: ID,
		name: Name,
		speed: ManuSpeed,
		isPaused: IsPaused,
		inputs: isRunnable
			? ingredients
					.filter((ingredient) => ingredient !== null)
					.map((ingredient) => ({
						itemClassName: ingredient.ClassName,
						itemName: ingredient.Name,
						perMinuteAtFullSpeed: toFullSpeed(ingredient.MaxConsumed),
					}))
			: [],
		outputs: isRunnable
			? (production ?? []).map((product) => ({
					itemClassName: product.ClassName,
					itemName: product.Name,
					perMinuteAtFullSpeed: toFullSpeed(product.MaxProd),
				}))
			: [],
		location: { x: location.x, y: location.y, z: location.z },
	};
}
