import { roundNumber } from "@citadel/common/src/universal/number/roundNumber";

import { FactoryIssueKindEnum } from "../../enums/factoryIssueKind.enum";
import type { Factory } from "../../type/factory.type";
import type { FactoryIssue } from "../../type/factoryIssue.type";
import type { ItemRate } from "../../type/itemRate.type";
import type { ProductionMachine } from "../../type/productionMachine.type";
import type { BalancedFactory } from "./balancedFactory.type";
import { balanceFactory } from "./balanceFactory";
import { FLUID_CLASS_NAMES } from "./fluidClassNames";

const ISSUE_ORDER = Object.values(FactoryIssueKindEnum);
// En points de pourcentage : en dessous, corriger ne changerait rien
const NOTABLE_GAP = 0.5;
// Le jeu accepte quatre décimales
const SPEED_DECIMALS = 4;

type Diagnosis = Pick<FactoryIssue, "kind" | "explanation"> & {
	hasAdvice?: boolean;
};

function formatRate(perMinuteAtFullSpeed: number, speed: number): string {
	const rate = roundNumber((perMinuteAtFullSpeed * speed) / 100, 2);
	return `${rate.toLocaleString("fr-FR")}/min`;
}

function diagnoseMachine(
	machine: ProductionMachine,
	{ speeds, limits, uncertainMachineIds }: BalancedFactory,
): Diagnosis | null {
	const { id, speed, isPaused, inputs, outputs } = machine;
	const [mainOutput] = outputs;
	if (!mainOutput)
		return {
			kind: FactoryIssueKindEnum.MissingRecipe,
			explanation: "Aucune recette n’est choisie.",
		};
	if (isPaused)
		return {
			kind: FactoryIssueKindEnum.Paused,
			explanation:
				"La machine est en pause : le calcul fait comme si elle n’existait pas.",
		};

	const advisedSpeed = speeds.get(id) ?? 0;
	const limit = limits.get(id);
	const limitingRate: ItemRate | undefined = (
		limit?.side === "supply" ? inputs : outputs
	).find(({ itemClassName }) => itemClassName === limit?.itemClassName);

	if (advisedSpeed < NOTABLE_GAP) {
		if (limitingRate && limit?.side === "demand")
			return {
				kind: FactoryIssueKindEnum.MissingOutput,
				explanation: `Rien ne consomme sa production de « ${limitingRate.itemName} ».`,
			};
		if (limitingRate)
			return {
				kind: FactoryIssueKindEnum.MissingInput,
				explanation: `Aucun « ${limitingRate.itemName} » ne lui parvient.`,
			};
		return null;
	}

	if (
		[...inputs, ...outputs].some((rate) =>
			FLUID_CLASS_NAMES.has(rate.itemClassName),
		)
	)
		return {
			kind: FactoryIssueKindEnum.Fluid,
			explanation: "Elle utilise un fluide : son réglage n’est pas calculé.",
		};

	if (advisedSpeed > speed + NOTABLE_GAP)
		return {
			kind: FactoryIssueKindEnum.TooSlow,
			explanation: `L’aval peut prendre ${formatRate(mainOutput.perMinuteAtFullSpeed, advisedSpeed)} de « ${mainOutput.itemName} », elle n’en sort que ${formatRate(mainOutput.perMinuteAtFullSpeed, speed)}.`,
			hasAdvice: true,
		};
	if (advisedSpeed < speed - NOTABLE_GAP && limitingRate) {
		const advisedRate = formatRate(
			limitingRate.perMinuteAtFullSpeed,
			advisedSpeed,
		);
		const currentRate = formatRate(limitingRate.perMinuteAtFullSpeed, speed);
		return limit?.side === "supply"
			? {
					kind: FactoryIssueKindEnum.Shortage,
					explanation: `Elle reçoit ${advisedRate} de « ${limitingRate.itemName} » sur ${currentRate} : il en manque ${formatRate(limitingRate.perMinuteAtFullSpeed, speed - advisedSpeed)}. Ajoutez une machine en amont, ou réduisez celle-ci.`,
					hasAdvice: true,
				}
			: {
					kind: FactoryIssueKindEnum.TooFast,
					explanation: `L’aval ne prend que ${advisedRate} de « ${limitingRate.itemName} » sur ${currentRate}.`,
					hasAdvice: true,
				};
	}

	if (uncertainMachineIds.has(id))
		return {
			kind: FactoryIssueKindEnum.UnknownFlow,
			explanation:
				"Elle est alimentée par une gare ou un conteneur rempli autrement que par convoyeur : débit inconnu, réglage non vérifié.",
		};
	return null;
}

function findMissingConveyor(
	{ inputs, outputs }: ProductionMachine,
	{ hasInput, hasOutput }: { hasInput: boolean; hasOutput: boolean },
): Diagnosis | null {
	const solidOutput = outputs.find(
		({ itemClassName }) => !FLUID_CLASS_NAMES.has(itemClassName),
	);
	if (solidOutput && !hasOutput)
		return {
			kind: FactoryIssueKindEnum.MissingOutput,
			explanation: `Sa sortie n’est reliée à rien : « ${solidOutput.itemName} » s’y accumule, puis elle s’arrête.`,
		};
	const solidInput = inputs.find(
		({ itemClassName }) => !FLUID_CLASS_NAMES.has(itemClassName),
	);
	if (solidInput && !hasInput)
		return {
			kind: FactoryIssueKindEnum.MissingInput,
			explanation: `Aucun convoyeur ne lui apporte « ${solidInput.itemName} ».`,
		};
	return null;
}

// Rien n'est dit d'une machine bien réglée
export function findFactoryIssues(factory: Factory): FactoryIssue[] {
	const balancedFactory = balanceFactory(factory);
	const suppliedIds = new Set(factory.conveyors.map(({ toId }) => toId));
	const emptiedIds = new Set(factory.conveyors.map(({ fromId }) => fromId));

	const machineIssues = factory.machines.flatMap((machine): FactoryIssue[] => {
		const { id, name, speed, isPaused, outputs, location } = machine;
		const diagnosis =
			(isPaused
				? null
				: findMissingConveyor(machine, {
						hasInput: suppliedIds.has(id),
						hasOutput: emptiedIds.has(id),
					})) ?? diagnoseMachine(machine, balancedFactory);
		if (!diagnosis) return [];

		const { kind, explanation, hasAdvice = false } = diagnosis;
		return [
			{
				id,
				kind,
				name,
				itemName: outputs[0]?.itemName,
				explanation,
				advice: hasAdvice
					? {
							currentSpeed: speed,
							advisedSpeed: roundNumber(
								Math.max(1, balancedFactory.speeds.get(id) ?? 0),
								SPEED_DECIMALS,
							),
						}
					: undefined,
				location,
			},
		];
	});

	const itemNames = new Map(
		factory.machines
			.flatMap(({ inputs, outputs }) => [...inputs, ...outputs])
			.map(({ itemClassName, itemName }) => [itemClassName, itemName]),
	);
	const conveyorIssues = balancedFactory.slowConveyors.flatMap(
		({ conveyorId, itemClassName, blockedPerMinute }): FactoryIssue[] => {
			const conveyor = factory.conveyors.find(({ id }) => id === conveyorId);
			if (!conveyor) return [];
			const itemName = itemNames.get(itemClassName);
			return [
				{
					id: `${conveyorId}:${itemClassName}`,
					kind: FactoryIssueKindEnum.SlowConveyor,
					name: conveyor.name,
					itemName,
					explanation: `Limité à ${formatRate(conveyor.itemsPerMinute, 100)}, il bloque ${formatRate(blockedPerMinute, 100)} de « ${itemName} ».`,
					advice: undefined,
					location: conveyor.location,
				},
			];
		},
	);

	return [...machineIssues, ...conveyorIssues].toSorted(
		(first, second) =>
			ISSUE_ORDER.indexOf(first.kind) - ISSUE_ORDER.indexOf(second.kind),
	);
}
