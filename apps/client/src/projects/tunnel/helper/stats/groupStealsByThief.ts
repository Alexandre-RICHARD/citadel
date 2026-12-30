import type { GameStatsFm } from "../../api/model/gameStatsFm.type";

type Thief = {
	teamId: number;
	loot: number;
	victims: { teamId: number; points: number }[];
};

// Le butin de chaque voleuse et ses victimes, les plus gros d'abord
export function groupStealsByThief(steals: GameStatsFm["steals"]): Thief[] {
	const thieves = new Map<number, Thief>();
	for (const { thiefTeamId, victimTeamId, points } of steals) {
		const thief = thieves.get(thiefTeamId) ?? {
			teamId: thiefTeamId,
			loot: 0,
			victims: [],
		};
		thief.loot += points;
		thief.victims.push({ teamId: victimTeamId, points });
		thieves.set(thiefTeamId, thief);
	}
	return [...thieves.values()]
		.map((thief) => ({
			...thief,
			victims: thief.victims.toSorted((a, b) => b.points - a.points),
		}))
		.sort((a, b) => b.loot - a.loot);
}
