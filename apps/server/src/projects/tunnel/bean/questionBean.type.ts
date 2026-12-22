import type { QuestionFieldsBean } from "./questionFieldsBean.type.ts";

export type QuestionBean = QuestionFieldsBean & {
	id: number;
	themeId: number;
	isUsed: boolean;
	createdAt: Date;
	updatedAt: Date;
};
