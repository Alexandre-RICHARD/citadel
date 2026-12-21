import { describe, expect, it } from "vitest";

import { FactoryIssueKindEnum } from "../../enums/factoryIssueKind.enum";
import type { Factory } from "../../type/factory.type";
import type { ProductionMachine } from "../../type/productionMachine.type";
import { findFactoryIssues } from "./findFactoryIssues";

const LOCATION = { x: 0, y: 0, z: 0 };

type Rates = Record<string, number>;

function toRates(rates: Rates) {
	return Object.entries(rates).map(([item, perMinuteAtFullSpeed]) => ({
		itemClassName: item,
		itemName: item,
		perMinuteAtFullSpeed,
	}));
}

function buildMachine(
	id: string,
	inputs: Rates,
	outputs: Rates,
	overrides: Partial<ProductionMachine> = {},
): ProductionMachine {
	return {
		id,
		name: id,
		speed: 100,
		isPaused: false,
		inputs: toRates(inputs),
		outputs: toRates(outputs),
		location: LOCATION,
		...overrides,
	};
}

// Un convoyeur par paire « départ > arrivée » ; split… et merge… sont des répartiteurs, box… des conteneurs
function buildFactory(
	machines: ProductionMachine[],
	belts: string[],
	itemsPerMinute = 60,
): Factory {
	const ends = belts.map((belt) => belt.split(" > "));
	const ids = [...new Set(ends.flat())];
	return {
		machines,
		conveyors: ends.map(([fromId, toId], index) => ({
			id: `belt${index}`,
			name: "belt",
			fromId,
			toId,
			itemsPerMinute,
			location: LOCATION,
		})),
		attachmentIds: ids.filter((id) => /^(?:split|merge)/.test(id)),
		storageIds: ids.filter((id) => id.startsWith("box")),
	};
}

function summarize(factory: Factory) {
	return findFactoryIssues(factory).map(({ id, kind, advice }) => ({
		id,
		kind,
		speed: advice?.advisedSpeed,
	}));
}

const MINER = buildMachine("miner", {}, { ore: 60 });
const SMELTER = buildMachine("smelter", { ore: 30 }, { ingot: 30 });

describe("findFactoryIssues.ts", () => {
	describe("speeds", () => {
		it("SHOULD slow down the upstream machines WHEN the end consumes less", () => {
			const factory = buildFactory(
				[
					MINER,
					SMELTER,
					buildMachine("rods", { ingot: 10 }, { rod: 10 }),
					buildMachine("plates", { ingot: 15 }, { plate: 10 }),
				],
				[
					"miner > smelter",
					"smelter > split",
					"split > rods",
					"split > plates",
					"rods > box1",
					"plates > box2",
				],
			);

			expect(summarize(factory)).toStrictEqual([
				{
					id: "miner",
					kind: FactoryIssueKindEnum.TooFast,
					speed: 41.6667,
				},
				{
					id: "smelter",
					kind: FactoryIssueKindEnum.TooFast,
					speed: 83.3333,
				},
			]);
		});

		it("SHOULD say nothing WHEN everything matches", () => {
			const factory = buildFactory(
				[{ ...MINER, speed: 50 }, SMELTER],
				["miner > smelter", "smelter > box"],
			);

			expect(summarize(factory)).toStrictEqual([]);
		});

		it("SHOULD share the reduction WHEN several machines feed the same belt", () => {
			const factory = buildFactory(
				[
					buildMachine("minerA", {}, { ore: 30 }),
					buildMachine("minerB", {}, { ore: 30 }),
					buildMachine("consumer", { ore: 45 }, { ingot: 45 }),
				],
				[
					"minerA > merge",
					"minerB > merge",
					"merge > consumer",
					"consumer > box",
				],
			);

			expect(summarize(factory).map(({ speed }) => speed)).toStrictEqual([
				75, 75,
			]);
		});

		it("SHOULD speed up a machine up to 100 % WHEN the end needs more", () => {
			const factory = buildFactory(
				[{ ...MINER, speed: 25 }, SMELTER],
				["miner > smelter", "smelter > box"],
			);

			expect(summarize(factory)).toStrictEqual([
				{ id: "miner", kind: FactoryIssueKindEnum.TooSlow, speed: 50 },
			]);
		});

		it("SHOULD split a shortage evenly WHEN the source is at its maximum", () => {
			const factory = buildFactory(
				[
					buildMachine("miner", {}, { ore: 60 }),
					buildMachine("small", { ore: 20 }, { ingot: 20 }),
					buildMachine("big", { ore: 80 }, { plate: 80 }),
				],
				[
					"miner > split",
					"split > small",
					"split > big",
					"small > box1",
					"big > box2",
				],
			);

			expect(summarize(factory)).toStrictEqual([
				{ id: "big", kind: FactoryIssueKindEnum.Shortage, speed: 50 },
			]);
		});
	});

	describe("blocked machines", () => {
		it("SHOULD report an unplugged output and slow down its supplier", () => {
			const factory = buildFactory(
				[MINER, SMELTER, buildMachine("unplugged", { ore: 30 }, { ingot: 30 })],
				[
					"miner > split",
					"split > smelter",
					"split > unplugged",
					"smelter > box",
				],
			);

			expect(summarize(factory)).toStrictEqual([
				{
					id: "unplugged",
					kind: FactoryIssueKindEnum.MissingOutput,
					speed: undefined,
				},
				{ id: "miner", kind: FactoryIssueKindEnum.TooFast, speed: 50 },
			]);
		});

		it("SHOULD report the missing ingredient WHEN only the other one arrives", () => {
			const factory = buildFactory(
				[MINER, buildMachine("assembler", { ore: 60, screw: 10 }, { part: 5 })],
				["miner > assembler", "assembler > box"],
			);

			const [issue] = findFactoryIssues(factory);

			expect(issue?.kind).toBe(FactoryIssueKindEnum.MissingOutput);
			expect(findFactoryIssues(factory)[1]?.explanation).toContain("screw");
		});

		it("SHOULD report a machine WHEN it has no recipe", () => {
			expect(
				summarize(buildFactory([buildMachine("empty", {}, {})], [])),
			).toStrictEqual([
				{
					id: "empty",
					kind: FactoryIssueKindEnum.MissingRecipe,
					speed: undefined,
				},
			]);
		});
	});

	describe("conveyors", () => {
		it("SHOULD report the one that is too slow", () => {
			const factory = buildFactory(
				[
					buildMachine("miner", {}, { ore: 120 }),
					buildMachine("consumer", { ore: 120 }, { ingot: 120 }),
				],
				["miner > consumer", "consumer > box"],
				100,
			);

			const issues = findFactoryIssues(factory);

			expect(issues[0]?.kind).toBe(FactoryIssueKindEnum.SlowConveyor);
			expect(issues[0]?.explanation).toContain("20/min");
		});
	});

	describe("unknown flows", () => {
		it("SHOULD give no speed WHEN a station feeds the machine", () => {
			const factory = buildFactory(
				[SMELTER],
				["station > smelter", "smelter > box"],
			);

			expect(summarize(factory)).toStrictEqual([
				{
					id: "smelter",
					kind: FactoryIssueKindEnum.UnknownFlow,
					speed: undefined,
				},
			]);
		});

		it("SHOULD treat a station as an end that takes everything", () => {
			const factory = buildFactory([MINER], ["miner > station"]);

			expect(summarize(factory)).toStrictEqual([]);
		});
	});

	describe("loops", () => {
		it("SHOULD end WHEN two machines feed each other", () => {
			const factory = buildFactory(
				[
					buildMachine("plastic", { rubber: 60 }, { plastic: 60 }),
					buildMachine("rubber", { plastic: 60 }, { rubber: 60 }),
				],
				["plastic > rubber", "rubber > plastic"],
			);

			expect(summarize(factory)).toStrictEqual([]);
		});
	});
});
