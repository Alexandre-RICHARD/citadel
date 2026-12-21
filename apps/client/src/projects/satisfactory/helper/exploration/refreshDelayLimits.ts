export const REFRESH_DELAY_LIMITS = {
	player: { min: 25, max: 2000, step: 25, default: 200 },
	collectibles: { min: 1000, max: 30_000, step: 1000, default: 3000 },
} as const;
