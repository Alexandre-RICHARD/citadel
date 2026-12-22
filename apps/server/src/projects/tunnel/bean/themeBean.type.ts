import type { ThemeFieldsBean } from "./themeFieldsBean.type.ts";

// Les compteurs ne portent que sur les questions du compte qui lit
export type ThemeBean = ThemeFieldsBean & {
	id: number;
	isPublic: boolean;
	questionCountByDifficulty: [number, number, number, number];
	usedQuestionCount: number;
};
