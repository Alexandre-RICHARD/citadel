import { TrophyEnum } from "@citadel/specs/src/projects/tunnel/enum/trophy.enum";

import type { StatsTrophyFm } from "../../api/model/statsTrophyFm.type";
import { countOf } from "./countOf";

type TrophyText = {
	emoji: string;
	title: string;
	describe: (winner: StatsTrophyFm["winners"][number]) => string;
};

export const trophyTexts: Record<TrophyEnum, TrophyText> = {
	[TrophyEnum.LONGEST_TUNNEL]: {
		emoji: "🚇",
		title: "Le plus long tunnel",
		describe: ({ value }) => `${value} bonnes réponses d’affilée`,
	},
	[TrophyEnum.FINEST_FALL]: {
		emoji: "🪂",
		title: "La plus belle chute",
		describe: ({ value }) => `${value} bonnes réponses, et patatras`,
	},
	[TrophyEnum.HEIST]: {
		emoji: "🦹",
		title: "Le casse du siècle",
		describe: ({ value }) => `${countOf(value, "point")} volés d’un coup`,
	},
	[TrophyEnum.JACKPOT]: {
		emoji: "🎰",
		title: "Le jackpot",
		describe: ({ value }) => `${countOf(value, "point")} en un encaissement`,
	},
	[TrophyEnum.SO_CLOSE]: {
		emoji: "💔",
		title: "Si près du but",
		describe: ({ value }) =>
			`une cagnotte de ${countOf(value, "point")} envolée sur une erreur`,
	},
	[TrophyEnum.PIGEON]: {
		emoji: "🐦",
		title: "Le pigeon",
		describe: ({ value }) =>
			`${countOf(value, "point")} partis chez les autres`,
	},
	[TrophyEnum.DAREDEVIL]: {
		emoji: "🔥",
		title: "La tête brûlée",
		describe: ({ value, outOf }) =>
			`a continué ${value} fois sur ${outOf ?? value}`,
	},
	[TrophyEnum.CAUTIOUS]: {
		emoji: "🐢",
		title: "La prudente",
		describe: ({ value, outOf }) =>
			`s’est arrêtée ${value} fois sur ${outOf ?? value}`,
	},
	[TrophyEnum.BRILLIANT]: {
		emoji: "✨",
		title: "Les plus brillants",
		describe: ({ value }) => `${value} bonus`,
	},
};
