import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";
import { GameStatusEnum } from "@citadel/specs/src/projects/tunnel/enum/gameStatus.enum.ts";
import { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";
import { difficultyRules } from "@citadel/specs/src/projects/tunnel/helper/difficulty/difficultyRules.ts";

import type { GameAggregateBean } from "../../../projects/tunnel/bean/game/gameAggregateBean.type.ts";

type BuildOptions = {
	status?: GameStatusEnum;
	// Les niveaux des questions de chaque thème, dans l'ordre de jeu
	themes: DifficultyEnum[][];
	teamCount: number;
};

const COLORS = Object.values(TunnelColorEnum);

/**
 * Une partie en mémoire, déjà tirée. Ids lisibles : thème 100, 200… ; ses questions 101, 102… ; équipes 1, 2…
 */
export function buildGameAggregate({
	status = GameStatusEnum.RUNNING,
	themes,
	teamCount,
}: BuildOptions): GameAggregateBean {
	return {
		game: {
			id: 1,
			userId: 1,
			name: "Partie de test",
			code: "ABCDEFGH",
			recapToken: "x".repeat(24),
			status,
			settings: {
				timerEnabled: true,
				maxQuestionsPerTheme: 10,
				excludeUsedQuestions: true,
				isTest: false,
				firstTierPercent: 60,
			},
			drawnAt: new Date(0),
			startedAt: status === GameStatusEnum.DRAFT ? null : new Date(0),
			createdAt: new Date(0),
		},
		themes: themes.map((difficulties, themeIndex) => {
			const themeId = (themeIndex + 1) * 100;
			return {
				id: themeId,
				sourceThemeId: themeIndex + 1,
				name: `Thème ${themeIndex + 1}`,
				icon: "🎬",
				color: COLORS[themeIndex % COLORS.length] ?? TunnelColorEnum.TEAL,
				position: themeIndex + 1,
				reserveCount: 0,
				availableCount: difficulties.length,
				questions: difficulties.map((difficulty, questionIndex) => ({
					id: themeId + questionIndex + 1,
					position: questionIndex + 1,
					difficulty,
					points: difficultyRules[difficulty].points,
					timerSeconds: difficultyRules[difficulty].timerSeconds,
					statement: `Énoncé ${themeId + questionIndex + 1}`,
					answer: `Réponse ${themeId + questionIndex + 1}`,
					explanation: null,
					hostNote: null,
				})),
			};
		}),
		teams: Array.from({ length: teamCount }, (_, teamIndex) => ({
			id: teamIndex + 1,
			name: `Équipe ${teamIndex + 1}`,
			color: COLORS[teamIndex] ?? TunnelColorEnum.RED,
			playOrder: teamIndex + 1,
			members: [],
		})),
		events: [],
	};
}
