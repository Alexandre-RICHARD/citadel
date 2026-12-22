import type { QuestionFieldsBean } from "./questionFieldsBean.type.ts";

export type CreateQuestionBean = QuestionFieldsBean & { themeId: number };
