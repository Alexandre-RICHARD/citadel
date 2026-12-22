import type { TunnelColorEnum } from "../../enum/tunnelColor.enum.ts";

// Un thème tel que le voit un compte. Les compteurs ne portent que sur ses propres questions, même dans un thème
// public. questionCountByDifficulty : [faciles, intermédiaires, difficiles, extrêmes]
export type ThemeDto = {
	id: number;
	name: string;
	icon: string;
	color: TunnelColorEnum;
	isPublic: boolean;
	questionCountByDifficulty: [number, number, number, number];
	usedQuestionCount: number;
};
